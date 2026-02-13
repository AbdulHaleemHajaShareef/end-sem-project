import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const scanRFID = (uid) => api.post('/scan', { uid });

export const issueCredential = (uid, credentialData) =>
  api.post('/issue', { uid, credentialData });

export const getCredential = (did) => api.get(`/credential/${did}`);

export const getAllStudents = () => api.get('/students');

export const verifyCredential = (vcId, requestedFields) =>
  api.post('/verify', { vcId, requestedFields });

export const getVerificationStatus = (vcId) => api.get(`/status/${vcId}`);

export default api;
