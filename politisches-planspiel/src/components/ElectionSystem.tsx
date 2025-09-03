import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { PartyData, Coalition, CoalitionNegotiation } from '../types/gameTypes';
import { Vote, Users, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { formatNumber, calculateCoalitionProbabilities } from '../utils/gameCalculations';

interface ElectionSystemProps {
  onClose: () => void;
}

export const ElectionSystem: React.FC<ElectionSystemProps> = ({ onClose }) => {
  const { state, dispatch } = useGame();
  const [electionPhase, setElectionPhase] = useState<'campaign' | 'results' | 'negotiations'>('campaign');
  const [electionResults, setElectionResults] = useState<{ [partyId: string]: number }>({});
  const [selectedCoalition, setSelectedCoalition] = useState<Coalition | null>(null);
  const [negotiationRound, setNegotiationRound] = useState(0);
  const [negotiationSuccess, setNegotiationSuccess] = useState<boolean | null>(null);
  
  const currentYear = state.currentDate.getFullYear();
  const isRegularElection = [2029, 2033, 2037].includes(currentYear);
  const isEarlyElection = !isRegularElection;
  
  // Berechne Wahlergebnisse basierend auf aktuellen Umfragewerten
  const calculateElectionResults = () => {
    const results: { [partyId: string]: number } = {};
    
    state.parties.forEach(party => {
      // Simuliere Wahlkampf-Effekte mit Zufallskomponente
      const baseSupport = party.support;
      const campaignBonus = (Math.random() - 0.5) * 4; // +/- 2%
      const loyaltyFactor = party.loyalVoters / 100;
      const finalSupport = Math.max(1, baseSupport + campaignBonus * (1 - loyaltyFactor));
      
      results[party.id] = Math.round(finalSupport * 10) / 10;
    });
    
    // Normalisiere auf 100%
    const total = Object.values(results).reduce((sum, val) => sum + val, 0);
    Object.keys(results).forEach(partyId => {
      results[partyId] = Math.round((results[partyId] / total) * 1000) / 10;
    });
    
    setElectionResults(results);
    setElectionPhase('results');
  };
  
  // Berechne mögliche Koalitionen nach der Wahl
  const getPossibleCoalitions = (): Coalition[] => {
    const partiesWithResults = state.parties.map(party => ({
      ...party,
      support: electionResults[party.id] || party.support
    }));
    
    const coalitions = calculateCoalitionProbabilities(partiesWithResults);
    
    return coalitions
      .filter(coalition => coalition.totalSupport >= 50)
      .sort((a, b) => b.probability - a.probability)
      .slice(0, 8)
      .map(coalition => {
        const parties = coalition.parties;
        const totalSupport = parties.reduce((sum, partyId) => sum + (electionResults[partyId] || 0), 0);
        const avgRelationship = parties.reduce((sum, partyId, index) => {
          const party = state.parties.find(p => p.id === partyId);
          const otherParties = parties.filter((_, i) => i !== index);
          const relationships = otherParties.map(otherId => party?.relationshipMatrix[otherId] || 0);
          return sum + (relationships.reduce((s, r) => s + r, 0) / relationships.length);
        }, 0) / parties.length;
        
        return {
          parties,
          totalSupport: Math.round(totalSupport * 10) / 10,
          stability: Math.max(20, Math.min(90, 60 + avgRelationship)),
          agreement: Math.max(30, Math.min(95, 70 + avgRelationship / 2))
        };
      });
  };
  
  // Starte Koalitionsverhandlungen
  const startNegotiations = (coalition: Coalition) => {
    setSelectedCoalition(coalition);
    setNegotiationRound(1);
    setElectionPhase('negotiations');
  };
  
  // Simuliere Verhandlungsrunde
  const conductNegotiation = () => {
    if (!selectedCoalition) return;
    
    const baseSuccessChance = selectedCoalition.agreement / 100;
    const stabilityFactor = selectedCoalition.stability / 100;
    const playerPartyInCoalition = selectedCoalition.parties.includes(state.playerParty);
    
    let successChance = baseSuccessChance * stabilityFactor;
    if (playerPartyInCoalition) successChance *= 1.2; // Bonus für Spielerpartei
    
    // Verhandlungs-Malus für schwierige Partner
    if (selectedCoalition.parties.includes('right')) successChance *= 0.7;
    if (selectedCoalition.parties.includes('left')) successChance *= 0.8;
    
    const success = Math.random() < successChance;
    
    if (success || negotiationRound >= 3) {
      setNegotiationSuccess(success);
      if (success) {
        // Aktualisiere Spielzustand mit neuer Koalition
        const updatedParties = state.parties.map(party => ({
          ...party,
          support: electionResults[party.id] || party.support
        }));
        
        dispatch({ type: 'UPDATE_ELECTION_RESULTS', payload: {
          results: electionResults,
          newCoalition: selectedCoalition.parties,
          parties: updatedParties
        }});
      }
    } else {
      setNegotiationRound(prev => prev + 1);
    }
  };
  
  const getPartyColor = (partyId: string): string => {
    const party = state.parties.find(p => p.id === partyId);
    return party?.color || '#6b7280';
  };
  
  const getPartyName = (partyId: string): string => {
    const party = state.parties.find(p => p.id === partyId);
    return party?.name || partyId;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-blue-900 text-white p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Vote size={32} />
              <div>
                <h2 className="text-2xl font-bold">
                  {isRegularElection ? 'Bundestagswahl' : 'Neuwahl'} {currentYear}
                </h2>
                <p className="text-blue-200">
                  {isEarlyElection && 'Vorgezogene Wahl nach Koalitionsbruch'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-blue-200 hover:text-white text-2xl"
            >
              ×
            </button>
          </div>
        </div>
        
        {/* Wahlkampf-Phase */}
        {electionPhase === 'campaign' && (
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-4">Wahlkampf</h3>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-800 mb-4">
                Die Parteien führen intensive Wahlkämpfe. Ihre bisherigen Entscheidungen als Bundeskanzler 
                werden die Wähler beeinflussen. Aktuelle Umfragewerte:
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {state.parties
                  .sort((a, b) => b.support - a.support)
                  .map(party => (
                    <div key={party.id} className="bg-white p-3 rounded border">
                      <div className="flex items-center space-x-2 mb-1">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: party.color }}
                        ></div>
                        <span className="font-medium text-sm">{party.name}</span>
                      </div>
                      <div className="text-lg font-bold">
                        {formatNumber(party.support, 'percentage')}
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
            
            <div className="flex justify-center">
              <button
                onClick={calculateElectionResults}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                Wahl durchführen
              </button>
            </div>
          </div>
        )}
        
        {/* Wahlergebnisse */}
        {electionPhase === 'results' && (
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-4">Wahlergebnis</h3>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-semibold mb-3">Endgültiges Ergebnis:</h4>
              
              <div className="space-y-3">
                {Object.entries(electionResults)
                  .sort(([,a], [,b]) => b - a)
                  .map(([partyId, percentage]) => {
                    const party = state.parties.find(p => p.id === partyId);
                    const change = percentage - (party?.support || 0);
                    
                    return (
                      <div key={partyId} className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2 w-40">
                          <div 
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: party?.color }}
                          ></div>
                          <span className="font-medium">{party?.name}</span>
                        </div>
                        
                        <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                          <div
                            className="h-full rounded-full flex items-center justify-end pr-2"
                            style={{
                              backgroundColor: party?.color,
                              width: `${Math.max(percentage, 5)}%`
                            }}
                          >
                            <span className="text-white text-sm font-semibold">
                              {formatNumber(percentage, 'percentage')}
                            </span>
                          </div>
                        </div>
                        
                        <div className={`text-sm font-medium w-16 text-right ${
                          change > 0 ? 'text-green-600' : change < 0 ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {change > 0 ? '+' : ''}{formatNumber(change, 'percentage')}
                        </div>
                      </div>
                    );
                  })
                }
              </div>
            </div>
            
            {/* Mögliche Koalitionen */}
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold mb-3">Mögliche Regierungskoalitionen:</h4>
              
              <div className="space-y-3">
                {getPossibleCoalitions().map((coalition, index) => (
                  <div key={index} className="border rounded p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {coalition.parties.map(partyId => (
                          <div key={partyId} className="flex items-center space-x-1">
                            <div 
                              className="w-3 h-3 rounded"
                              style={{ backgroundColor: getPartyColor(partyId) }}
                            ></div>
                            <span className="text-sm">{getPartyName(partyId)}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium">
                          {formatNumber(coalition.totalSupport, 'percentage')}
                        </span>
                        <button
                          onClick={() => startNegotiations(coalition)}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                        >
                          Verhandeln
                        </button>
                      </div>
                    </div>
                    
                    <div className="text-xs text-gray-600">
                      Stabilität: {formatNumber(coalition.stability, 'percentage')} | 
                      Einigkeit: {formatNumber(coalition.agreement, 'percentage')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Koalitionsverhandlungen */}
        {electionPhase === 'negotiations' && selectedCoalition && (
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-4">Koalitionsverhandlungen</h3>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="text-yellow-600" size={20} />
                <h4 className="font-semibold">Verhandlungsrunde {negotiationRound}</h4>
              </div>
              
              <div className="flex items-center space-x-2 mb-3">
                <span>Koalition:</span>
                {selectedCoalition.parties.map(partyId => (
                  <div key={partyId} className="flex items-center space-x-1">
                    <div 
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: getPartyColor(partyId) }}
                    ></div>
                    <span className="text-sm font-medium">{getPartyName(partyId)}</span>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="text-sm text-gray-600">Mehrheit:</span>
                  <div className="font-semibold">{formatNumber(selectedCoalition.totalSupport, 'percentage')}</div>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Stabilität:</span>
                  <div className="font-semibold">{formatNumber(selectedCoalition.stability, 'percentage')}</div>
                </div>
              </div>
            </div>
            
            {negotiationSuccess === null ? (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h5 className="font-medium mb-2">Verhandlungsthemen:</h5>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Verteilung der Ministerposten</li>
                    <li>• Koalitionsvertrag und Prioritäten</li>
                    <li>• Budget- und Finanzplanung</li>
                    <li>• Streitpunkte und Kompromisse</li>
                  </ul>
                </div>
                
                <div className="flex justify-center">
                  <button
                    onClick={conductNegotiation}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg"
                  >
                    Verhandlungsrunde durchführen
                  </button>
                </div>
              </div>
            ) : (
              <div className={`rounded-lg p-4 text-center ${
                negotiationSuccess ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center justify-center space-x-2 mb-2">
                  {negotiationSuccess ? (
                    <CheckCircle className="text-green-600" size={24} />
                  ) : (
                    <XCircle className="text-red-600" size={24} />
                  )}
                  <h4 className={`text-lg font-semibold ${
                    negotiationSuccess ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {negotiationSuccess ? 'Koalition gebildet!' : 'Verhandlungen gescheitert'}
                  </h4>
                </div>
                
                <p className={`mb-4 ${
                  negotiationSuccess ? 'text-green-700' : 'text-red-700'
                }`}>
                  {negotiationSuccess 
                    ? 'Die Koalitionsverhandlungen waren erfolgreich. Die neue Regierung kann ihre Arbeit aufnehmen.'
                    : 'Die Parteien konnten sich nicht einigen. Es sind weitere Verhandlungen oder Neuwahlen erforderlich.'
                  }
                </p>
                
                <button
                  onClick={onClose}
                  className={`font-medium py-2 px-6 rounded-lg ${
                    negotiationSuccess 
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-red-600 hover:bg-red-700 text-white'
                  }`}
                >
                  {negotiationSuccess ? 'Regierung bilden' : 'Zurück zum Spiel'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};