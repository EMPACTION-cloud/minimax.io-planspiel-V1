import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  GameState,
  EvaluationMetrics,
  PartyData,
  MadeDecision,
  GameEvent,
  PolicyArea
} from '../types/gameTypes';
import { initialGameState } from '../data/initialGameState';
import { calculateMetrics, updatePartySupport } from '../utils/gameCalculations';
import { checkDynamicEvents, applyEventEffects } from '../utils/eventCalculations';

type GameAction =
  | { type: 'TICK_TIME' }
  | { type: 'PAUSE_GAME' }
  | { type: 'RESUME_GAME' }
  | { type: 'MAKE_DECISION'; payload: { decisionId: string; optionId: string } }
  | { type: 'TRIGGER_EVENT'; payload: GameEvent }
  | { type: 'UPDATE_METRICS'; payload: Partial<EvaluationMetrics> }
  | { type: 'SAVE_GAME' }
  | { type: 'LOAD_GAME'; payload: GameState }
  | { type: 'RESET_GAME' }
  | { type: 'NEXT_YEAR' }
  | { type: 'NEXT_LEGISLATIVE_PERIOD' }
  | { type: 'TRIGGER_ELECTION'; payload: { type: 'regular' | 'early'; reason?: string } }
  | { type: 'UPDATE_ELECTION_RESULTS'; payload: { results: { [partyId: string]: number }; newCoalition: string[]; parties: PartyData[] } }
  | { type: 'CHECK_COALITION_STABILITY' }
  | { type: 'MARK_EVENT_READ'; payload: string }
  | { type: 'SHOW_NEXT_UNREAD_EVENT' };

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'TICK_TIME': {
      if (!state.isPlaying) return state;
      
      const newDate = new Date(state.currentDate);
      newDate.setDate(newDate.getDate() + 1);
      
      // Prüfe auf Jahreswechsel
      const isNewYear = newDate.getFullYear() > state.currentDate.getFullYear();
      
      let updatedState = {
        ...state,
        currentDate: newDate
      };
      
      // Automatische Jahresauswertung
      if (isNewYear) {
        updatedState = handleYearChange(updatedState);
      }
      
      // Prüfe dynamische Ereignisse (alle 30 Spieltage)
      const dayOfYear = Math.floor((newDate.getTime() - new Date(newDate.getFullYear(), 0, 1).getTime()) / (1000 * 60 * 60 * 24));
      if (dayOfYear % 30 === 0) {
        const triggeredEventIds = updatedState.events.map(e => e.id);
        const newEvents = checkDynamicEvents(updatedState.evaluationMetrics, triggeredEventIds, newDate);
        
        if (newEvents.length > 0) {
          // Wende Ereignis-Effekte an
          updatedState.evaluationMetrics = applyEventEffects(updatedState.evaluationMetrics, newEvents);
          updatedState.events = [...updatedState.events, ...newEvents.map(e => ({ ...e, isTriggered: true }))];
          
          // Pausiere das Spiel um das erste neue Ereignis anzuzeigen
          updatedState.isPlaying = false;
          updatedState.currentEventToShow = newEvents[0].id;
        }
      }
      
      // Prüfe auf reguläre Wahl
      if (isNewYear && [2029, 2033, 2037].includes(newDate.getFullYear())) {
        updatedState.isPlaying = false;
        // Trigger election wird von der UI behandelt
      }
      
      // Prüfe auf Koalitionsbruch oder Misstrauensvotum
      if (updatedState.evaluationMetrics.coalitionLiberal < 10 || 
          updatedState.evaluationMetrics.coalitionSocialDemocrats < 10 ||
          updatedState.evaluationMetrics.popularity < 20) {
        updatedState.isPlaying = false;
        // Trigger election wird von der UI behandelt
      }
      
      return updatedState;
    }
    
    case 'PAUSE_GAME':
      return { ...state, isPlaying: false };
    
    case 'RESUME_GAME':
      return { ...state, isPlaying: true };
    
    case 'MAKE_DECISION': {
      const { decisionId, optionId } = action.payload;
      
      // Finde Entscheidung und Option
      const decision = state.decisions.find(d => d.id === decisionId);
      const option = decision?.options.find(o => o.id === optionId);
      
      if (!decision || !option) return state;
      
      // Erstelle MadeDecision
      const madeDecision: MadeDecision = {
        decisionId,
        optionId,
        date: new Date(state.currentDate),
        effects: option.effects
      };
      
      // Aktualisiere Metriken
      const newMetrics = calculateMetrics(state.evaluationMetrics, option.effects);
      
      // Aktualisiere Parteien-Support
      const updatedParties = updatePartySupport(state.parties, option.partyReactions);
      
      // Aktualisiere Budget
      const newDebt = state.debt + option.cost;
      const newInterestRate = 3 + (newDebt / 100000000000) * 0.3; // 0.3% je 100 Mrd.
      
      return {
        ...state,
        evaluationMetrics: newMetrics,
        parties: updatedParties,
        debt: newDebt,
        interestRate: newInterestRate,
        madeDecisions: [...state.madeDecisions, madeDecision]
      };
    }
    
    case 'TRIGGER_EVENT': {
      const event = action.payload;
      const updatedMetrics = calculateMetrics(state.evaluationMetrics, event.effects);
      
      return {
        ...state,
        evaluationMetrics: updatedMetrics,
        events: [...state.events, { ...event, isTriggered: true }]
      };
    }
    
    case 'UPDATE_METRICS':
      return {
        ...state,
        evaluationMetrics: calculateMetrics(state.evaluationMetrics, action.payload)
      };
    
    case 'NEXT_YEAR': {
      const newDate = new Date(state.currentDate.getFullYear() + 1, 0, 1);
      return handleYearChange({
        ...state,
        currentDate: newDate
      });
    }
    
    case 'NEXT_LEGISLATIVE_PERIOD': {
      // Springe zum nächsten Wahltermin
      const currentYear = state.currentDate.getFullYear();
      let nextElectionYear: number;
      
      if (currentYear < 2029) nextElectionYear = 2029;
      else if (currentYear < 2033) nextElectionYear = 2033;
      else nextElectionYear = 2037;
      
      const newDate = new Date(nextElectionYear, 8, 1); // 1. September Wahltermin
      
      return {
        ...state,
        currentDate: newDate,
        isPlaying: false // Pausiere für Wahl
      };
    }
    
    case 'SAVE_GAME': {
      localStorage.setItem('politisches-planspiel-save', JSON.stringify(state));
      return state;
    }
    
    case 'LOAD_GAME':
      return action.payload;
    
    case 'RESET_GAME':
      localStorage.removeItem('politisches-planspiel-save');
      return initialGameState;
    
    case 'TRIGGER_ELECTION':
      // Pausiere das Spiel für Wahlen
      return {
        ...state,
        isPlaying: false
      };
    
    case 'UPDATE_ELECTION_RESULTS': {
      const { results, newCoalition, parties } = action.payload;
      
      // Erstelle Wahl-Objekt
      const election = {
        date: new Date(state.currentDate),
        type: [2029, 2033, 2037].includes(state.currentDate.getFullYear()) ? 'regular' as const : 'early' as const,
        results
      };
      
      return {
        ...state,
        parties,
        coalition: newCoalition,
        elections: [...state.elections, election],
        isPlaying: true // Spiel wieder starten
      };
    }
    
    case 'CHECK_COALITION_STABILITY': {
      // Prüfe Koalitionsstabilität
      const liberalSatisfaction = state.evaluationMetrics.coalitionLiberal;
      const socialDemocratSatisfaction = state.evaluationMetrics.coalitionSocialDemocrats;
      
      if (liberalSatisfaction < 10 && state.coalition.includes('liberal')) {
        // Liberale verlassen Koalition
        const newCoalition = state.coalition.filter(p => p !== 'liberal');
        const totalSupport = newCoalition.reduce((sum, partyId) => {
          const party = state.parties.find(p => p.id === partyId);
          return sum + (party?.support || 0);
        }, 0);
        
        if (totalSupport < 40) {
          // Neuwahl erforderlich
          return {
            ...state,
            coalition: newCoalition,
            isPlaying: false
          };
        }
        
        return {
          ...state,
          coalition: newCoalition
        };
      }
      
      if (socialDemocratSatisfaction < 10 && state.coalition.includes('socialdemocrat')) {
        // Sozialdemokraten verlassen Koalition
        const newCoalition = state.coalition.filter(p => p !== 'socialdemocrat');
        const totalSupport = newCoalition.reduce((sum, partyId) => {
          const party = state.parties.find(p => p.id === partyId);
          return sum + (party?.support || 0);
        }, 0);
        
        if (totalSupport < 40) {
          // Neuwahl erforderlich
          return {
            ...state,
            coalition: newCoalition,
            isPlaying: false
          };
        }
        
        return {
          ...state,
          coalition: newCoalition
        };
      }
      
      return state;
    }
    
    case 'MARK_EVENT_READ': {
      const eventId = action.payload;
      
      // Markiere Ereignis als gelesen
      const updatedEvents = state.events.map(event => 
        event.id === eventId ? { ...event, isRead: true } : event
      );
      
      // Finde nächstes ungelesenes Ereignis
      const unreadEvents = updatedEvents.filter(e => e.isTriggered && !e.isRead);
      const nextEventId = unreadEvents.length > 0 ? unreadEvents[0].id : null;
      
      return {
        ...state,
        events: updatedEvents,
        currentEventToShow: nextEventId,
        isPlaying: nextEventId ? false : state.isPlaying // Spiel läuft weiter wenn keine Events mehr
      };
    }
    
    case 'SHOW_NEXT_UNREAD_EVENT': {
      const unreadEvents = state.events.filter(e => e.isTriggered && !e.isRead);
      const nextEventId = unreadEvents.length > 0 ? unreadEvents[0].id : null;
      
      return {
        ...state,
        currentEventToShow: nextEventId,
        isPlaying: nextEventId ? false : state.isPlaying
      };
    }
    
    default:
      return state;
  }
};

