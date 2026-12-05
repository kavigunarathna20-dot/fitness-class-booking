import { Link, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useClasses } from '../hooks/useClasses';

export default function ClassDetailPage() {
    const { id } = useParams();
    const { classes, loading, error } = useClasses();

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} />;

    const fitnessClass = classes.find((c) => c.id === Number(id));
    if (!fitnessClass) {
        return (
            <p>
                Class not found. <Link to="/classes">Back to classes</Link>
            </p>
        );
    }

    return (
        <section>
            <h1>{fitnessClass.name}</h1>
            <p>Instructor: {fitnessClass.instructor}</p>
            <p>{fitnessClass.day} at {fitnessClass.time} ({fitnessClass.durationMinutes} min)</p>
            <p>Level: {fitnessClass.level}</p>
            <p>Spots: {fitnessClass.enrolled} / {fitnessClass.capacity}</p>
            <Link to="/classes">Back to classes</Link>
        </section>
    );
}