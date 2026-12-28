// Problems that users wrote.
import { api } from './client.js';

const PATH = 'community-problems';

export const fetchApproved = () => api.get(PATH);
export const fetchMine = () => api.get(`${PATH}/mine`);
/** Only for the owner of the site. */
export const fetchWaiting = () => api.get(`${PATH}/waiting`);
export const fetchCommunityProblem = (id) => api.get(`${PATH}/${id}`);
export const contribute = (draft) => api.post(PATH, draft);
export const changeCommunityProblem = (id, draft) => api.put(`${PATH}/${id}`, draft);
/** `status` is APPROVED or RETURNED. `updatedAt` tells which version the owner has read. */
export const decide = (id, { status, note, updatedAt }) => api.put(`${PATH}/${id}/decision`, { status, note, updatedAt });
export const deleteCommunityProblem = (id) => api.delete(`${PATH}/${id}`);
