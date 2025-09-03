import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { MadeDecision, PolicyArea } from '../types/gameTypes';
import { Calendar, DollarSign, Filter, Search } from 'lucide-react';
import { formatNumber } from '../utils/gameCalculations';

export const History: React.FC = () => {
  const { state } = useGame();
  const [filterCategory, setFilterCategory] = useState<PolicyArea | 'all'>('all');
  const [filterYear, setFilterYear] = useState<number | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const categories = Object.values(PolicyArea);
  const years = Array.from(new Set(
    state.madeDecisions.map(d => d.date.getFullYear())
  )).sort((a, b) => b - a);
  
  const filteredDecisions = state.madeDecisions
    .filter(decision => {
      const originalDecision = state.decisions.find(d => d.id === decision.decisionId);
      if (!originalDecision) return false;
      
      // Kategorie-Filter
      if (filterCategory !== 'all' && originalDecision.category !== filterCategory) {
        return false;
      }
      
      // Jahr-Filter
      if (filterYear !== 'all' && decision.date.getFullYear() !== filterYear) {
        return false;
      }
      
      // Such-Filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const option = originalDecision.options.find(o => o.id === decision.optionId);
        if (!originalDecision.title.toLowerCase().includes(searchLower) &&
            !option?.title.toLowerCase().includes(searchLower)) {
          return false;
        }
      }
      
      return true;
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
  
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };
  
  const getDecisionDetails = (madeDecision: MadeDecision) => {
    const originalDecision = state.decisions.find(d => d.id === madeDecision.decisionId);
    const option = originalDecision?.options.find(o => o.id === madeDecision.optionId);
    
    return { originalDecision, option };
  };
  
  const getTotalCosts = (): number => {
    return filteredDecisions.reduce((total, decision) => {
      const { option } = getDecisionDetails(decision);
      return total + (option?.cost || 0);
    }, 0);
  };
  
  const getCostColor = (cost: number): string => {
    if (cost === 0) return 'text-gray-600';
    if (cost > 0) return 'text-red-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Entscheidungshistorie</h2>
        <p className="text-gray-600">
          Übersicht aller getroffenen politischen Entscheidungen seit Amtsantritt
        </p>
      </div>
      
      {/* Filter und Suche */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Suchfeld */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Entscheidungen suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          {/* Kategorie-Filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as PolicyArea | 'all')}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">Alle Bereiche</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          
          {/* Jahr-Filter */}
          <select
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">Alle Jahre</option>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          
          {/* Reset-Button */}
          <button
            onClick={() => {
              setFilterCategory('all');
              setFilterYear('all');
              setSearchTerm('');
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Filter zurücksetzen
          </button>
        </div>
      </div>
      
      {/* Statistiken */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="text-sm text-gray-600">Gesamte Entscheidungen</div>
          <div className="text-2xl font-bold text-blue-600">
            {filteredDecisions.length}
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="text-sm text-gray-600">Gesamtkosten</div>
          <div className={`text-2xl font-bold ${getCostColor(getTotalCosts())}`}>
            {formatNumber(getTotalCosts(), 'currency')}
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="text-sm text-gray-600">Aktuelle Amtszeit</div>
          <div className="text-2xl font-bold text-gray-900">
            {Math.floor((state.currentDate.getTime() - new Date(2025, 0, 1).getTime()) / (1000 * 60 * 60 * 24))} Tage
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="text-sm text-gray-600">Bereiche abgedeckt</div>
          <div className="text-2xl font-bold text-green-600">
            {new Set(filteredDecisions.map(d => {
              const originalDecision = state.decisions.find(od => od.id === d.decisionId);
              return originalDecision?.category;
            })).size}
          </div>
        </div>
      </div>
      
      {/* Entscheidungsliste */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold flex items-center space-x-2">
            <Filter size={20} />
            <span>
              Entscheidungen 
              {filterCategory !== 'all' && `in ${filterCategory}`}
              {filterYear !== 'all' && ` aus ${filterYear}`}
              {searchTerm && ` mit "${searchTerm}"`}
            </span>
          </h3>
        </div>
        
        {filteredDecisions.length === 0 ? (
          <div className="p-8 text-center">
            <Calendar size={48} className="mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Keine Entscheidungen gefunden
            </h3>
            <p className="text-gray-600">
              {state.madeDecisions.length === 0 
                ? 'Sie haben noch keine Entscheidungen getroffen.'
                : 'Keine Entscheidungen entsprechen den aktuellen Filterkriterien.'
              }
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {filteredDecisions.map((madeDecision, index) => {
              const { originalDecision, option } = getDecisionDetails(madeDecision);
              
              if (!originalDecision || !option) {
                return null;
              }
              
              return (
                <div key={`${madeDecision.decisionId}-${madeDecision.optionId}-${index}`} className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {originalDecision.title}
                      </h4>
                      <p className="text-blue-600 font-medium mb-2">{option.title}</p>
                      <p className="text-sm text-gray-600 mb-3">{option.description}</p>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {formatDate(madeDecision.date)}
                          </span>
                        </div>
                        
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {originalDecision.category}
                        </span>
                        
                        <div className="flex items-center space-x-1">
                          <DollarSign size={16} className={getCostColor(option.cost)} />
                          <span className={`text-sm font-medium ${getCostColor(option.cost)}`}>
                            {option.cost === 0 ? 'Kostenneutral' : formatNumber(option.cost, 'currency')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Auswirkungen */}
                  {Object.keys(option.effects).length > 0 && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <h5 className="text-sm font-medium text-gray-700 mb-2">Auswirkungen:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {Object.entries(option.effects).map(([key, value]) => {
                          if (value === 0) return null;
                          return (
                            <div key={key} className="flex items-center justify-between text-xs">
                              <span className="text-gray-600">{key}:</span>
                              <span className={value > 0 ? 'text-green-600' : 'text-red-600'}>
                                {value > 0 ? '+' : ''}{value}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  
                  {/* Begründung */}
                  <div className="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-800">
                    <strong>Begründung:</strong> {option.justification}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};