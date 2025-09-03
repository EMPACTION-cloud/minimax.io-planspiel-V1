import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { Decision, PolicyArea, DecisionOption } from '../types/gameTypes';
import { Clock, DollarSign, Users, Info, CheckCircle, XCircle } from 'lucide-react';
import { formatNumber } from '../utils/gameCalculations';

export const Decisions: React.FC = () => {
  const { state, dispatch } = useGame();
  const [selectedCategory, setSelectedCategory] = useState<PolicyArea | 'all'>('all');
  const [selectedDecision, setSelectedDecision] = useState<Decision | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  
  // Timer läuft nur auf diesem Tab
  useEffect(() => {
    if (!state.isPlaying) {
      dispatch({ type: 'RESUME_GAME' });
    }
    
    return () => {
      dispatch({ type: 'PAUSE_GAME' });
    };
  }, []);
  
  const categories = Object.values(PolicyArea);
  
  // Filtere verfügbare Entscheidungen
  const availableDecisions = state.decisions.filter(decision => {
    // Prüfe ob bereits getroffen
    const alreadyMade = state.madeDecisions.some(md => md.decisionId === decision.id);
    if (alreadyMade) return false;
    
    // Prüfe Kategorie-Filter
    if (selectedCategory !== 'all' && decision.category !== selectedCategory) return false;
    
    // Prüfe Jahres-Limit
    const currentYear = state.currentDate.getFullYear();
    const decisionsThisYear = state.madeDecisions.filter(md => 
      md.date.getFullYear() === currentYear
    ).length;
    
    if (decisionsThisYear >= 8) return false; // Max 8 Entscheidungen pro Jahr
    
    return true;
  });
  
  const filteredDecisions = selectedCategory === 'all' 
    ? availableDecisions 
    : availableDecisions.filter(d => d.category === selectedCategory);
  
  const handleOptionToggle = (optionId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionId) 
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };
  
  const handleMakeDecision = () => {
    if (!selectedDecision || selectedOptions.length === 0) return;
    
    selectedOptions.forEach(optionId => {
      dispatch({ 
        type: 'MAKE_DECISION', 
        payload: { 
          decisionId: selectedDecision.id, 
          optionId 
        }
      });
    });
    
    setSelectedDecision(null);
    setSelectedOptions([]);
  };
  
  const getOptionCostColor = (cost: number): string => {
    if (cost === 0) return 'text-gray-600';
    if (cost > 0) return 'text-red-600';
    return 'text-green-600';
  };
  
  const getPartyReactionIcon = (reaction: number) => {
    if (reaction > 5) return <CheckCircle size={16} className="text-green-500" />;
    if (reaction < -5) return <XCircle size={16} className="text-red-500" />;
    return <div className="w-4 h-4 bg-gray-300 rounded-full" />;
  };
  
  const getCurrentYearDecisions = (): number => {
    const currentYear = state.currentDate.getFullYear();
    return state.madeDecisions.filter(md => 
      md.date.getFullYear() === currentYear
    ).length;
  };

  return (
    <div className="space-y-6">
      {/* Header mit Timer-Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <Clock className="text-blue-600" size={24} />
          <div>
            <h2 className="text-lg font-semibold text-blue-800">
              Timer aktiv - 1 Sekunde = 1 Tag
            </h2>
            <p className="text-blue-600 text-sm">
              Entscheidungen in diesem Jahr: {getCurrentYearDecisions()}/8 
              (Maximal 8 Entscheidungen pro Jahr)
            </p>
          </div>
        </div>
      </div>
      
      {/* Kategorie-Filter */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Politikbereiche</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Alle Bereiche ({availableDecisions.length})
          </button>
          
          {categories.map(category => {
            const count = availableDecisions.filter(d => d.category === category).length;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Entscheidungsliste */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Verfügbare Entscheidungen</h3>
          
          {filteredDecisions.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <p className="text-gray-600">
                {getCurrentYearDecisions() >= 8 
                  ? 'Maximale Anzahl von Entscheidungen für dieses Jahr erreicht.'
                  : 'Keine Entscheidungen in dieser Kategorie verfügbar.'
                }
              </p>
            </div>
          ) : (
            filteredDecisions.map(decision => (
              <div
                key={decision.id}
                className={`bg-white rounded-lg p-4 border cursor-pointer transition-all ${
                  selectedDecision?.id === decision.id
                    ? 'border-blue-500 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedDecision(decision)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{decision.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{decision.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {decision.category}
                      </span>
                      <span className="text-xs text-gray-500">
                        {decision.options.length} Optionen
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        {/* Entscheidungsdetails */}
        <div className="space-y-4">
          {selectedDecision ? (
            <>
              <div className="bg-white rounded-lg p-6 border">
                <h3 className="text-lg font-semibold mb-2">{selectedDecision.title}</h3>
                <p className="text-gray-600 mb-4">{selectedDecision.description}</p>
                
                <div className="space-y-4">
                  {selectedDecision.options.map(option => (
                    <div
                      key={option.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        selectedOptions.includes(option.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleOptionToggle(option.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-medium text-gray-900">{option.title}</h4>
                        <div className="flex items-center space-x-2">
                          {selectedOptions.includes(option.id) && (
                            <CheckCircle size={20} className="text-blue-600" />
                          )}
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{option.description}</p>
                      
                      {/* Kosten */}
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center space-x-1">
                          <DollarSign size={16} className={getOptionCostColor(option.cost)} />
                          <span className={`text-sm font-medium ${getOptionCostColor(option.cost)}`}>
                            {option.cost === 0 ? 'Kostenneutral' : formatNumber(option.cost, 'currency')}
                          </span>
                        </div>
                      </div>
                      
                      {/* Partei-Reaktionen */}
                      <div className="border-t pt-3">
                        <h5 className="text-xs font-medium text-gray-700 mb-2">Partei-Reaktionen:</h5>
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(option.partyReactions).map(([partyId, reaction]) => {
                            const party = state.parties.find(p => p.id === partyId);
                            return (
                              <div key={partyId} className="flex items-center space-x-2">
                                <div 
                                  className="w-3 h-3 rounded"
                                  style={{ backgroundColor: party?.color }}
                                ></div>
                                <span className="text-xs">{party?.name}</span>
                                {getPartyReactionIcon(reaction)}
                                <span className={`text-xs ${
                                  reaction > 0 ? 'text-green-600' : 
                                  reaction < 0 ? 'text-red-600' : 'text-gray-600'
                                }`}>
                                  {reaction > 0 ? '+' : ''}{reaction}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      
                      {/* Begründung */}
                      <div className="mt-3 p-2 bg-gray-50 rounded">
                        <div className="flex items-start space-x-2">
                          <Info size={14} className="text-gray-500 mt-0.5 flex-shrink-0" />
                          <p className="text-xs text-gray-600">{option.justification}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Entscheidung treffen Button */}
                {selectedOptions.length > 0 && (
                  <div className="mt-6 pt-4 border-t">
                    <button
                      onClick={handleMakeDecision}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                    >
                      Entscheidung treffen ({selectedOptions.length} Option{selectedOptions.length > 1 ? 'en' : ''} gewählt)
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <Users size={48} className="mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Wählen Sie eine Entscheidung
              </h3>
              <p className="text-gray-600">
                Klicken Sie auf eine Entscheidung links, um die Details und Optionen zu sehen.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};