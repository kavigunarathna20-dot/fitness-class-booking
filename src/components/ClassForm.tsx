import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { FitnessClass } from '../types/fitnessClass';

export type ClassFormValues = Omit<FitnessClass, 'id' | 'enrolled' | 'booked'>;

interface ClassFormProps {
    initialValues: ClassFormValues;
    submitLabel: string;
    onSubmit: (values: ClassFormValues) => Promise<void>;
}

const LEVELS: FitnessClass['level'][] = ['Beginner', 'Intermediate', 'Advanced'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const NUMERIC_FIELDS = ['durationMinutes', 'capacity'];

export default function ClassForm({ initialValues, submitLabel, onSubmit }: ClassFormProps) {
    const [values, setValues] = useState<ClassFormValues>(initialValues);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target;
        setValues((prev) => ({
            ...prev,
            [name]: NUMERIC_FIELDS.includes(name) ? Number(value) : value,
        }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitting(true);
        setSubmitError(null);
        try {
            await onSubmit(values);
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : 'Something went wrong.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Class name</label>
                <input id="name" name="name" value={values.name} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="instructor">Instructor</label>
                <input id="instructor" name="instructor" value={values.instructor} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="category">Category</label>
                <input id="category" name="category" value={values.category} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="day">Day</label>
                <select id="day" name="day" value={values.day} onChange={handleChange}>
                    {DAYS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="time">Time</label>
                <input id="time" name="time" type="time" value={values.time} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="durationMinutes">Duration (minutes)</label>
                <input
                    id="durationMinutes"
                    name="durationMinutes"
                    type="number"
                    value={values.durationMinutes}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label htmlFor="capacity">Capacity</label>
                <input id="capacity" name="capacity" type="number" value={values.capacity} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="level">Level</label>
                <select id="level" name="level" value={values.level} onChange={handleChange}>
                    {LEVELS.map((l) => (
                        <option key={l} value={l}>{l}</option>
                    ))}
                </select>
            </div>
            {submitError && <p role="alert">{submitError}</p>}
            <button type="submit" disabled={submitting}>
                {submitting ? 'Saving...' : submitLabel}
            </button>
        </form>
    );
}