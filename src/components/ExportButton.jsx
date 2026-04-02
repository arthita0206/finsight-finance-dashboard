import { Download } from 'lucide-react';
import { exportTransactionsToCsv } from '../utils/dashboard';

function ExportButton({ transactions }) {
  const handleExport = () => {
    const blob = new Blob([exportTransactionsToCsv(transactions)], {
      type: 'text/csv;charset=utf-8;',
    });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'finsight-transactions.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button type="button" onClick={handleExport} className="btn-secondary">
      <Download size={16} />
      Export CSV
    </button>
  );
}

export default ExportButton;
