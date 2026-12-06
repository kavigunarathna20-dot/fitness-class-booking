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
export type ClassFormValues = Omit<FitnessClass, 'id' | 'enrolled' | 'booked'>;
export type ClassFormErrors = Partial<Record<keyof ClassFormValues, string>>;