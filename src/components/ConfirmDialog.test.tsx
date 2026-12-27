import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ConfirmDialog from './ConfirmDialog';

function renderDialog() {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(
        <ConfirmDialog
            message="Delete this class?"
    confirmLabel="Yes, delete"
    onConfirm={onConfirm}
    onCancel={onCancel}
    />,
);
    return { onConfirm, onCancel };
}

describe('ConfirmDialog', () => {
    it('calls onConfirm when the confirm button is clicked', async () => {
        const { onConfirm } = renderDialog();
        await userEvent.click(screen.getByRole('button', { name: 'Yes, delete' }));
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('calls onCancel when Cancel is clicked or Escape is pressed', async () => {
        const { onCancel } = renderDialog();
        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        await userEvent.keyboard('{Escape}');
        expect(onCancel).toHaveBeenCalledTimes(2);
    });
});