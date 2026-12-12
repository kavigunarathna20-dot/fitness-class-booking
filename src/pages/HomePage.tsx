import ClassCard from '../components/ClassCard';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useClasses } from '../hooks/useClasses';

export default function HomePage() {
    const { classes, loading, error } = useClasses();

    return (
        <section>
            <h1>Fitness Class Booking</h1>
            <p>Browse and book classes for the week.</p>
            <h2>Featured classes</h2>
            {loading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            <div className="class-grid">
                {classes.slice(0, 3).map((c) => (
                    <ClassCard key={c.id} fitnessClass={c} />
                ))}
            </div>
        </section>
    );
}