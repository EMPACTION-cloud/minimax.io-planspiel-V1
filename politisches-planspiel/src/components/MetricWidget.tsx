import React from 'react';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { formatNumber } from '../utils/gameCalculations';

interface MetricWidgetProps {
  title: string;
  value: number;
  type: 'number' | 'percentage' | 'currency' | 'tons';
  color: string;
  trend: 'up' | 'down' | 'stable';
  description?: string;
  change?: number;
}

export const MetricWidget: React.FC<MetricWidgetProps> = ({
  title,
  value,
  type,
  color,
  trend,
  description,
  change
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp size={20} className="text-green-500" />;
      case 'down':
        return <TrendingDown size={20} className="text-red-500" />;
      default:
        return <Minus size={20} className="text-gray-500" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-500';
      case 'down':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        {description && (
          <div className="group relative">
            <Info size={16} className="text-gray-400 cursor-help" />
            <div className="absolute right-0 top-6 w-64 p-2 bg-gray-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              {description}
            </div>
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between">
        <div className={`text-2xl font-bold ${color}`}>
          {formatNumber(value, type)}
        </div>
        
        <div className="flex items-center space-x-1">
          {getTrendIcon()}
          {change && (
            <span className={`text-sm font-medium ${getTrendColor()}`}>
              {change > 0 ? '+' : ''}{formatNumber(change, type)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};