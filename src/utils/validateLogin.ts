import type { LoginErrors, LoginValues } from '../types/auth';

export function validateLogin(values: LoginValues): LoginErrors {
    const errors: LoginErrors = {};

    const username = values.username.trim();
    if (!username) {
        errors.username = 'Enter your username.';
    } else if (username.length < 3) {
        errors.username = 'Username must be at least 3 characters.';
    }

    if (!values.password) {
        errors.password = 'Enter your password.';
    } else if (values.password.length < 6) {
        errors.password = 'Password must be at least 6 characters.';
    }

    return errors;
}