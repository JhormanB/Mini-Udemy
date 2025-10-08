// Custom hook for authentication
import { useContext } from 'react';
import { useAuth as useAuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const authContext = useAuthContext();
  
  return {
    ...authContext,
    // Additional auth-related functions can be added here
    isLoggedIn: !!authContext.user,
    hasRole: (role) => authContext.role === role
  };
};
