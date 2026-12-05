export interface FitnessClass {
    id: number;
    name: string;
    instructor: string;
    category: string;
    day: string;
    time: string;
    durationMinutes: number;
    capacity: number;
    enrolled: number;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    booked: boolean;
}