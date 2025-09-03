import React from 'react';
import { PartyData } from '../types/gameTypes';
import { formatNumber } from '../utils/gameCalculations';

interface ChartWidgetProps {
  title: string;
  data: PartyData[];
  type: 'bar' | 'line';
}

export const ChartWidget: React.FC<ChartWidgetProps> = ({ title, data, type }) => {
  const maxSupport = Math.max(...data.map(p => p.support));

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      
      {type === 'bar' && (
        <div className="space-y-3">
          {data
            .sort((a, b) => b.support - a.support)
            .map((party) => {
              const percentage = (party.support / maxSupport) * 100;
              
              return (
                <div key={party.id} className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 w-32 flex-shrink-0">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: party.color }}
                    ></div>
                    <span className="text-sm font-medium">{party.name}</span>
                  </div>
                  
                  <div className="flex-1 relative">
                    <div className="bg-gray-200 rounded-full h-6 relative overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                        style={{ 
                          backgroundColor: party.color, 
                          width: `${percentage}%`,
                          minWidth: party.support > 0 ? '60px' : '0px'
                        }}
                      >
                        <span className="text-white text-xs font-semibold">
                          {formatNumber(party.support, 'percentage')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          }
        </div>
      )}
      
      <div className="mt-4 text-xs text-gray-500">
        Umfragewerte basierend auf aktuellen politischen Entscheidungen
      </div>
    </div>
  );
};