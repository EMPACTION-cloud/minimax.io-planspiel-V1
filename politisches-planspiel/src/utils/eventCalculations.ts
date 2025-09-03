import { EvaluationMetrics, GameEvent } from '../types/gameTypes';
import { dynamicEventsData } from '../data/dynamicEventsData';

// Prüfe und trigger dynamische Ereignisse
export const checkDynamicEvents = (
  metrics: EvaluationMetrics,
  triggeredEvents: string[], // IDs bereits ausgelöster Ereignisse
  currentDate: Date
): GameEvent[] => {
  const newEvents: GameEvent[] = [];
  
  dynamicEventsData.forEach(eventTemplate => {
    // Prüfe ob Ereignis bereits ausgelöst wurde (für onlyOnce events)
    if (eventTemplate.trigger.onlyOnce && triggeredEvents.includes(eventTemplate.id)) {
      return;
    }
    
    // Prüfe Trigger-Bedingung
    const metricValue = metrics[eventTemplate.trigger.metric] as number;
    let shouldTrigger = false;
    
    switch (eventTemplate.trigger.condition) {
      case 'above':
        shouldTrigger = metricValue > (eventTemplate.trigger.value as number);
        break;
      case 'below':
        shouldTrigger = metricValue < (eventTemplate.trigger.value as number);
        break;
      case 'between':
        const [min, max] = eventTemplate.trigger.value as [number, number];
        shouldTrigger = metricValue >= min && metricValue <= max;
        break;
    }
    
    // Prüfe Wahrscheinlichkeit
    if (shouldTrigger && Math.random() < eventTemplate.probability) {
      const event: GameEvent = {
        id: eventTemplate.id,
        title: eventTemplate.title,
        description: eventTemplate.description,
        type: eventTemplate.type,
        date: new Date(currentDate),
        effects: eventTemplate.effects,
        stakeholder: eventTemplate.stakeholder,
        isTriggered: false
      };
      
      newEvents.push(event);
    }
  });
  
  return newEvents;
};

// Berechne Ereignis-Effekte auf Metriken
export const applyEventEffects = (
  currentMetrics: EvaluationMetrics,
  events: GameEvent[]
): EvaluationMetrics => {
  let updatedMetrics = { ...currentMetrics };
  
  events.forEach(event => {
    Object.entries(event.effects).forEach(([key, value]) => {
      if (value !== undefined) {
        const currentValue = updatedMetrics[key as keyof EvaluationMetrics] as number;
        let newValue = currentValue + value;
        
        // Min/Max-Begrenzungen anwenden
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
          case 'financialSustainability':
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
          case 'taxRevenue':
          case 'migration':
            newValue = Math.max(0, newValue);
            break;
          
          default:
            newValue = Math.max(0, newValue);
        }
        
        (updatedMetrics as any)[key] = newValue;
      }
    });
  });
  
  return updatedMetrics;
};

// Generiere Ereignis-Nachricht für UI
export const formatEventMessage = (event: GameEvent): string => {
  const effectsText = Object.entries(event.effects)
    .filter(([_, value]) => value !== 0)
    .map(([key, value]) => {
      const sign = value > 0 ? '+' : '';
      return `${key}: ${sign}${value}`;
    })
    .join(', ');
  
  return `${event.description}\n\nAuswirkungen: ${effectsText}`;
};

// Kategorisiere Ereignisse nach Stakeholder
export const groupEventsByStakeholder = (events: GameEvent[]): { [stakeholder: string]: GameEvent[] } => {
  return events.reduce((groups, event) => {
    const stakeholder = event.stakeholder || 'System';
    if (!groups[stakeholder]) {
      groups[stakeholder] = [];
    }
    groups[stakeholder].push(event);
    return groups;
  }, {} as { [stakeholder: string]: GameEvent[] });
};

// Prüfe kritische Ereignisse (die sofortige Aufmerksamkeit benötigen)
export const getCriticalEvents = (events: GameEvent[]): GameEvent[] => {
  return events.filter(event => 
    event.type === 'negative' && 
    Object.values(event.effects).some(effect => Math.abs(effect) > 10)
  );
};

// Simuliere Langzeit-Effekte von Ereignissen
export const calculateLongTermEffects = (
  event: GameEvent,
  monthsAfter: number
): Partial<EvaluationMetrics> => {
  const decayFactor = Math.max(0.1, 1 - (monthsAfter * 0.1)); // Effekt nimmt monatlich um 10% ab
  const longTermEffects: Partial<EvaluationMetrics> = {};
  
  Object.entries(event.effects).forEach(([key, value]) => {
    if (value !== undefined) {
      // Nur bestimmte Effekte haben Langzeitauswirkungen
      if (['investmentAttractiveness', 'digitalizationIndex', 'futureViabilityIndex'].includes(key)) {
        (longTermEffects as any)[key] = value * decayFactor * 0.3; // 30% des ursprünglichen Effekts
      }
    }
  });
  
  return longTermEffects;
};