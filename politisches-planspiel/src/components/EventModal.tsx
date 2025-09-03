import React from 'react';
import { GameEvent } from '../types/gameTypes';
import { formatEventMessage } from '../utils/eventCalculations';
import { X, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface EventModalProps {
  event: GameEvent;
  onClose: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'negative':
        return <AlertTriangle className="w-8 h-8 text-red-500" />;
      default:
        return <Info className="w-8 h-8 text-blue-500" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'border-green-200 bg-green-50';
      case 'negative':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  const formatEffects = (effects: Partial<{ [key: string]: number }>) => {
    return Object.entries(effects)
      .filter(([_, value]) => value !== undefined && value !== 0)
      .map(([key, value]) => {
        const sign = (value as number) > 0 ? '+' : '';
        const displayValue = typeof value === 'number' ? 
          (Math.abs(value) > 1000000 ? `${sign}${(value / 1000000000).toFixed(1)}Mrd.€` : `${sign}${value}`)
          : value;
        
        const metricNames: { [key: string]: string } = {
          popularity: 'Beliebtheit',
          economicGrowth: 'Wirtschaftswachstum',
          unemploymentRate: 'Arbeitslosigkeit',
          investmentAttractiveness: 'Investitionsattraktivität',
          medianIncome: 'Median-Einkommen',
          taxRevenue: 'Steuereinnahmen',
          inflationRate: 'Inflationsrate',
          energySecurity: 'Energiesicherheit',
          security: 'Sicherheit',
          co2Reduction: 'CO2-Reduktion',
          co2ReductionPath: 'CO2-Reduktionspfad',
          electrificationRate: 'Elektrifizierung',
          renewableEnergyShare: 'Erneuerbare Energien',
          giniCoefficient: 'Gini-Koeffizient',
          digitalizationIndex: 'Digitalisierung',
          bureaucracyIndex: 'Bürokratieindex',
          futureViabilityIndex: 'Zukunftsfähigkeit',
          migration: 'Migration',
          coalitionLiberal: 'Liberale (Koalition)',
          coalitionSocialDemocrats: 'Sozialdemokraten (Koalition)',
          financialSustainability: 'Finanzielle Tragfähigkeit'
        };
        
        return {
          metric: metricNames[key] || key,
          value: displayValue,
          isPositive: (value as number) > 0
        };
      });
  };

  const effectsList = formatEffects(event.effects);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-lg border-2 ${getEventColor(event.type)} max-w-2xl w-full max-h-[80vh] overflow-auto`}>
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-200">
          <div className="flex items-start space-x-4">
            {getEventIcon(event.type)}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {event.title}
              </h2>
              {event.stakeholder && (
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                  {event.stakeholder}
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Ereignis</h3>
            <p className="text-gray-700 text-base leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Date */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Datum</h3>
            <p className="text-gray-600">
              {event.date.toLocaleDateString('de-DE', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {/* Effects */}
          {effectsList.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Auswirkungen</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {effectsList.map((effect, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center p-3 rounded-lg border ${
                      effect.isPositive
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <span className="text-sm font-medium text-gray-700">
                      {effect.metric}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        effect.isPositive ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {effect.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex justify-end pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Verstanden
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};