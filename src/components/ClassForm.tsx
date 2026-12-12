import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import type { ClassFormValues, FitnessClass } from '../types/fitnessClass';
import { validateClass } from '../utils/validateClass';
import FormField from './FormField';

interface ClassFormProps {
    initialValues: ClassFormValues;
    submitLabel: string;
    onSubmit: (values: ClassFormValues) => Promise<void>;
}

type FieldName = keyof ClassFormValues;

const LEVELS: FitnessClass['level'][] = ['Beginner', 'Intermediate', 'Advanced'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const NUMERIC_FIELDS: FieldName[] = ['durationMinutes', 'capacity'];

export default function ClassForm({ initialValues, submitLabel, onSubmit }: ClassFormProps) {
    const [values, setValues] = useState<ClassFormValues>(initialValues);
    const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const errors = validateClass(values);
    const isValid = Object.keys(errors).length === 0;

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target;
        setValues((prev) => ({
            ...prev,
            [name]: NUMERIC_FIELDS.includes(name as FieldName) ? Number(value) : value,
        }));
    }

    function handleBlur(e: FocusEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!isValid) {
            setTouched({
                name: true,
                instructor: true,
                category: true,
                time: true,
                durationMinutes: true,
                capacity: true,
            });
            return;
        }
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

    function visibleError(name: FieldName): string | undefined {
        return touched[name] ? errors[name] : undefined;
    }

    function fieldProps(name: FieldName) {
        const error = visibleError(name);
        return {
            id: name,
            name,
            value: values[name],
            onChange: handleChange,
            onBlur: handleBlur,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? `${name}-error` : undefined,
        };
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <FormField id="name" label="Class name" error={visibleError('name')}>
                <input {...fieldProps('name')} />
            </FormField>

            <FormField id="instructor" label="Instructor" error={visibleError('instructor')}>
                <input {...fieldProps('instructor')} />
            </FormField>

            <FormField id="category" label="Category" error={visibleError('category')}>
                <input {...fieldProps('category')} />
            </FormField>

            <FormField id="day" label="Day">
                <select {...fieldProps('day')}>
                    {DAYS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>
            </FormField>

            <FormField id="time" label="Time" error={visibleError('time')}>
                <input type="time" {...fieldProps('time')} />
            </FormField>

            <FormField id="durationMinutes" label="Duration (minutes)" error={visibleError('durationMinutes')}>
                <input type="number" {...fieldProps('durationMinutes')} />
            </FormField>

            <FormField id="capacity" label="Capacity" error={visibleError('capacity')}>
                <input type="number" {...fieldProps('capacity')} />
            </FormField>

            <FormField id="level" label="Level">
                <select {...fieldProps('level')}>
                    {LEVELS.map((l) => (
                        <option key={l} value={l}>{l}</option>
                    ))}
                </select>
            </FormField>

            {submitError && <p role="alert" className="field-error">{submitError}</p>}
            <div className="button-row">
                <button type="submit" disabled={!isValid || submitting}>
                    {submitting ? 'Saving...' : submitLabel}
                </button>
            </div>
            {!isValid && <p>Fix the highlighted fields to enable this button.</p>}
        </form>
    );
}