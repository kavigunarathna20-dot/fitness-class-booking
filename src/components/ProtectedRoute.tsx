import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useIsAuthenticated } from '../hooks/useIsAuthenticated';

export default function ProtectedRoute() {
    const isAuthenticated = useIsAuthenticated();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Outlet />;
}