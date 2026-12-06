import type { ClassFormErrors, ClassFormValues } from '../types/fitnessClass';

export function validateClass(values: ClassFormValues): ClassFormErrors {
    const errors: ClassFormErrors = {};

    const name = values.name.trim();
    if (!name) {
        errors.name = 'Enter a class name.';
    } else if (name.length < 3) {
        errors.name = 'Class name must be at least 3 characters.';
    } else if (name.length > 40) {
        errors.name = 'Class name must be 40 characters or fewer.';
    }

    const instructor = values.instructor.trim();
    if (!instructor) {
        errors.instructor = 'Enter the instructor name.';
    } else if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(instructor)) {
        errors.instructor = 'Instructor name can only contain letters and spaces.';
    }

    if (!values.category.trim()) {
        errors.category = 'Enter a category, for example Yoga.';
    }

    if (!values.time) {
        errors.time = 'Choose a start time.';
    }

    if (!Number.isInteger(values.durationMinutes) || values.durationMinutes < 15 || values.durationMinutes > 180) {
        errors.durationMinutes = 'Duration must be a whole number from 15 to 180 minutes.';
    }

    if (!Number.isInteger(values.capacity) || values.capacity < 1 || values.capacity > 50) {
        errors.capacity = 'Capacity must be a whole number from 1 to 50.';
    }

    return errors;
}