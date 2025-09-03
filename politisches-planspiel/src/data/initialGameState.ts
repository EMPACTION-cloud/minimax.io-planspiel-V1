import { GameState, EvaluationMetrics, PartyData } from '../types/gameTypes';
import { partiesData } from './partiesData';
import { decisionsData } from './decisionsData';

// Startwerte für alle Bewertungsmetriken
const initialMetrics: EvaluationMetrics = {
  popularity: 50, // Wählerpopularität der Progressiven
  coalitionLiberal: 50, // Zufriedenheit der Liberalen
  coalitionSocialDemocrats: 50, // Zufriedenheit der Sozialdemokraten
  unemploymentRate: 4.5, // Arbeitslosenquote in %
  economicGrowth: 1.8, // Wirtschaftswachstum in %
  investmentAttractiveness: 50, // Investitionsattraktivität
  medianIncome: 52000, // Median-Bruttoeinkommen in Euro
  taxRevenue: 420000000000, // Steueraufkommen in Euro (420 Mrd.)
  inflationRate: 2.3, // Inflationsrate in %
  financialSustainability: 65, // Finanzielle Tragfähigkeit (berechnet)
  energySecurity: 50, // Energiesicherheit
  security: 50, // Sicherheit
  co2Reduction: 0, // CO2-Reduktion in Tonnen
  co2ReductionPath: 50, // Fortschritt zum CO2-Ziel (475 Mio. t bis 2040)
  electrificationRate: 25, // Elektrifizierungsgrad in %
  renewableEnergyShare: 48, // Anteil erneuerbarer Energien in %
  giniCoefficient: 0.32, // Gini-Koeffizient (Ungleichheit)
  digitalizationIndex: 45, // Digitalisierungsindex
  bureaucracyIndex: 100, // Bürokratieindex (100 = Normalwert)
  futureViabilityIndex: 50, // Zukunftsfähigkeits-Index
  migration: 300000, // Migration (Ein-/Auswanderung)
  ageQuotient: 36.2 // Altersquotient
};

export const initialGameState: GameState = {
  currentDate: new Date(2025, 0, 1), // 1. Januar 2025
  isPlaying: false,
  speed: 1, // 1 Sekunde = 1 Tag
  budget: 25000000000, // 25 Mrd. Euro jährliches Budget
  debt: 0, // Startschulden: 0 Euro
  annualBudget: 25000000000,
  revenue: 420000000000, // 420 Mrd. Euro Haushaltseinnahmen
  interestRate: 3, // 3% Basiszinssatz
  evaluationMetrics: initialMetrics,
  parties: partiesData,
  playerParty: 'progressive', // Spieler ist Parteichef der Progressiven
  coalition: ['progressive', 'liberal', 'socialdemocrat'], // Startkoalition
  decisions: decisionsData,
  madeDecisions: [],
  events: [],
  elections: [],
  yearlyReports: [],
  legislativeReports: [],
  currentEventToShow: undefined // Kein Ereignis beim Start
};