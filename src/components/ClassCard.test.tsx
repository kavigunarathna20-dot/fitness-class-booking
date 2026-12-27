import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { sampleClass } from '../test/fixtures';
import ClassCard from './ClassCard';

function renderCard(overrides = {}) {
    render(
        <MemoryRouter>
            <ClassCard fitnessClass={{ ...sampleClass, ...overrides }} />
    </MemoryRouter>,
);
}

describe('ClassCard', () => {
    it('shows the class name, schedule and spots left', () => {
        renderCard();
        expect(screen.getByRole('heading', { name: 'Morning Yoga Flow' })).toBeInTheDocument();
        expect(screen.getByText('6 spots left')).toBeInTheDocument();
    });

    it('shows "Class full" when there are no spots left', () => {
        renderCard({ enrolled: 20 });
        expect(screen.getByText('Class full')).toBeInTheDocument();
    });

    it('links to the class detail page', () => {
        renderCard();
        expect(screen.getByRole('link', { name: 'View details for Morning Yoga Flow' })).toHaveAttribute(
            'href',
            '/classes/1',
        );
    });
});