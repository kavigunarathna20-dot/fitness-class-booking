import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from '../store/authStore';
import ProtectedRoute from './ProtectedRoute';

function renderProtectedPage() {
    render(
        <MemoryRouter initialEntries={['/secret']}>
        <Routes>
            <Route path="/login" element={<p>Login page</p>} />
    <Route element={<ProtectedRoute />}>
    <Route path="/secret" element={<p>Secret page</p>} />
    </Route>
    </Routes>
    </MemoryRouter>,
);
}

    describe('ProtectedRoute', () => {
        beforeEach(() => {
            useAuthStore.setState({ session: null });
        });

        it('redirects logged-out users to the login page', () => {
            renderProtectedPage();
            expect(screen.getByText('Login page')).toBeInTheDocument();
            expect(screen.queryByText('Secret page')).not.toBeInTheDocument();
        });

        it('shows the page to logged-in users', () => {
            useAuthStore.setState({
                session: { token: 'demo-token', username: 'member', expiresAt: Date.now() + 60_000 },
            });
            renderProtectedPage();
            expect(screen.getByText('Secret page')).toBeInTheDocument();
        });
    });