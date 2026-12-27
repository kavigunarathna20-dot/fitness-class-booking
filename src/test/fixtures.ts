import type { ClassFormValues, FitnessClass } from '../types/fitnessClass';

export const sampleClass: FitnessClass = {
    id: 1,
    name: 'Morning Yoga Flow',
    instructor: 'Nimali Perera',
    category: 'Yoga',
    day: 'Monday',
    time: '06:30',
    durationMinutes: 60,
    capacity: 20,
    enrolled: 14,
    level: 'Beginner',
    booked: false,
};

export const validFormValues: ClassFormValues = {
    name: 'Evening Pilates',
    instructor: 'Dilani Fernando',
    category: 'Pilates',
    day: 'Tuesday',
    time: '18:00',
    durationMinutes: 50,
    capacity: 15,
    level: 'Intermediate',
};