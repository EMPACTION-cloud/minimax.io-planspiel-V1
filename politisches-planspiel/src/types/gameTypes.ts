// Grundlegende Typen für das politische Planspiel

export interface GameState {
  currentDate: Date;
  isPlaying: boolean;
  speed: number; // Sekunden pro Spieltag
  budget: number;
  debt: number;
  annualBudget: number;
  revenue: number;
  interestRate: number;
  evaluationMetrics: EvaluationMetrics;
  parties: PartyData[];
  playerParty: string;
  coalition: string[];
  decisions: Decision[];
  madeDecisions: MadeDecision[];
  events: GameEvent[];
  elections: Election[];
  yearlyReports: YearlyReport[];
  legislativeReports: LegislativeReport[];
  currentEventToShow?: string; // ID des aktuell anzuzeigenden Ereignisses
}

export interface EvaluationMetrics {
  popularity: number; // Wählerpopularität
  coalitionLiberal: number; // Zufriedenheit Liberale
  coalitionSocialDemocrats: number; // Zufriedenheit Sozialdemokraten
  unemploymentRate: number;
  economicGrowth: number;
  investmentAttractiveness: number;
  medianIncome: number;
  taxRevenue: number;
  inflationRate: number;
  financialSustainability: number;
  energySecurity: number;
  security: number;
  co2Reduction: number; // Tonnen reduziert
  co2ReductionPath: number; // Fortschritt zum Ziel
  electrificationRate: number;
  renewableEnergyShare: number;
  giniCoefficient: number;
  digitalizationIndex: number;
  bureaucracyIndex: number;
  futureViabilityIndex: number;
  migration: number;
  ageQuotient: number;
}

export interface PartyData {
  id: string;
  name: string;
  color: string;
  support: number; // Umfragewerte in %
  loyalVoters: number; // Stammwähler in %
  swingVoters: number; // Wechselwähler in %
  priorities: string[];
  redLines: string[];
  relationshipMatrix: { [partyId: string]: number }; // -100 bis +100
  coalitionWillingness: { [partyId: string]: number };
}

export interface Decision {
  id: string;
  title: string;
  description: string;
  category: PolicyArea;
  options: DecisionOption[];
  prerequisites?: string[]; // IDs von anderen Entscheidungen
  availableFrom?: Date;
  availableUntil?: Date;
  maxPerYear: number;
}

export interface DecisionOption {
  id: string; // 10-stellige ID + 4-stelliger Suffix
  title: string;
  description: string;
  cost: number;
  effects: Partial<EvaluationMetrics>;
  partyReactions: { [partyId: string]: number };
  justification: string;
  consequences: string[];
}

export interface MadeDecision {
  decisionId: string;
  optionId: string;
  date: Date;
  effects: Partial<EvaluationMetrics>;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'negative' | 'neutral';
  date: Date;
  effects: Partial<EvaluationMetrics>;
  stakeholder?: string;
  isTriggered: boolean;
  isRead?: boolean; // Wurde das Ereignis vom Spieler gelesen?
}

export interface Election {
  date: Date;
  type: 'regular' | 'early';
  results: { [partyId: string]: number };
  coalitionNegotiations?: CoalitionNegotiation;
}

export interface CoalitionNegotiation {
  possibleCoalitions: Coalition[];
  selectedCoalition?: Coalition;
  negotiations: NegotiationRound[];
}

export interface Coalition {
  parties: string[];
  totalSupport: number;
  stability: number;
  agreement: number;
}

export interface NegotiationRound {
  round: number;
  proposals: Proposal[];
  responses: Response[];
}

export interface Proposal {
  fromParty: string;
  toParty: string;
  demands: string[];
  offers: string[];
}

export interface Response {
  fromParty: string;
  accepted: boolean;
  counterProposal?: Proposal;
}

export interface YearlyReport {
  year: number;
  metrics: EvaluationMetrics;
  keyDecisions: MadeDecision[];
  majorEvents: GameEvent[];
  budget: {
    revenue: number;
    spending: number;
    deficit: number;
    debt: number;
    interestCosts: number;
  };
  partySupport: { [partyId: string]: number };
  grade: string;
  highlights: string[];
  challenges: string[];
}

export interface LegislativeReport {
  period: string; // "2025-2029"
  startDate: Date;
  endDate: Date;
  totalDecisions: number;
  keyAchievements: string[];
  coalitionChanges: string[];
  economicPerformance: {
    averageGrowth: number;
    debtIncrease: number;
    unemploymentChange: number;
  };
  finalMetrics: EvaluationMetrics;
  grade: string;
  legacy: string;
}

export enum PolicyArea {
  ENVIRONMENT = 'Umweltpolitik',
  ECONOMY = 'Wirtschaft & Wirtschaftswachstum',
  DEFENSE = 'Verteidigung',
  EDUCATION = 'Bildung',
  SOCIAL = 'Soziales',
  TRANSPORT = 'Verkehr',
  INFRASTRUCTURE = 'Infrastruktur',
  DIGITALIZATION = 'Digitalisierung',
  AGRICULTURE = 'Landwirtschaft',
  HEALTH = 'Gesundheit',
  HOUSING = 'Wohnen & Bauwesen',
  FOREIGN_POLICY = 'Außenpolitik',
  MIGRATION = 'Migration'
}

export interface GameSettings {
  startDate: Date;
  endDate: Date;
  gameSpeed: number;
  autoPause: boolean;
  soundEnabled: boolean;
}

export interface WidgetConfig {
  id: string;
  title: string;
  metric: keyof EvaluationMetrics;
  type: 'number' | 'percentage' | 'currency' | 'tons';
  size: 'small' | 'medium' | 'large';
  position: { x: number; y: number };
  color: string;
}