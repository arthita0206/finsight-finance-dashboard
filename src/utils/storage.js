const transactionKey = 'finsight-transactions';

export function loadTransactions(fallback) {
  try {
    const value = window.localStorage.getItem(transactionKey);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

export function saveTransactions(transactions) {
  window.localStorage.setItem(transactionKey, JSON.stringify(transactions));
}

export function loadPreference(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (error) {
    return fallback;
  }
}

export function savePreference(key, value) {
  window.localStorage.setItem(key, value);
}
