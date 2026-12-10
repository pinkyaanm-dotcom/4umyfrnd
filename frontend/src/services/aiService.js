import axios from 'axios';

const AI_URL = import.meta.env.VITE_AI_URL || 'http://localhost:5001/api';

const aiApi = axios.create({
  baseURL: AI_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const askStudyBuddy = async (message, history = []) => {
  const response = await aiApi.post('/chat', { message, history });
  return response.data;
};

export const runPythonCode = async (code) => {
  const response = await aiApi.post('/run-python', { code });
  return response.data;
};

export const checkAiHealth = async () => {
  const response = await aiApi.get('/health');
  return response.data;
};

export default aiApi;
