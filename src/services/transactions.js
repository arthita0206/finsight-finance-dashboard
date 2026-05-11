import { supabase } from './supabase';

function normalizeTransaction(row) {
  return {
    id: row.id,
    userId: row.user_id,
    description: row.title,
    amount: Number(row.amount),
    category: row.category,
    type: row.type,
    date: row.date,
    status: 'completed',
    createdAt: row.created_at,
  };
}

function toDatabasePayload(userId, transaction) {
  return {
    user_id: userId,
    title: transaction.description,
    amount: Number(transaction.amount),
    category: transaction.category,
    type: transaction.type,
    date: transaction.date,
  };
}

export async function fetchUserTransactions(userId) {
  const { data, error } = await supabase
    .from('transactions')
    .select('id, user_id, title, amount, category, type, date, created_at')
    .eq('user_id', userId)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data.map(normalizeTransaction);
}

export async function createUserTransaction(userId, transaction) {
  const { error } = await supabase
    .from('transactions')
    .insert(toDatabasePayload(userId, transaction));

  if (error) {
    throw error;
  }
}

export async function updateUserTransaction(userId, transaction) {
  const { error } = await supabase
    .from('transactions')
    .update(toDatabasePayload(userId, transaction))
    .eq('id', transaction.id)
    .eq('user_id', userId);

  if (error) {
    throw error;
  }
}

export async function deleteUserTransaction(userId, transactionId) {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', transactionId)
    .eq('user_id', userId);

  if (error) {
    throw error;
  }
}
