import { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmDialog({
                                          message,
                                          confirmLabel,
                                          onConfirm,
                                          onCancel,
                                      }: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        dialogRef.current?.focus();

        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') onCancel();
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onCancel]);

    return (
        <div className="dialog-backdrop">
            <div
                ref={dialogRef}
                className="dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-title"
                tabIndex={-1}
            >
                <h2 id="confirm-title">Are you sure?</h2>
                <p>{message}</p>
                <div className="button-row">
                    <button type="button" className="button-danger" onClick={onConfirm}>
                        {confirmLabel}
                    </button>
                    <button type="button" className="button-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}