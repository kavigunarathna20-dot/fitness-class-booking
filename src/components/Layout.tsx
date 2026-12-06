import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useIsAuthenticated } from '../hooks/useIsAuthenticated';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
    const navigate = useNavigate();
    const isAuthenticated = useIsAuthenticated();
    const username = useAuthStore((state) => state.session?.username);
    const signOut = useAuthStore((state) => state.signOut);

    function handleLogout() {
        signOut();
        navigate('/login');
    }

    return (
        <>
            <header>
                <nav aria-label="Main navigation">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/classes">Classes</NavLink>
                    {isAuthenticated ? (
                        <>
                            <span>Signed in as {username}</span>
                            <button type="button" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <NavLink to="/login">Login</NavLink>
                    )}
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <p>Fitness Class Booking</p>
            </footer>
        </>
    );
}