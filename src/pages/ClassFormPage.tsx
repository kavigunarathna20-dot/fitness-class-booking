import { Link, useNavigate, useParams } from 'react-router-dom';
import ClassForm from '../components/ClassForm';
import type { ClassFormValues } from '../types/fitnessClass';import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useClasses } from '../hooks/useClasses';
import { useClassStore } from '../store/classStore';

const EMPTY_VALUES: ClassFormValues = {
    name: '',
    instructor: '',
    category: '',
    day: 'Monday',
    time: '09:00',
    durationMinutes: 45,
    capacity: 20,
    level: 'Beginner',
};

export default function ClassFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { classes, loading, error } = useClasses();
    const addClass = useClassStore((state) => state.addClass);
    const editClass = useClassStore((state) => state.editClass);

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} />;

    const existing = id !== undefined ? classes.find((c) => c.id === Number(id)) : undefined;
    if (id !== undefined && !existing) {
        return (
            <p>
                Class not found. <Link to="/classes">Back to classes</Link>
            </p>
        );
    }

    const initialValues: ClassFormValues = existing
        ? {
            name: existing.name,
            instructor: existing.instructor,
            category: existing.category,
            day: existing.day,
            time: existing.time,
            durationMinutes: existing.durationMinutes,
            capacity: existing.capacity,
            level: existing.level,
        }
        : EMPTY_VALUES;

    async function handleSubmit(values: ClassFormValues) {
        if (existing) {
            await editClass({ ...existing, ...values });
            navigate(`/classes/${existing.id}`, { state: { message: 'Class updated.' } });
        } else {
            const created = await addClass({ ...values, enrolled: 0, booked: false });
            navigate(`/classes/${created.id}`, { state: { message: 'Class created.' } });
        }
    }

    return (
        <section>
            <h1>{existing ? 'Edit class' : 'Add a new class'}</h1>
            <ClassForm
                initialValues={initialValues}
                submitLabel={existing ? 'Save changes' : 'Create class'}
                onSubmit={handleSubmit}
            />
            <Link to="/classes">Cancel</Link>
        </section>
    );
}