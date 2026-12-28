// The page that a user can share.
import { api } from './client.js';

/** The settings of the user, or null before they are saved for the first time. */
export const fetchProfile = () => api.get('profile');
export const putProfile = (settings) => api.put('profile', settings);
/** The page of any user who shares it. It also opens without a login. */
export const fetchPublicProfile = (handle) => api.get(`profiles/${encodeURIComponent(handle)}`);
