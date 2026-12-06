import { create } from 'zustand';
import { login } from '../services/authService';
import type { AuthSession, LoginValues } from '../types/auth';

const STORAGE_KEY = 'fitness-booking-session';

function readStoredSession(): AuthSession | null {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const session = JSON.parse(raw) as AuthSession;
        if (session.expiresAt <= Date.now()) {
            sessionStorage.removeItem(STORAGE_KEY);
            return null;
        }
        return session;
    } catch {
        return null;
    }
}

interface AuthState {
    session: AuthSession | null;
    signIn: (values: LoginValues) => Promise<void>;
    signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    session: readStoredSession(),

    signIn: async (values) => {
        const session = await login(values);
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        set({ session });
    },

    signOut: () => {
        sessionStorage.removeItem(STORAGE_KEY);
        set({ session: null });
    },
}));