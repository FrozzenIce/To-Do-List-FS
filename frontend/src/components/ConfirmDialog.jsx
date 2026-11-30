import './styles/ConfirmDialog.css';

function ConfirmDialog({
    isOpen,
    title = 'Are you sure?',
    message,
    confirmLabel = 'Delete',
    onConfirm,
    onCancel,
    isLoading = false,
}) {
    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="confirm-dialog-overlay"
            onClick={isLoading ? undefined : onCancel}
        >
            <section
                className="confirm-dialog"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
                aria-describedby="confirm-dialog-message"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="confirm-dialog-content">
                    <h2 id="confirm-dialog-title">{title}</h2>

                    <p id="confirm-dialog-message">{message}</p>
                </div>

                <div className="confirm-dialog-actions">
                    <button
                        type="button"
                        className="confirm-dialog-cancel"
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="confirm-dialog-confirm"
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Deleting...' : confirmLabel}
                    </button>
                </div>
            </section>
        </div>
    );
}

export default ConfirmDialog;