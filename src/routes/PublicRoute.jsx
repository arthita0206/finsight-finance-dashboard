import { Navigate, Outlet } from 'react-router-dom';
import ScreenLoader from '../components/ScreenLoader';
import { useAuth } from '../hooks/useAuth';

function PublicRoute() {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <ScreenLoader label="Preparing authentication..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default PublicRoute;
