import ClassCard from '../components/ClassCard';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useClasses } from '../hooks/useClasses';

export default function ClassesPage() {
    const { classes, loading, error } = useClasses();

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} />;
    if (classes.length === 0) return <p>No classes available.</p>;

    return (
        <section>
            <h1>Classes</h1>
            {classes.map((c) => (
                <ClassCard key={c.id} fitnessClass={c} />
            ))}
        </section>
    );
}