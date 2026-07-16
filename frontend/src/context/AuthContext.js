"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import api from '@/services/api';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkUserLoggedIn();
  }, []);

  const checkUserLoggedIn = async () => {
    const token = Cookies.get('token');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await api.get('/profile');
      setUser(res.data.data);
    } catch (err) {
      Cookies.remove('token');
      Cookies.remove('role');
      setUser(null);
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    try {
      // Backend AuthController is designed to accept email or username under the 'email' field or username.
      const res = await api.post('/login', { email, username: email, password });
      const { user, token } = res.data.data;
      
      Cookies.set('token', token, { expires: 7 });
      Cookies.set('role', user.role, { expires: 7 });
      
      setUser(user);
      router.push(`/${user.role}`);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    }
  };

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch (e) {
      console.error('Logout error', e);
    } finally {
      Cookies.remove('token');
      Cookies.remove('role');
      setUser(null);
      router.push('/login');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
