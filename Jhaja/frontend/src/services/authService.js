import api from './api';

/** Backend returns { success, data } for auth actions; callers expect the inner payload. */
const unwrap = (body) => (body && typeof body === 'object' && 'data' in body ? body.data : body);

export const loginUser = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  return unwrap(data);
};

export const registerUser = async (name, email, password, role) => {
  const { data } = await api.post('/auth/register', { name, email, password, role });
  return unwrap(data);
};

export const getMe = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};
export const forgotPassword = async (email) => {
  const { data } = await api.post('/auth/forgot-password', { email });
  return data;
};

export const verifyOTP = async (email, otp) => {
  const { data } = await api.post('/auth/verify-otp', { email, otp });
  return data;
};

export const resetPassword = async (email, otp, newPassword) => {
  const { data } = await api.post('/auth/reset-password', { email, otp, newPassword });
  return data;
};

export const verifyEmail = async (email, otp) => {
  const { data } = await api.post('/auth/verify-email', { email, otp });
  return unwrap(data);
};

export const getUsers = async () => {
  const { data } = await api.get('/auth/users');
  return data;
};

export const resendOTP = async (email) => {
  const { data } = await api.post('/auth/resend-otp', { email });
  return unwrap(data);
};
