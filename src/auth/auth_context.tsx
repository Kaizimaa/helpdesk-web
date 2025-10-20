'use client';
import { createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types';
import { AUTH_TOKEN } from '@/constant/constant';
import { getCookie } from 'cookies-next';

const AuthContext = createContext({});
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuth, setIsAuth] = useState(Boolean(getCookie(AUTH_TOKEN)));

  return (
    <AuthContext.Provider value={{ isAuth, setIsAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.any,
};

export const useAuthContext = () => {
  return useContext(AuthContext);
};

export default AuthProvider;
