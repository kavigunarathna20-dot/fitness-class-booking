import type { AuthSession, LoginValues } from '../types/auth';

const DELAY_MS = 500;
const SESSION_MS = 30 * 60 * 1000;

// Demo credentials for a simulated login only. Never put real passwords in client code.
const DEMO_USERNAME = 'member';
const DEMO_PASSWORD = 'fitness123';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function login({ username, password }: LoginValues): Promise<AuthSession> {
    await wait(DELAY_MS);

    if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
        throw new Error('Incorrect username or password.');
    }

    return {
        token: `demo-token-${Date.now()}`,
        username,
        expiresAt: Date.now() + SESSION_MS,
    };
}