import { useEffect, useState } from 'react';
import { fetchClasses } from '../services/classService';
import type { FitnessClass } from '../types/fitnessClass';

export function useClasses() {
    const [classes, setClasses] = useState<FitnessClass[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchClasses()
            .then(setClasses)
            .catch((err: Error) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    return { classes, loading, error };
}