// Hilfsfunktion für Jahreswechsel
const handleYearChange = (state: GameState): GameState => {
  const year = state.currentDate.getFullYear();
  
  // Berechne Zinskosten
  const interestCosts = state.debt * (state.interestRate / 100);
  
  // Erstelle Jahresbericht
  const yearlyReport = {
    year,
    metrics: { ...state.evaluationMetrics },
    keyDecisions: state.madeDecisions.filter(d => d.date.getFullYear() === year),
    majorEvents: state.events.filter(e => e.date.getFullYear() === year && e.isTriggered),
    budget: {
      revenue: state.revenue,
      spending: state.annualBudget,
      deficit: state.annualBudget - state.revenue,
      debt: state.debt,
      interestCosts
    },
    partySupport: Object.fromEntries(state.parties.map(p => [p.id, p.support])),
    grade: calculateYearGrade(state.evaluationMetrics),
    highlights: generateHighlights(state.evaluationMetrics),
    challenges: generateChallenges(state.evaluationMetrics)
  };
  
  return {
    ...state,
    yearlyReports: [...state.yearlyReports, yearlyReport]
  };
};

const calculateYearGrade = (metrics: EvaluationMetrics): string => {
  const scores = [
    metrics.popularity,
    metrics.economicGrowth * 10 + 50, // Normalisiere auf 0-100
    (10 - metrics.unemploymentRate) * 10, // Niedrigere Arbeitslosigkeit = bessere Note
    metrics.investmentAttractiveness,
    metrics.energySecurity,
    metrics.security,
    metrics.co2ReductionPath
  ];
  
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  
  if (average >= 80) return 'Sehr gut';
  if (average >= 70) return 'Gut';
  if (average >= 60) return 'Befriedigend';
  if (average >= 50) return 'Ausreichend';
  return 'Mangelhaft';
};

