export interface AuthSession {
    token: string;
    username: string;
    expiresAt: number;
}

export interface LoginValues {
    username: string;
    password: string;
}

export type LoginErrors = Partial<Record<keyof LoginValues, string>>;