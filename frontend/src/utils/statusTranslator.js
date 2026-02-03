export const translateStatus = (status) => {
  const statusMap = {
    'draft': 'Projekt',
    'sent': 'Wysłana',
    'paid': 'Opłacona',
    'overdue': 'Zaległa'
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status) => {
  const colorMap = {
    'draft': '#999',      // Szary
    'sent': '#2196F3',    // Niebieski
    'paid': '#4CAF50',    // Zielony
    'overdue': '#f44336'  // Czerwony
  };
  return colorMap[status] || '#999';
};