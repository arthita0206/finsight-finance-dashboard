import { useEffect, useState } from 'react';
import ModalShell from './ModalShell';
import { statusOptions, transactionCategories } from '../utils/constants';

const initialFormState = {
  description: '',
  amount: '',
  date: '',
  category: 'Salary',
  type: 'income',
  status: 'completed',
};

function TransactionFormModal({
  isOpen,
  onClose,
  onSubmit,
  transaction,
  isSubmitting = false,
}) {
  const [formState, setFormState] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transaction) {
      setFormState({
        description: transaction.description,
        amount: String(transaction.amount),
        date: transaction.date,
        category: transaction.category,
        type: transaction.type,
        status: transaction.status,
      });
    } else {
      setFormState(initialFormState);
    }
    setErrors({});
  }, [transaction, isOpen]);

  const handleChange = (field, value) => {
    setFormState((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!formState.description.trim()) {
      nextErrors.description = 'Description is required.';
    }

    if (!formState.amount || Number(formState.amount) <= 0) {
      nextErrors.amount = 'Enter a valid amount greater than zero.';
    }

    if (!formState.date) {
      nextErrors.date = 'Date is required.';
    }

    if (!formState.category) {
      nextErrors.category = 'Category is required.';
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      id: transaction?.id || `txn-${Date.now()}`,
      description: formState.description.trim(),
      amount: Number(formState.amount),
      date: formState.date,
      category: formState.category,
      type: formState.type,
      status: formState.status,
    });
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={transaction ? 'Edit transaction' : 'Add transaction'}
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button
            type="submit"
            form="transaction-form"
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? transaction
                ? 'Saving...'
                : 'Creating...'
              : transaction
                ? 'Save changes'
                : 'Create transaction'}
          </button>
        </>
      }
    >
      <form id="transaction-form" onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Description
          </label>
          <input
            type="text"
            value={formState.description}
            onChange={(event) => handleChange('description', event.target.value)}
            className="control"
            placeholder="e.g. Freelance product redesign"
          />
          {errors.description ? (
            <p className="mt-1 text-sm text-rose-500">{errors.description}</p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Amount
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formState.amount}
              onChange={(event) => handleChange('amount', event.target.value)}
              className="control"
              placeholder={'\u20b90'}
            />
            {errors.amount ? (
              <p className="mt-1 text-sm text-rose-500">{errors.amount}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Date
            </label>
            <input
              type="date"
              value={formState.date}
              onChange={(event) => handleChange('date', event.target.value)}
              className="control"
            />
            {errors.date ? <p className="mt-1 text-sm text-rose-500">{errors.date}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Category
            </label>
            <select
              value={formState.category}
              onChange={(event) => handleChange('category', event.target.value)}
              className="control"
            >
              {transactionCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Type
            </label>
            <select
              value={formState.type}
              onChange={(event) => handleChange('type', event.target.value)}
              className="control"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Status
            </label>
            <select
              value={formState.status}
              onChange={(event) => handleChange('status', event.target.value)}
              className="control"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>
    </ModalShell>
  );
}

export default TransactionFormModal;
