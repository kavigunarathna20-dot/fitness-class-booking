import { describe, expect, it } from 'vitest';
import { validFormValues } from '../test/fixtures';
import { validateClass } from './validateClass';

describe('validateClass', () => {
    it('returns no errors for valid values', () => {
        expect(validateClass(validFormValues)).toEqual({});
    });

    it('requires a class name', () => {
        const errors = validateClass({ ...validFormValues, name: '   ' });
        expect(errors.name).toBe('Enter a class name.');
    });

    it('rejects an instructor name containing numbers', () => {
        const errors = validateClass({ ...validFormValues, instructor: 'Coach 99' });
        expect(errors.instructor).toBe('Instructor name can only contain letters and spaces.');
    });

    it('rejects a capacity outside the allowed range', () => {
        const errors = validateClass({ ...validFormValues, capacity: 99 });
        expect(errors.capacity).toBe('Capacity must be a whole number from 1 to 50.');
    });
});