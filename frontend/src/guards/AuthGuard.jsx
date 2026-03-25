import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function AuthGuard({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
