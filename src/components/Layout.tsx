import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
    return (
        <>
            <header>
                <nav aria-label="Main navigation">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/classes">Classes</NavLink>
                    <NavLink to="/login">Login</NavLink>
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