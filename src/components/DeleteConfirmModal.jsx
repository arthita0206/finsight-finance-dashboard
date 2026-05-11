import ModalShell from './ModalShell';

function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  transaction,
  isDeleting = false,
}) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Delete transaction"
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="btn-danger" disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </>
      }
    >
      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
        This will permanently remove{' '}
        <span className="font-semibold text-slate-900 dark:text-white">
          {transaction?.description}
        </span>{' '}
        from your finance history.
      </p>
    </ModalShell>
  );
}

export default DeleteConfirmModal;
