import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function GuestGuard({ children }) {
  const { isAuthenticated } = useAuthStore();
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
}
