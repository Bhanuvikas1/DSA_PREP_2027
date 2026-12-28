// Messages to the owner of the site, the page about the owner, and the numbers that only the owner sees.
import { api } from './client.js';

/** `target` names a lesson or a problem, see domain/targets.js. It is null for general feedback. */
export const sendMessage = (target, message) => api.post('feedback-messages', { target, message });
export const fetchMessages = () => api.get('feedback-messages');
export const markMessage = (id, isDone) => api.put(`feedback-messages/${id}/status`, { isDone });
export const deleteMessage = (id) => api.delete(`feedback-messages/${id}`);

export const fetchStatistics = () => api.get('statistics');
export const fetchUsers = () => api.get('statistics/users');

export const fetchAbout = () => api.get('about');
export const putAbout = (page) => api.put('about', page);
