import { Link } from 'react-router-dom';
import type { FitnessClass } from '../types/fitnessClass';

interface ClassCardProps {
    fitnessClass: FitnessClass;
}

export default function ClassCard({ fitnessClass }: ClassCardProps) {
    const spotsLeft = fitnessClass.capacity - fitnessClass.enrolled;

    return (
        <article>
            <h3>{fitnessClass.name}</h3>
            <p>{fitnessClass.day} at {fitnessClass.time} · {fitnessClass.level}</p>
            <p>{spotsLeft > 0 ? `${spotsLeft} spots left` : 'Class full'}</p>
            <Link to={`/classes/${fitnessClass.id}`}>View details</Link>
        </article>
    );
}