import { createContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';

// Provide a safe default so destructuring `useContext(AuthContext)` never throws,
// even during fast-refresh/context-instance mismatches.
const AuthContext = createContext({
  user: null,
  loading: true,
  login: async () => ({ success: false, message: 'Auth not ready' }),
  register: async () => ({ success: false, message: 'Auth not ready' }),
  logout: () => {},
  verifyEmail: async () => ({ success: false, message: 'Auth not ready' }),
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const userInfo = localStorage.getItem('userInfo');
      if (userInfo && userInfo !== 'undefined') {
        setUser(JSON.parse(userInfo));
      }
    } catch (error) {
      console.error('Error parsing userInfo from localStorage:', error);
      localStorage.removeItem('userInfo');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authService.loginUser(email, password);
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      const code = error.response?.data?.code;
      const message = error.response?.data?.message || 'Login failed';
      return { success: false, message, code };
    }
  };

  const register = async (name, email, password, role) => {
    console.log('[AuthContext] Registering with role:', role);
    try {
      const data = await authService.registerUser(name, email, password, role);
      console.log('[AuthContext] Registration response:', data);
      // Don't log user in yet — they must verify their email first
      return { success: true, message: data.message };
    } catch (error) {
      console.error('[AuthContext] Registration error:', error.response?.data);
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  };

  const verifyEmail = async (email, otp) => {
    try {
      const data = await authService.verifyEmail(email, otp);
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true, role: data.role };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Verification failed' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  // Always render children inside the provider so every consumer (including App routes)
  // sees a stable context. Use `loading` in ProtectedRoute / UI instead of unmounting the tree.
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, verifyEmail }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
