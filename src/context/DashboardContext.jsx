import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { useAuth } from '../hooks/useAuth';
import {
  createUserTransaction,
  deleteUserTransaction,
  fetchUserTransactions,
  updateUserTransaction,
} from '../services/transactions';
import { loadPreference, savePreference } from '../utils/storage';

const DashboardContext = createContext(null);
const SAMPLE_MONTHLY_TARGET = 90000;

const initialState = {
  transactions: [],
  theme: loadPreference('finsight-theme', 'light'),
  monthlyTarget: 0,
  isLoadingTransactions: true,
  transactionError: '',
  transactionSuccess: '',
};

function dashboardReducer(state, action) {
  switch (action.type) {
    case 'SET_TRANSACTIONS':
      return {
        ...state,
        transactions: action.payload,
      };
    case 'SET_TRANSACTIONS_LOADING':
      return {
        ...state,
        isLoadingTransactions: action.payload,
      };
    case 'SET_TRANSACTION_ERROR':
      return {
        ...state,
        transactionError: action.payload,
      };
    case 'SET_TRANSACTION_SUCCESS':
      return {
        ...state,
        transactionSuccess: action.payload,
      };
    case 'SET_MONTHLY_TARGET':
      return {
        ...state,
        monthlyTarget: action.payload,
      };
    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload,
      };
    default:
      return state;
  }
}

export function DashboardProvider({ children }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);
  const { user, isAuthenticated } = useAuth();
  const monthlyTargetKey = user?.id ? `finsight-monthly-target:${user.id}` : null;

  const refreshTransactions = async (userId) => {
    const transactions = await fetchUserTransactions(userId);
    dispatch({ type: 'SET_TRANSACTIONS', payload: transactions });
    return transactions;
  };

  useEffect(() => {
    savePreference('finsight-theme', state.theme);
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  useEffect(() => {
    if (!monthlyTargetKey) {
      dispatch({ type: 'SET_MONTHLY_TARGET', payload: 0 });
      return;
    }

    const savedTarget = Number(loadPreference(monthlyTargetKey, '0'));
    dispatch({
      type: 'SET_MONTHLY_TARGET',
      payload: Number.isFinite(savedTarget) ? savedTarget : 0,
    });
  }, [monthlyTargetKey]);

  useEffect(() => {
    let isMounted = true;

    async function loadTransactionsForUser() {
      if (!isAuthenticated || !user?.id) {
        if (isMounted) {
          dispatch({ type: 'SET_TRANSACTIONS', payload: [] });
          dispatch({ type: 'SET_TRANSACTIONS_LOADING', payload: false });
          dispatch({ type: 'SET_TRANSACTION_ERROR', payload: '' });
          dispatch({ type: 'SET_TRANSACTION_SUCCESS', payload: '' });
        }
        return;
      }

      dispatch({ type: 'SET_TRANSACTIONS_LOADING', payload: true });
      dispatch({ type: 'SET_TRANSACTION_ERROR', payload: '' });

      try {
        const transactions = await refreshTransactions(user.id);

        if (!isMounted) {
          return;
        }
      } catch (error) {
        if (isMounted) {
          dispatch({
            type: 'SET_TRANSACTION_ERROR',
            payload: error.message || 'Unable to load your transactions right now.',
          });
        }
      } finally {
        if (isMounted) {
          dispatch({ type: 'SET_TRANSACTIONS_LOADING', payload: false });
        }
      }
    }

    loadTransactionsForUser();

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user?.id]);

  const value = useMemo(
    () => ({
      ...state,
      dispatch,
      async addTransaction(transaction) {
        if (!user?.id) {
          return { data: null, error: new Error('No authenticated user found.') };
        }

        dispatch({ type: 'SET_TRANSACTION_ERROR', payload: '' });
        dispatch({ type: 'SET_TRANSACTION_SUCCESS', payload: '' });

        try {
          await createUserTransaction(user.id, transaction);
          const refreshedTransactions = await refreshTransactions(user.id);
          dispatch({
            type: 'SET_TRANSACTION_SUCCESS',
            payload: 'Transaction added successfully.',
          });
          return { data: refreshedTransactions, error: null };
        } catch (error) {
          dispatch({
            type: 'SET_TRANSACTION_ERROR',
            payload: error.message || 'Failed to add the transaction.',
          });
          return { data: null, error };
        }
      },
      async editTransaction(transaction) {
        if (!user?.id) {
          return { data: null, error: new Error('No authenticated user found.') };
        }

        dispatch({ type: 'SET_TRANSACTION_ERROR', payload: '' });
        dispatch({ type: 'SET_TRANSACTION_SUCCESS', payload: '' });

        try {
          await updateUserTransaction(user.id, transaction);
          const refreshedTransactions = await refreshTransactions(user.id);
          dispatch({
            type: 'SET_TRANSACTION_SUCCESS',
            payload: 'Transaction updated successfully.',
          });
          return { data: refreshedTransactions, error: null };
        } catch (error) {
          dispatch({
            type: 'SET_TRANSACTION_ERROR',
            payload: error.message || 'Failed to update the transaction.',
          });
          return { data: null, error };
        }
      },
      async removeTransaction(transactionId) {
        if (!user?.id) {
          return { error: new Error('No authenticated user found.') };
        }

        dispatch({ type: 'SET_TRANSACTION_ERROR', payload: '' });
        dispatch({ type: 'SET_TRANSACTION_SUCCESS', payload: '' });

        try {
          await deleteUserTransaction(user.id, transactionId);
          await refreshTransactions(user.id);
          dispatch({
            type: 'SET_TRANSACTION_SUCCESS',
            payload: 'Transaction deleted successfully.',
          });
          return { error: null };
        } catch (error) {
          dispatch({
            type: 'SET_TRANSACTION_ERROR',
            payload: error.message || 'Failed to delete the transaction.',
          });
          return { error };
        }
      },
      clearTransactionMessages() {
        dispatch({ type: 'SET_TRANSACTION_ERROR', payload: '' });
        dispatch({ type: 'SET_TRANSACTION_SUCCESS', payload: '' });
      },
      setMonthlyTarget(targetValue) {
        const parsedValue = Math.max(0, Number(targetValue) || 0);

        dispatch({ type: 'SET_MONTHLY_TARGET', payload: parsedValue });

        if (monthlyTargetKey) {
          savePreference(monthlyTargetKey, String(parsedValue));
        }

        if (parsedValue === SAMPLE_MONTHLY_TARGET) {
          dispatch({
            type: 'SET_TRANSACTION_SUCCESS',
            payload: 'Sample monthly target applied successfully.',
          });
          return;
        }

        dispatch({
          type: 'SET_TRANSACTION_SUCCESS',
          payload: parsedValue
            ? 'Monthly target updated successfully.'
            : 'Monthly target cleared successfully.',
        });
      },
      sampleMonthlyTarget: SAMPLE_MONTHLY_TARGET,
    }),
    [monthlyTargetKey, state, user?.id]
  );

  return (
    <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }

  return context;
}
