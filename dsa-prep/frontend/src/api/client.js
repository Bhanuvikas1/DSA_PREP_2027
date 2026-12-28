// The only place that talks to the server. Every other file uses the functions below.
const BASE = '/api/v1';

/** status is 0 when the server did not answer at all. The message is meant for the user. */
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Sends a request and returns the answer, or null when it is empty. Throws an ApiError when it fails. */
async function request(method, path, body, options) {
  let response;
  try {
    response = await fetch(`${BASE}/${path}`, {
      method,
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      ...options,
    });
  } catch {
    throw new ApiError(0, 'The site did not answer. Check that it is running and that you are connected.');
  }
  const answer = await response.json().catch(() => null);
  // Errors have the form of RFC 9457, with the message in `detail`.
  if (!response.ok) throw new ApiError(response.status, answer?.detail ?? 'That did not work. Try again in a moment.');
  return answer;
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body, options) => request('PUT', path, body, options),
  delete: (path, options) => request('DELETE', path, undefined, options),
};
