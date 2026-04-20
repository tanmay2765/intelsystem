import React from 'react';
import Card from './Card';

const StatCard = ({ title, value, icon: Icon, colorClass = 'text-blue-600 bg-blue-50' }) => {
  return (
    <Card className="p-5 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-lg ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
