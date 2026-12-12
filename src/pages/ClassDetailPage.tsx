import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusMessage from '../components/StatusMessage';
import { useClasses } from '../hooks/useClasses';
import { useClassStore } from '../store/classStore';
import { useIsAuthenticated } from '../hooks/useIsAuthenticated';

export default function ClassDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { classes, loading, error } = useClasses();
    const removeClass = useClassStore((state) => state.removeClass);
    const toggleBooking = useClassStore((state) => state.toggleBooking);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    const [actionError, setActionError] = useState<string | null>(null);

    const flash = (location.state as { message?: string } | null)?.message;
    const isAuthenticated = useIsAuthenticated();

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

    const isFull = fitnessClass.enrolled >= fitnessClass.capacity;

    async function handleBooking() {
        if (!fitnessClass) return;
        setBusy(true);
        setActionError(null);
        try {
            await toggleBooking(fitnessClass.id);
        } catch (err) {
            setActionError(err instanceof Error ? err.message : 'Booking failed.');
        } finally {
            setBusy(false);
        }
    }

    async function handleDelete() {
        if (!fitnessClass) return;
        setBusy(true);
        setActionError(null);
        try {
            await removeClass(fitnessClass.id);
            navigate('/classes', { state: { message: 'Class deleted.' } });
        } catch (err) {
            setActionError(err instanceof Error ? err.message : 'Delete failed.');
            setConfirmOpen(false);
            setBusy(false);
        }
    }

    return (
        <section>
            {flash && <StatusMessage message={flash} />}
            <h1>{fitnessClass.name}</h1>
            <p>Instructor: {fitnessClass.instructor}</p>
            <p>
                {fitnessClass.day} at {fitnessClass.time} ({fitnessClass.durationMinutes} min)
            </p>
            <p>Level: {fitnessClass.level}</p>
            <p>
                Spots: {fitnessClass.enrolled} / {fitnessClass.capacity}
            </p>

            {actionError && <ErrorMessage message={actionError} />}

            {isAuthenticated ? (
                <div className="button-row">
                    <button type="button" onClick={handleBooking} disabled={busy || (isFull && !fitnessClass.booked)}>
                        {fitnessClass.booked ? 'Cancel booking' : isFull ? 'Class full' : 'Book this class'}
                    </button>
                    <Link to={`/classes/${fitnessClass.id}/edit`} className="button-link button-secondary">
                        Edit
                    </Link>
                    <button type="button" className="button-danger" onClick={() => setConfirmOpen(true)} disabled={busy}>
                        Delete
                    </button>
                </div>
            ) : (
                <p>
                    <Link to="/login">Log in</Link> to book, edit or delete classes.
                </p>
            )}

            <Link to="/classes">Back to classes</Link>

            {confirmOpen && (
                <ConfirmDialog
                    message={`Delete "${fitnessClass.name}"? This cannot be undone.`}
                    confirmLabel="Yes, delete"
                    onConfirm={handleDelete}
                    onCancel={() => setConfirmOpen(false)}
                />
            )}
        </section>
    );
}