const generateHighlights = (metrics: EvaluationMetrics): string[] => {
  const highlights: string[] = [];
  
  if (metrics.popularity > 70) highlights.push('Hohe Beliebtheitswerte');
  if (metrics.economicGrowth > 3) highlights.push('Starkes Wirtschaftswachstum');
  if (metrics.unemploymentRate < 3) highlights.push('Niedrige Arbeitslosigkeit');
  if (metrics.co2ReductionPath > 70) highlights.push('Guter Fortschritt beim Klimaschutz');
  if (metrics.energySecurity > 80) highlights.push('Hohe Energiesicherheit');
  
  return highlights.length > 0 ? highlights : ['Stabilität in schwierigen Zeiten'];
};

const generateChallenges = (metrics: EvaluationMetrics): string[] => {
  const challenges: string[] = [];
  
  if (metrics.popularity < 30) challenges.push('Niedrige Popularität');
  if (metrics.economicGrowth < 0) challenges.push('Wirtschaftlicher Rückgang');
  if (metrics.unemploymentRate > 6) challenges.push('Hohe Arbeitslosigkeit');
  if (metrics.co2ReductionPath < 30) challenges.push('Verfehlte Klimaziele');
  if (metrics.inflationRate > 4) challenges.push('Hohe Inflation');
  
  return challenges.length > 0 ? challenges : ['Weitere Verbesserungen erforderlich'];
};

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  
  // Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (state.isPlaying) {
      interval = setInterval(() => {
        dispatch({ type: 'TICK_TIME' });
      }, 1000); // 1 Sekunde = 1 Spieltag
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state.isPlaying]);
  
  // Auto-save Effect
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      dispatch({ type: 'SAVE_GAME' });
    }, 30000); // Auto-save alle 30 Sekunden
    
    return () => clearInterval(autoSaveInterval);
  }, []);
  
  // Load saved game on mount
  useEffect(() => {
    const savedGame = localStorage.getItem('politisches-planspiel-save');
    if (savedGame) {
      try {
        const parsedGame = JSON.parse(savedGame);
        // Konvertiere Datumsstrings zurück zu Date-Objekten
        parsedGame.currentDate = new Date(parsedGame.currentDate);
        dispatch({ type: 'LOAD_GAME', payload: parsedGame });
      } catch (error) {
        console.error('Fehler beim Laden des Spielstands:', error);
      }
    }
  }, []);
  
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame muss innerhalb eines GameProvider verwendet werden');
  }
  return context;
};