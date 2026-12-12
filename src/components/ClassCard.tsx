import { Link } from 'react-router-dom';
import type { FitnessClass } from '../types/fitnessClass';

interface ClassCardProps {
    fitnessClass: FitnessClass;
}

export default function ClassCard({ fitnessClass }: ClassCardProps) {
    const spotsLeft = fitnessClass.capacity - fitnessClass.enrolled;

    return (
        <article className="class-card">
            <h3>{fitnessClass.name}</h3>
            <p>
                {fitnessClass.day} at {fitnessClass.time} · {fitnessClass.level}
            </p>
            <p>{spotsLeft > 0 ? `${spotsLeft} spots left` : 'Class full'}</p>
            {fitnessClass.booked && <p>You are booked in.</p>}
            <Link
                to={`/classes/${fitnessClass.id}`}
                className="button-link"
                aria-label={`View details for ${fitnessClass.name}`}
            >
                View details
            </Link>
        </article>
    );
}