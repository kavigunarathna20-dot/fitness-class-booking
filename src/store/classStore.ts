import { create } from 'zustand';
import {
    createClass,
    deleteClass,
    fetchClasses,
    updateClass,
    type ClassInput,
} from '../services/classService';
import type { FitnessClass } from '../types/fitnessClass';

interface ClassState {
    classes: FitnessClass[];
    loading: boolean;
    error: string | null;
    loaded: boolean;
    loadClasses: () => Promise<void>;
    addClass: (input: ClassInput) => Promise<FitnessClass>;
    editClass: (updated: FitnessClass) => Promise<void>;
    removeClass: (id: number) => Promise<void>;
    toggleBooking: (id: number) => Promise<void>;
}

export const useClassStore = create<ClassState>((set, get) => ({
    classes: [],
    loading: true,
    error: null,
    loaded: false,

    loadClasses: async () => {
        if (get().loaded) return;
        set({ loading: true, error: null });
        try {
            const data = await fetchClasses();
            set({ classes: data, loaded: true });
        } catch (err) {
            set({ error: err instanceof Error ? err.message : 'Failed to load classes.' });
        } finally {
            set({ loading: false });
        }
    },

    addClass: async (input) => {
        const created = await createClass(input);
        set((state) => ({ classes: [...state.classes, created] }));
        return created;
    },

    editClass: async (updated) => {
        const saved = await updateClass(updated);
        set((state) => ({
            classes: state.classes.map((c) => (c.id === saved.id ? saved : c)),
        }));
    },

    removeClass: async (id) => {
        await deleteClass(id);
        set((state) => ({ classes: state.classes.filter((c) => c.id !== id) }));
    },

    toggleBooking: async (id) => {
        const target = get().classes.find((c) => c.id === id);
        if (!target) throw new Error('Class not found.');
        if (!target.booked && target.enrolled >= target.capacity) {
            throw new Error('This class is full.');
        }
        const updated: FitnessClass = {
            ...target,
            booked: !target.booked,
            enrolled: target.booked ? target.enrolled - 1 : target.enrolled + 1,
        };
        await get().editClass(updated);
    },
}));