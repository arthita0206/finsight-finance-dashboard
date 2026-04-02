export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactCurrency(value) {
  const absoluteValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (absoluteValue >= 10000000) {
    return `${sign}\u20b9${(absoluteValue / 10000000).toFixed(1)}Cr`;
  }

  if (absoluteValue >= 100000) {
    return `${sign}\u20b9${(absoluteValue / 100000).toFixed(1)}L`;
  }

  if (absoluteValue >= 1000) {
    return `${sign}\u20b9${(absoluteValue / 1000).toFixed(0)}K`;
  }

  return formatCurrency(value);
}

export function formatDate(dateString) {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString));
}

export function formatMonth(dateString) {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    year: '2-digit',
  }).format(new Date(dateString));
}

export function formatPercent(value) {
  return `${value.toFixed(1)}%`;
}
