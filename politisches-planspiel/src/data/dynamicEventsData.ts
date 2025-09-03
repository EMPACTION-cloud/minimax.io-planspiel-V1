import { GameEvent, EvaluationMetrics } from '../types/gameTypes';

// Dynamische Ereignisse basierend auf Metrik-Schwellenwerten
export const dynamicEventsData: Array<{
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'negative' | 'neutral';
  stakeholder?: string;
  trigger: {
    metric: keyof EvaluationMetrics;
    condition: 'above' | 'below' | 'between';
    value: number | [number, number];
    onlyOnce?: boolean;
  };
  effects: Partial<EvaluationMetrics>;
  probability: number; // 0-1
}> = [
  // WIRTSCHAFTLICHE EREIGNISSE
  {
    id: 'ECO_BOOM',
    title: 'Wirtschaftsboom in Deutschland',
    description: 'Die deutsche Wirtschaft überflügelt alle Erwartungen. Internationale Investoren strömen ins Land.',
    type: 'positive',
    stakeholder: 'Wirtschaft',
    trigger: {
      metric: 'economicGrowth',
      condition: 'above',
      value: 3.5,
      onlyOnce: true
    },
    effects: {
      investmentAttractiveness: 15,
      popularity: 8,
      taxRevenue: 5000000000,
      unemploymentRate: -0.8
    },
    probability: 0.7
  },
  
  {
    id: 'ECO_RECESSION',
    title: 'Wirtschaftliche Rezession',
    description: 'Die deutsche Wirtschaft schrumpft deutlich. Unternehmen kündigen Stellenabbau an.',
    type: 'negative',
    stakeholder: 'Wirtschaft',
    trigger: {
      metric: 'economicGrowth',
      condition: 'below',
      value: -2,
      onlyOnce: false
    },
    effects: {
      unemploymentRate: 1.5,
      popularity: -12,
      taxRevenue: -8000000000,
      investmentAttractiveness: -10
    },
    probability: 0.8
  },
  
  // UMWELT-EREIGNISSE
  {
    id: 'ENV_CLIMATE_SUCCESS',
    title: 'Deutschland als Klimavorreiter gefeiert',
    description: 'Internationale Anerkennung für Deutschlands Fortschritte beim Klimaschutz. EU-Kommission lobt ambitionierte Ziele.',
    type: 'positive',
    stakeholder: 'EU',
    trigger: {
      metric: 'co2ReductionPath',
      condition: 'above',
      value: 75,
      onlyOnce: true
    },
    effects: {
      popularity: 10,
      investmentAttractiveness: 8,
      renewableEnergyShare: 5
    },
    probability: 0.9
  },
  
  {
    id: 'ENV_CLIMATE_FAILURE',
    title: 'Verfehlte Klimaziele sorgen für Kritik',
    description: 'Deutschland wird von der EU gerügt wegen unzureichender Fortschritte beim Klimaschutz. Strafzahlungen drohen.',
    type: 'negative',
    stakeholder: 'EU',
    trigger: {
      metric: 'co2ReductionPath',
      condition: 'below',
      value: 25,
      onlyOnce: false
    },
    effects: {
      popularity: -8,
      taxRevenue: -3000000000,
      investmentAttractiveness: -5
    },
    probability: 0.6
  },
  
  {
    id: 'ENV_ENERGY_CRISIS',
    title: 'Energieversorgung unter Druck',
    description: 'Internationale Energiekrise führt zu Versorgungsengpässen. Bürger und Industrie klagen über hohe Preise.',
    type: 'negative',
    stakeholder: 'Wirtschaft',
    trigger: {
      metric: 'energySecurity',
      condition: 'below',
      value: 30,
      onlyOnce: false
    },
    effects: {
      inflationRate: 1.5,
      popularity: -15,
      economicGrowth: -1.2,
      investmentAttractiveness: -8
    },
    probability: 0.7
  },
  
  // SOZIALE EREIGNISSE
  {
    id: 'SOC_INEQUALITY_PROTESTS',
    title: 'Proteste gegen soziale Ungleichheit',
    description: 'Große Demonstrationen in deutschen Städten gegen wachsende Einkommensungleichheit.',
    type: 'negative',
    stakeholder: 'Gewerkschaften',
    trigger: {
      metric: 'giniCoefficient',
      condition: 'above',
      value: 0.45,
      onlyOnce: false
    },
    effects: {
      popularity: -10,
      security: -5
    },
    probability: 0.5
  },
  
  {
    id: 'SOC_UNEMPLOYMENT_CRISIS',
    title: 'Arbeitslosigkeit erreicht kritisches Niveau',
    description: 'Die Arbeitslosenquote steigt dramatisch an. Gewerkschaften fordern sofortige Maßnahmen.',
    type: 'negative',
    stakeholder: 'Gewerkschaften',
    trigger: {
      metric: 'unemploymentRate',
      condition: 'above',
      value: 8,
      onlyOnce: false
    },
    effects: {
      popularity: -20,
      economicGrowth: -0.8,
      taxRevenue: -5000000000
    },
    probability: 0.8
  },
  
  // TECHNOLOGIE-EREIGNISSE
  {
    id: 'TECH_DIGITAL_SUCCESS',
    title: 'Deutschland wird zur digitalen Vorreiter-Nation',
    description: 'Internationale Auszeichnung für Deutschlands Digitalisierungsfortschritte. Tech-Konzerne investieren massiv.',
    type: 'positive',
    stakeholder: 'Wirtschaft',
    trigger: {
      metric: 'digitalizationIndex',
      condition: 'above',
      value: 85,
      onlyOnce: true
    },
    effects: {
      investmentAttractiveness: 12,
      economicGrowth: 0.8,
      futureViabilityIndex: 10,
      popularity: 6
    },
    probability: 0.9
  },
  
  {
    id: 'TECH_CYBER_ATTACK',
    title: 'Schwerer Cyber-Angriff auf Infrastrukturen',
    description: 'Hacker legen kritische Infrastrukturen lahm. Sicherheitsbehörden sprechen von nationalem Notfall.',
    type: 'negative',
    stakeholder: 'Sicherheitsbehörden',
    trigger: {
      metric: 'digitalizationIndex',
      condition: 'above',
      value: 70,
      onlyOnce: false
    },
    effects: {
      security: -15,
      popularity: -5,
      economicGrowth: -0.5,
      digitalizationIndex: -5
    },
    probability: 0.3
  },
  
  // INTERNATIONALE EREIGNISSE
  {
    id: 'INT_EU_LEADERSHIP',
    title: 'Deutschland übernimmt EU-Führungsrolle',
    description: 'Europäische Partner bitten Deutschland um Führung in der Krise. Internationale Anerkennung steigt.',
    type: 'positive',
    stakeholder: 'EU',
    trigger: {
      metric: 'investmentAttractiveness',
      condition: 'above',
      value: 80,
      onlyOnce: true
    },
    effects: {
      popularity: 8,
      security: 10,
      investmentAttractiveness: 5
    },
    probability: 0.6
  },
  
  {
    id: 'INT_TRADE_WAR',
    title: 'Deutschland in internationalen Handelskrieg verwickelt',
    description: 'Handelsstreitigkeiten belasten die deutsche Exportwirtschaft. Unternehmen warnen vor Rezession.',
    type: 'negative',
    stakeholder: 'China',
    trigger: {
      metric: 'economicGrowth',
      condition: 'between',
      value: [1, 3],
      onlyOnce: false
    },
    effects: {
      economicGrowth: -1.5,
      investmentAttractiveness: -10,
      unemploymentRate: 0.8
    },
    probability: 0.4
  },
  
  // GESUNDHEITSEREIGNISSE
  {
    id: 'HEALTH_BREAKTHROUGH',
    title: 'Medizinischer Durchbruch in Deutschland',
    description: 'Deutsche Forscher erzielen bahnbrechende Erfolge. Internationale Investitionen in Gesundheitswesen.',
    type: 'positive',
    stakeholder: 'Wissenschaft',
    trigger: {
      metric: 'futureViabilityIndex',
      condition: 'above',
      value: 80,
      onlyOnce: true
    },
    effects: {
      investmentAttractiveness: 8,
      popularity: 5,
      economicGrowth: 0.4
    },
    probability: 0.7
  },
  
  // BILDUNGSEREIGNISSE
  {
    id: 'EDU_BRAIN_DRAIN',
    title: 'Fachkräfte wandern massenhaft aus',
    description: 'Hochqualifizierte verlassen Deutschland wegen mangelnder Perspektiven. Wirtschaft warnt vor Kollaps.',
    type: 'negative',
    stakeholder: 'Wirtschaft',
    trigger: {
      metric: 'futureViabilityIndex',
      condition: 'below',
      value: 30,
      onlyOnce: false
    },
    effects: {
      economicGrowth: -1.0,
      digitalizationIndex: -8,
      investmentAttractiveness: -12,
      migration: -100000
    },
    probability: 0.6
  },
  
  // FINANZ-EREIGNISSE
  {
    id: 'FIN_DEBT_CRISIS',
    title: 'Schuldenkrise bedroht Staatsfinanzen',
    description: 'Rating-Agenturen stufen Deutschland herab. Zinsen steigen dramatisch an.',
    type: 'negative',
    stakeholder: 'Finanzmärkte',
    trigger: {
      metric: 'financialSustainability',
      condition: 'below',
      value: 25,
      onlyOnce: false
    },
    effects: {
      investmentAttractiveness: -20,
      economicGrowth: -2.0,
      popularity: -15,
      inflationRate: 2.0
    },
    probability: 0.9
  },
  
  // SICHERHEITSEREIGNISSE
  {
    id: 'SEC_TERROR_THREAT',
    title: 'Terroristische Bedrohung steigt',
    description: 'Sicherheitsbehörden warnen vor erhöhter Terrorgefahr. Bürger fordern besseren Schutz.',
    type: 'negative',
    stakeholder: 'Sicherheitsbehörden',
    trigger: {
      metric: 'security',
      condition: 'below',
      value: 40,
      onlyOnce: false
    },
    effects: {
      popularity: -8,
      investmentAttractiveness: -5,
      migration: -30000
    },
    probability: 0.4
  },
  
  // POPULARITÄTS-EREIGNISSE
  {
    id: 'POL_POPULARITY_BOOST',
    title: 'Kanzler erreicht Rekord-Beliebtheitswerte',
    description: 'Umfragen zeigen historisch hohe Zustimmungswerte. Internationale Medien würdigen Führungsstärke.',
    type: 'positive',
    stakeholder: 'Medien',
    trigger: {
      metric: 'popularity',
      condition: 'above',
      value: 70,
      onlyOnce: true
    },
    effects: {
      coalitionLiberal: 10,
      coalitionSocialDemocrats: 10,
      investmentAttractiveness: 5
    },
    probability: 0.8
  },
  
  {
    id: 'POL_CONFIDENCE_CRISIS',
    title: 'Vertrauenskrise in die Regierung',
    description: 'Umfragen zeigen dramatischen Vertrauensverlust. Opposition fordert Neuwahlen.',
    type: 'negative',
    stakeholder: 'Opposition',
    trigger: {
      metric: 'popularity',
      condition: 'below',
      value: 25,
      onlyOnce: false
    },
    effects: {
      coalitionLiberal: -15,
      coalitionSocialDemocrats: -15,
      security: -5
    },
    probability: 0.9
  }
];