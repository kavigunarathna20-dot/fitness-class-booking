import { describe, expect, it } from 'vitest';
import { validateLogin } from './validateLogin';

describe('validateLogin', () => {
    it('requires a username and password', () => {
        const errors = validateLogin({ username: '', password: '' });
        expect(errors.username).toBe('Enter your username.');
        expect(errors.password).toBe('Enter your password.');
    });

    it('accepts valid credentials format', () => {
        expect(validateLogin({ username: 'member', password: 'fitness123' })).toEqual({});
    });
});