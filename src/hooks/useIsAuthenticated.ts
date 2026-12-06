import { useAuthStore } from '../store/authStore';

export function useIsAuthenticated(): boolean {
    const session = useAuthStore((state) => state.session);
    return session !== null && session.expiresAt > Date.now();
}