import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { PartyData } from '../types/gameTypes';
import { Users, TrendingUp, TrendingDown, Heart, AlertTriangle } from 'lucide-react';
import { formatNumber, calculateCoalitionProbabilities } from '../utils/gameCalculations';

export const Parties: React.FC = () => {
  const { state } = useGame();
  const [selectedParty, setSelectedParty] = useState<PartyData | null>(null);
  const [activeView, setActiveView] = useState<'overview' | 'coalitions' | 'relationships'>('overview');
  
  const coalitionProbabilities = calculateCoalitionProbabilities(state.parties);
  
  const getTrendIcon = (support: number, threshold: number = 15) => {
    if (support > threshold) return <TrendingUp size={16} className="text-green-500" />;
    if (support < threshold * 0.7) return <TrendingDown size={16} className="text-red-500" />;
    return <div className="w-4 h-4 bg-gray-300 rounded-full" />;
  };
  
  const getRelationshipColor = (value: number): string => {
    if (value > 20) return 'text-green-600';
    if (value > 0) return 'text-blue-600';
    if (value > -20) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  const getCoalitionStabilityColor = (stability: number): string => {
    if (stability > 70) return 'text-green-600';
    if (stability > 50) return 'text-blue-600';
    if (stability > 30) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  const isInCurrentCoalition = (partyId: string): boolean => {
    return state.coalition.includes(partyId);
  };

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="bg-white rounded-lg p-4 shadow-sm border">
        <div className="flex space-x-4">
          {[
            { key: 'overview', label: 'Umfragewerte', icon: Users },
            { key: 'coalitions', label: 'Koalitionen', icon: Heart },
            { key: 'relationships', label: 'Beziehungen', icon: TrendingUp }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveView(key as typeof activeView)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeView === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Aktuelle Koalition */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
          <Heart className="text-orange-500" />
          <span>Aktuelle Regierungskoalition</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {state.parties
            .filter(party => isInCurrentCoalition(party.id))
            .map(party => (
              <div key={party.id} className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border-l-4 border-blue-500">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-6 h-6 rounded"
                    style={{ backgroundColor: party.color }}
                  ></div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{party.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-sm font-medium">
                        {formatNumber(party.support, 'percentage')}
                      </span>
                      {getTrendIcon(party.support)}
                    </div>
                  </div>
                </div>
                
                {/* Zufriedenheitswerte für Koalitionspartner */}
                {party.id === 'liberal' && (
                  <div className="mt-2 text-sm">
                    <span className="text-gray-600">Zufriedenheit: </span>
                    <span className={getRelationshipColor(state.evaluationMetrics.coalitionLiberal)}>
                      {formatNumber(state.evaluationMetrics.coalitionLiberal, 'percentage')}
                    </span>
                    {state.evaluationMetrics.coalitionLiberal < 20 && (
                      <AlertTriangle size={14} className="inline ml-1 text-red-500" />
                    )}
                  </div>
                )}
                
                {party.id === 'socialdemocrat' && (
                  <div className="mt-2 text-sm">
                    <span className="text-gray-600">Zufriedenheit: </span>
                    <span className={getRelationshipColor(state.evaluationMetrics.coalitionSocialDemocrats)}>
                      {formatNumber(state.evaluationMetrics.coalitionSocialDemocrats, 'percentage')}
                    </span>
                    {state.evaluationMetrics.coalitionSocialDemocrats < 20 && (
                      <AlertTriangle size={14} className="inline ml-1 text-red-500" />
                    )}
                  </div>
                )}
              </div>
            ))
          }
        </div>
        
        {/* Koalitionsstärke */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Gesamtstärke der Koalition:</span>
            <span className="text-lg font-bold text-blue-600">
              {formatNumber(
                state.parties
                  .filter(p => isInCurrentCoalition(p.id))
                  .reduce((sum, p) => sum + p.support, 0),
                'percentage'
              )}
            </span>
          </div>
        </div>
      </div>
      
      {/* Inhalt basierend auf aktiver Ansicht */}
      {activeView === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Parteienliste */}
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">Alle Parteien</h3>
            <div className="space-y-3">
              {state.parties
                .sort((a, b) => b.support - a.support)
                .map(party => (
                  <div
                    key={party.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedParty?.id === party.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedParty(party)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-5 h-5 rounded"
                          style={{ backgroundColor: party.color }}
                        ></div>
                        <div>
                          <h4 className="font-medium text-gray-900">{party.name}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm text-gray-600">
                              Stammwähler: {formatNumber(party.loyalVoters, 'percentage')}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className="text-xl font-bold">
                            {formatNumber(party.support, 'percentage')}
                          </span>
                          {getTrendIcon(party.support)}
                        </div>
                        
                        {isInCurrentCoalition(party.id) && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded mt-1 inline-block">
                            Koalition
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
          
          {/* Partei-Details */}
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            {selectedParty ? (
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div 
                    className="w-8 h-8 rounded"
                    style={{ backgroundColor: selectedParty.color }}
                  ></div>
                  <h3 className="text-xl font-semibold">{selectedParty.name}</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Prioritäten</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedParty.priorities.map(priority => (
                        <span
                          key={priority}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        >
                          {priority}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {selectedParty.redLines.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Rote Linien</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedParty.redLines.map(redLine => (
                          <span
                            key={redLine}
                            className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                          >
                            {redLine}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <div className="text-sm text-gray-600">Stammwähler</div>
                      <div className="text-lg font-semibold">
                        {formatNumber(selectedParty.loyalVoters, 'percentage')}
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded">
                      <div className="text-sm text-gray-600">Wechselwähler</div>
                      <div className="text-lg font-semibold">
                        {formatNumber(selectedParty.swingVoters, 'percentage')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Users size={48} className="mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Wählen Sie eine Partei
                </h3>
                <p className="text-gray-600">
                  Klicken Sie auf eine Partei, um Details zu sehen.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      
      {activeView === 'coalitions' && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Mögliche Koalitionen</h3>
          
          <div className="space-y-4">
            {coalitionProbabilities.slice(0, 10).map((coalition, index) => {
              const parties = coalition.parties.map(id => 
                state.parties.find(p => p.id === id)!
              );
              
              return (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {parties.map(party => (
                        <div
                          key={party.id}
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: party.color }}
                        ></div>
                      ))}
                      <span className="font-medium">
                        {parties.map(p => p.name).join(' + ')}
                      </span>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold">
                        {formatNumber(coalition.totalSupport, 'percentage')}
                      </div>
                      <div className={`text-sm ${getCoalitionStabilityColor(coalition.stability)}`}>
                        Stabilität: {formatNumber(coalition.stability, 'percentage')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(coalition.probability, 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="mt-2 text-sm text-gray-600">
                    Wahrscheinlichkeit: {formatNumber(coalition.probability, 'percentage')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {activeView === 'relationships' && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Partei-Beziehungen</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-2">Partei</th>
                  {state.parties.map(party => (
                    <th key={party.id} className="text-center p-2 min-w-[80px]">
                      <div 
                        className="w-4 h-4 rounded mx-auto mb-1"
                        style={{ backgroundColor: party.color }}
                      ></div>
                      <div className="text-xs">{party.name.substring(0, 8)}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {state.parties.map(party => (
                  <tr key={party.id}>
                    <td className="p-2">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: party.color }}
                        ></div>
                        <span className="font-medium">{party.name}</span>
                      </div>
                    </td>
                    {state.parties.map(otherParty => {
                      const relationship = party.relationshipMatrix[otherParty.id] || 0;
                      const isself = party.id === otherParty.id;
                      
                      return (
                        <td key={otherParty.id} className="text-center p-2">
                          {isself ? (
                            <div className="w-8 h-8 bg-gray-200 rounded mx-auto"></div>
                          ) : (
                            <div
                              className={`w-8 h-8 rounded mx-auto flex items-center justify-center text-xs font-bold text-white ${
                                relationship > 20 ? 'bg-green-500' :
                                relationship > 0 ? 'bg-blue-500' :
                                relationship > -20 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                            >
                              {relationship > 0 ? '+' : ''}{relationship}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            <p>Legende: Positive Werte = gute Beziehungen, Negative Werte = schlechte Beziehungen</p>
          </div>
        </div>
      )}
    </div>
  );
};