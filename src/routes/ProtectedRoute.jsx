import { Navigate, Outlet, useLocation } from 'react-router-dom';
import ScreenLoader from '../components/ScreenLoader';
import { useAuth } from '../hooks/useAuth';

function ProtectedRoute() {
  const { loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return <ScreenLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
