import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { validFormValues } from '../test/fixtures';
import type { ClassFormValues } from '../types/fitnessClass';
import ClassForm from './ClassForm';

const emptyValues: ClassFormValues = {
    ...validFormValues,
    name: '',
    instructor: '',
    category: '',
};

describe('ClassForm', () => {
    it('disables the submit button while the form is invalid', () => {
        render(<ClassForm initialValues={emptyValues} submitLabel="Create class" onSubmit={vi.fn()} />);
        expect(screen.getByRole('button', { name: 'Create class' })).toBeDisabled();
    });

    it('shows a field error after the user leaves an empty field', async () => {
        render(<ClassForm initialValues={emptyValues} submitLabel="Create class" onSubmit={vi.fn()} />);
        await userEvent.click(screen.getByLabelText('Class name'));
        await userEvent.tab();
        expect(screen.getByText('Enter a class name.')).toBeInTheDocument();
    });

    it('submits the values when the form is valid', async () => {
        const onSubmit = vi.fn().mockResolvedValue(undefined);
        render(<ClassForm initialValues={validFormValues} submitLabel="Save changes" onSubmit={onSubmit} />);

        const button = screen.getByRole('button', { name: 'Save changes' });
        expect(button).toBeEnabled();
        await userEvent.click(button);

        expect(onSubmit).toHaveBeenCalledWith(validFormValues);
    });
});