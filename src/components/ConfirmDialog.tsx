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
    return (
        <div role="dialog" aria-modal="true" aria-labelledby="confirm-title">
            <h2 id="confirm-title">Are you sure?</h2>
            <p>{message}</p>
            <button type="button" onClick={onConfirm}>{confirmLabel}</button>
            <button type="button" onClick={onCancel}>Cancel</button>
        </div>
    );
}