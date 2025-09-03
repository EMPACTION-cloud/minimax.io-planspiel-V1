import { EvaluationMetrics, PartyData } from '../types/gameTypes';

// Berechne neue Metriken basierend auf Effekten
export const calculateMetrics = (
  current: EvaluationMetrics,
  effects: Partial<EvaluationMetrics>
): EvaluationMetrics => {
  const updated = { ...current };
  
  // Wende alle Effekte an mit Min/Max-Begrenzungen
  Object.entries(effects).forEach(([key, value]) => {
    if (value !== undefined) {
      const currentValue = updated[key as keyof EvaluationMetrics] as number;
      let newValue = currentValue + value;
      
      // Anwenden von Min/Max-Begrenzungen je nach Metrik
      switch (key) {
        case 'popularity':
        case 'coalitionLiberal':
        case 'coalitionSocialDemocrats':
        case 'investmentAttractiveness':
        case 'energySecurity':
        case 'security':
        case 'co2ReductionPath':
        case 'electrificationRate':
        case 'renewableEnergyShare':
        case 'digitalizationIndex':
        case 'futureViabilityIndex':
          newValue = Math.max(0, Math.min(100, newValue));
          break;
        
        case 'unemploymentRate':
          newValue = Math.max(1, Math.min(15, newValue));
          break;
        
        case 'economicGrowth':
          newValue = Math.max(-10, Math.min(10, newValue));
          break;
        
        case 'medianIncome':
          newValue = Math.max(30000, Math.min(80000, newValue));
          break;
        
        case 'inflationRate':
          newValue = Math.max(-2, Math.min(10, newValue));
          break;
        
        case 'giniCoefficient':
          newValue = Math.max(0.2, Math.min(0.6, newValue));
          break;
        
        case 'bureaucracyIndex':
          newValue = Math.max(0, Math.min(200, newValue));
          break;
        
        case 'co2Reduction':
          newValue = Math.max(0, newValue); // Keine obere Grenze
          break;
        
        default:
          newValue = Math.max(0, newValue);
      }
      
      (updated as any)[key] = newValue;
    }
  });
  
  // Berechne abhängige Metriken
  updated.financialSustainability = calculateFinancialSustainability(updated);
  
  return updated;
};

// Berechne finanzielle Nachhaltigkeit basierend auf anderen Metriken
const calculateFinancialSustainability = (metrics: EvaluationMetrics): number => {
  // Vereinfachte Berechnung basierend auf verschiedenen Faktoren
  const debtFactor = Math.max(0, 100 - (metrics.taxRevenue * 0.1)); // Schuldenbelastung
  const growthFactor = (metrics.economicGrowth + 5) * 10; // Wirtschaftswachstum
  const inflationFactor = Math.max(0, 100 - metrics.inflationRate * 20); // Inflation
  
  const sustainability = (debtFactor + growthFactor + inflationFactor) / 3;
  return Math.max(0, Math.min(100, sustainability));
};

// Aktualisiere Partei-Unterstützung basierend auf Reaktionen
export const updatePartySupport = (
  parties: PartyData[],
  reactions: { [partyId: string]: number }
): PartyData[] => {
  return parties.map(party => {
    const reaction = reactions[party.id] || 0;
    const newSupport = Math.max(1, Math.min(50, party.support + reaction));
    
    return {
      ...party,
      support: newSupport
    };
  });
};

// Berechne Koalitionswahrscheinlichkeiten
export const calculateCoalitionProbabilities = (parties: PartyData[]) => {
  const coalitions: Array<{
    parties: string[];
    totalSupport: number;
    probability: number;
    stability: number;
  }> = [];
  
  // Alle möglichen Koalitionen mit mindestens 2 Parteien berechnen
  for (let i = 0; i < parties.length; i++) {
    for (let j = i + 1; j < parties.length; j++) {
      const party1 = parties[i];
      const party2 = parties[j];
      
      const totalSupport = party1.support + party2.support;
      if (totalSupport >= 40) { // Mindest-Koalitionsstärke
        const relationship = party1.relationshipMatrix[party2.id] || 0;
        const stability = Math.max(0, 50 + relationship);
        const probability = totalSupport >= 50 ? stability : stability * 0.7;
        
        coalitions.push({
          parties: [party1.id, party2.id],
          totalSupport,
          probability,
          stability
        });
      }
    }
    
    // Drei-Parteien-Koalitionen
    for (let j = i + 1; j < parties.length; j++) {
      for (let k = j + 1; k < parties.length; k++) {
        const party1 = parties[i];
        const party2 = parties[j];
        const party3 = parties[k];
        
        const totalSupport = party1.support + party2.support + party3.support;
        if (totalSupport >= 45) {
          const relationship12 = party1.relationshipMatrix[party2.id] || 0;
          const relationship13 = party1.relationshipMatrix[party3.id] || 0;
          const relationship23 = party2.relationshipMatrix[party3.id] || 0;
          
          const avgRelationship = (relationship12 + relationship13 + relationship23) / 3;
          const stability = Math.max(0, 40 + avgRelationship);
          const probability = totalSupport >= 50 ? stability : stability * 0.8;
          
          coalitions.push({
            parties: [party1.id, party2.id, party3.id],
            totalSupport,
            probability,
            stability
          });
        }
      }
    }
  }
  
  return coalitions.sort((a, b) => b.probability - a.probability);
};

// Formatiere Zahlen für Anzeige
export const formatNumber = (value: number, type: 'number' | 'percentage' | 'currency' | 'tons'): string => {
  switch (type) {
    case 'percentage':
      return `${value.toFixed(1)}%`;
    
    case 'currency':
      if (Math.abs(value) >= 1000000000) {
        return `${(value / 1000000000).toFixed(1)} Mrd. €`;
      } else if (Math.abs(value) >= 1000000) {
        return `${(value / 1000000).toFixed(1)} Mio. €`;
      } else if (Math.abs(value) >= 1000) {
        return `${(value / 1000).toFixed(1)}k €`;
      }
      return `${value.toFixed(0)} €`;
    
    case 'tons':
      if (Math.abs(value) >= 1000000) {
        return `${(value / 1000000).toFixed(1)} Mio. t`;
      } else if (Math.abs(value) >= 1000) {
        return `${(value / 1000).toFixed(1)}k t`;
      }
      return `${value.toFixed(0)} t`;
    
    default:
      return value.toFixed(1);
  }
};

// Berechne Trend (Pfeil nach oben/unten)
export const calculateTrend = (current: number, previous: number): 'up' | 'down' | 'stable' => {
  const diff = current - previous;
  if (Math.abs(diff) < 0.1) return 'stable';
  return diff > 0 ? 'up' : 'down';
};

// Validiere Entscheidungsvoraussetzungen
export const canMakeDecision = (
  decisionId: string,
  madeDecisions: Array<{ decisionId: string; date: Date }>,
  currentDate: Date,
  decisionsThisYear: number,
  maxPerYear: number
): boolean => {
  // Prüfe Jahres-Limit
  if (decisionsThisYear >= maxPerYear) return false;
  
  // Prüfe ob bereits getroffen
  const alreadyMade = madeDecisions.some(d => d.decisionId === decisionId);
  if (alreadyMade) return false;
  
  return true;
};

// Berechne Zinssatz basierend auf Schuldenstand
export const calculateInterestRate = (debt: number): number => {
  const baseRate = 3; // 3% Basiszinssatz
  const debtPenalty = (debt / 100000000000) * 0.3; // 0.3% je 100 Mrd. Euro Schulden
  return baseRate + debtPenalty;
};