// Study groups and their chat.
import { api } from './client.js';

export const fetchGroups = () => api.get('groups');
export const fetchGroup = (id) => api.get(`groups/${id}`);
export const createGroup = (name, memberName) => api.post('groups', { name, memberName });

export const fetchInvitation = (code) => api.get(`group-invitations/${encodeURIComponent(code)}`);
export const joinGroup = (inviteCode, memberName) => api.post('group-memberships', { inviteCode, memberName });
export const renewInviteCode = (id) => api.post(`groups/${id}/invite-code`);
export const removeMember = (id, memberId) => api.delete(`groups/${id}/members/${memberId}`);

/** The newest messages, or the ones before the message with the id `before`. The oldest comes first. */
export const fetchGroupMessages = (id, before) => api.get(`groups/${id}/messages${before ? `?before=${before}` : ''}`);
export const sendGroupMessage = (id, text, problemId = null) => api.post(`groups/${id}/messages`, { text, problemId });
export const deleteGroupMessage = (id, messageId) => api.delete(`groups/${id}/messages/${messageId}`);
export const reportGroupMessage = (id, messageId) => api.post(`groups/${id}/messages/${messageId}/reports`);
export const markGroupRead = (id, messageId) => api.put(`groups/${id}/read-marker`, { messageId });
