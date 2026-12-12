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
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <header className="site-header">
                <nav className="site-nav" aria-label="Main navigation">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/classes">Classes</NavLink>
                    {isAuthenticated ? (
                        <>
                            <span className="nav-user">Signed in as {username}</span>
                            <button type="button" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <NavLink to="/login">Login</NavLink>
                    )}
                </nav>
            </header>
            <main id="main-content" tabIndex={-1}>
                <Outlet />
            </main>
            <footer className="site-footer">
                <p>Fitness Class Booking</p>
            </footer>
        </>
    );
}