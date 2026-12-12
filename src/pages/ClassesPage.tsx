import { Link, useLocation } from 'react-router-dom';
import ClassCard from '../components/ClassCard';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusMessage from '../components/StatusMessage';
import { useClasses } from '../hooks/useClasses';

export default function ClassesPage() {
    const { classes, loading, error } = useClasses();
    const location = useLocation();
    const flash = (location.state as { message?: string } | null)?.message;

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} />;

    return (
        <section>
            <h1>Classes</h1>
            {flash && <StatusMessage message={flash} />}
            <p>Note: changes are kept only while the page is open and are lost when you refresh.</p>
            <Link to="/classes/new" className="button-link">Add a new class</Link>
            {classes.length === 0 ? (
                <p>No classes available. Add one to get started.</p>
            ) : (
            <div className="class-grid">
                {classes.map((c) => (
                    <ClassCard key={c.id} fitnessClass={c} />
                ))}
            </div>
                )}
        </section>
    );
}