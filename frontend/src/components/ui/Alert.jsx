import React from 'react';

const Alert = ({ message, type = 'error', className = '' }) => {
  if (!message) return null;

  const styles = {
    error: 'bg-red-50 text-red-700 border-red-200',
    info: 'bg-blue-50 text-blue-700 border-blue-200',
    success: 'bg-green-50 text-green-700 border-green-200'
  };

  return (
    <div className={`px-4 py-3 rounded-lg border text-sm font-medium shadow-sm animate-in fade-in duration-300 ${styles[type]} ${className}`} role="alert">
      {message}
    </div>
  );
};

export default Alert;
