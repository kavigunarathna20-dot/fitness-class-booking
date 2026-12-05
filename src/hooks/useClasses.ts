import { useEffect } from 'react';
import { useClassStore } from '../store/classStore';

export function useClasses() {
    const classes = useClassStore((state) => state.classes);
    const loading = useClassStore((state) => state.loading);
    const error = useClassStore((state) => state.error);
    const loadClasses = useClassStore((state) => state.loadClasses);

    useEffect(() => {
        void loadClasses();
    }, [loadClasses]);

    return { classes, loading, error };
}