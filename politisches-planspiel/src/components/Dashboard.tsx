import React from 'react';
import { useGame } from '../context/GameContext';
import { MetricWidget } from './MetricWidget';
import { ChartWidget } from './ChartWidget';
import { EventsList } from './EventsList';
import { formatNumber } from '../utils/gameCalculations';

export const Dashboard: React.FC = () => {
  const { state } = useGame();
  
  const getMetricColor = (value: number, type: 'percentage' | 'rate' | 'growth'): string => {
    switch (type) {
      case 'percentage':
        if (value >= 60) return 'text-green-600';
        if (value >= 40) return 'text-blue-600';
        if (value >= 25) return 'text-yellow-600';
        return 'text-red-600';
        
      case 'rate':
        if (value <= 3) return 'text-green-600';
        if (value <= 5) return 'text-blue-600';
        if (value <= 7) return 'text-yellow-600';
        return 'text-red-600';
        
      case 'growth':
        if (value >= 2) return 'text-green-600';
        if (value >= 0) return 'text-blue-600';
        if (value >= -1) return 'text-yellow-600';
        return 'text-red-600';
        
      default:
        return 'text-gray-600';
    }
  };
  
  const getTrendIcon = (value: number, threshold: number, reverse: boolean = false): string => {
    const isGood = reverse ? value < threshold : value > threshold;
    return isGood ? '↑' : '↓';
  };

  return (
    <div className="space-y-6">
      {/* Hauptmetriken */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricWidget
          title="Wählerpopularität"
          value={state.evaluationMetrics.popularity}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.popularity, 'percentage')}
          trend="up"
          description="Zustimmung zur Regierung"
        />
        
        <MetricWidget
          title="Arbeitslosenquote"
          value={state.evaluationMetrics.unemploymentRate}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.unemploymentRate, 'rate')}
          trend="down"
          description="Anteil der Arbeitslosen"
        />
        
        <MetricWidget
          title="Wirtschaftswachstum"
          value={state.evaluationMetrics.economicGrowth}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.economicGrowth, 'growth')}
          trend={state.evaluationMetrics.economicGrowth > 0 ? 'up' : 'down'}
          description="BIP-Wachstum pro Jahr"
        />
        
        <MetricWidget
          title="Schuldenstand"
          value={state.debt}
          type="currency"
          color={state.debt > 0 ? 'text-red-600' : 'text-green-600'}
          trend={state.debt > 0 ? 'down' : 'stable'}
          description="Gesamtverschuldung des Bundes"
        />
      </div>
      
      {/* Koalitionspartner Zufriedenheit */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Koalitionspartner Zufriedenheit</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="font-medium">Liberale</span>
            </div>
            <div className={`text-xl font-bold ${getMetricColor(state.evaluationMetrics.coalitionLiberal, 'percentage')}`}>
              {formatNumber(state.evaluationMetrics.coalitionLiberal, 'percentage')}
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="font-medium">Sozialdemokraten</span>
            </div>
            <div className={`text-xl font-bold ${getMetricColor(state.evaluationMetrics.coalitionSocialDemocrats, 'percentage')}`}>
              {formatNumber(state.evaluationMetrics.coalitionSocialDemocrats, 'percentage')}
            </div>
          </div>
        </div>
        
        {/* Warnung bei niedrigen Werten */}
        {(state.evaluationMetrics.coalitionLiberal < 20 || state.evaluationMetrics.coalitionSocialDemocrats < 20) && (
          <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg">
            <p className="text-red-800 text-sm font-medium">
              ⚠️ Warnung: Koalitionsbruch-Gefahr bei Zufriedenheit unter 20%!
            </p>
          </div>
        )}
      </div>
      
      {/* Weitere wichtige Metriken */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricWidget
          title="CO2-Reduktionspfad"
          value={state.evaluationMetrics.co2ReductionPath}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.co2ReductionPath, 'percentage')}
          trend="up"
          description="Fortschritt zu 475 Mio. t Reduktion bis 2040"
        />
        
        <MetricWidget
          title="Energiesicherheit"
          value={state.evaluationMetrics.energySecurity}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.energySecurity, 'percentage')}
          trend="stable"
          description="Versorgungssicherheit mit Energie"
        />
        
        <MetricWidget
          title="Digitalisierungsindex"
          value={state.evaluationMetrics.digitalizationIndex}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.digitalizationIndex, 'percentage')}
          trend="up"
          description="Fortschritt der digitalen Transformation"
        />
        
        <MetricWidget
          title="Investitionsattraktivität"
          value={state.evaluationMetrics.investmentAttractiveness}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.investmentAttractiveness, 'percentage')}
          trend="stable"
          description="Standort-Attraktivität für Investoren"
        />
        
        <MetricWidget
          title="Finanzielle Tragfähigkeit"
          value={state.evaluationMetrics.financialSustainability}
          type="percentage"
          color={getMetricColor(state.evaluationMetrics.financialSustainability, 'percentage')}
          trend="stable"
          description="Langfristige Haushaltsausgewogenheit"
        />
        
        <MetricWidget
          title="Median-Einkommen"
          value={state.evaluationMetrics.medianIncome}
          type="currency"
          color="text-blue-600"
          trend="up"
          description="Mittleres Bruttojahreseinkommen"
        />
      </div>
      
      {/* Charts und weitere Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget
          title="Partei-Umfragewerte"
          data={state.parties}
          type="bar"
        />
        
        <EventsList
          events={state.events.filter(e => e.isTriggered).slice(-10)} // Zeige die letzten 10 Ereignisse
          title="Aktuelle Ereignisse"
        />
      </div>
      
      {/* Budget-Übersicht */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Budget-Übersicht</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-gray-600">Einnahmen</div>
            <div className="text-2xl font-bold text-green-600">
              {formatNumber(state.revenue, 'currency')}
            </div>
          </div>
          
          <div>
            <div className="text-sm text-gray-600">Budget</div>
            <div className="text-2xl font-bold text-blue-600">
              {formatNumber(state.annualBudget, 'currency')}
            </div>
          </div>
          
          <div>
            <div className="text-sm text-gray-600">Zinskosten</div>
            <div className="text-2xl font-bold text-red-600">
              {formatNumber(state.debt * (state.interestRate / 100), 'currency')}
            </div>
          </div>
          
          <div>
            <div className="text-sm text-gray-600">Zinssatz</div>
            <div className="text-2xl font-bold text-gray-600">
              {formatNumber(state.interestRate, 'percentage')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};