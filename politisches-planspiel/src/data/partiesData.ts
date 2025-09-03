import { PartyData } from '../types/gameTypes';

export const partiesData: PartyData[] = [
  {
    id: 'progressive',
    name: 'Progressiven',
    color: '#fb923c', // Orange
    support: 25,
    loyalVoters: 60,
    swingVoters: 40,
    priorities: ['Digitalisierung', 'Innovation', 'Klimaschutz', 'Bildung'],
    redLines: ['Massive Steuererhöhungen', 'Rückbau erneuerbarer Energien'],
    relationshipMatrix: {
      'conservative': -20,
      'liberal': 30,
      'right': -60,
      'socialdemocrat': 15,
      'green': 40,
      'left': -10
    },
    coalitionWillingness: {
      'conservative': 20,
      'liberal': 80,
      'right': 5,
      'socialdemocrat': 70,
      'green': 85,
      'left': 35
    }
  },
  {
    id: 'conservative',
    name: 'Konservative',
    color: '#000000', // Schwarz
    support: 17,
    loyalVoters: 65,
    swingVoters: 35,
    priorities: ['Wirtschaft', 'Sicherheit', 'Tradition', 'Staatsfinanzen'],
    redLines: ['Massive Schuldenaufnahme', 'Schwache Verteidigung'],
    relationshipMatrix: {
      'progressive': -20,
      'liberal': 25,
      'right': -30,
      'socialdemocrat': -25,
      'green': -40,
      'left': -70
    },
    coalitionWillingness: {
      'progressive': 25,
      'liberal': 75,
      'right': 15,
      'socialdemocrat': 30,
      'green': 10,
      'left': 5
    }
  },
  {
    id: 'liberal',
    name: 'Liberale',
    color: '#facc15', // Gelb
    support: 15,
    loyalVoters: 55,
    swingVoters: 45,
    priorities: ['Wirtschaftsfreiheit', 'Innovation', 'Digitalisierung', 'Bürokratieabbau'],
    redLines: ['Planwirtschaft', 'Massive Regulierung'],
    relationshipMatrix: {
      'progressive': 30,
      'conservative': 25,
      'right': -25,
      'socialdemocrat': 10,
      'green': 5,
      'left': -50
    },
    coalitionWillingness: {
      'progressive': 80,
      'conservative': 75,
      'right': 10,
      'socialdemocrat': 60,
      'green': 45,
      'left': 20
    }
  },
  {
    id: 'right',
    name: 'Rechte',
    color: '#3b82f6', // Blau
    support: 14,
    loyalVoters: 70,
    swingVoters: 30,
    priorities: ['Migration', 'Nationale Souveränität', 'Tradition', 'EU-Kritik'],
    redLines: ['Weitere EU-Integration', 'Offene Grenzen'],
    relationshipMatrix: {
      'progressive': -60,
      'conservative': -30,
      'liberal': -25,
      'socialdemocrat': -45,
      'green': -80,
      'left': -90
    },
    coalitionWillingness: {
      'progressive': 5,
      'conservative': 15,
      'liberal': 10,
      'socialdemocrat': 5,
      'green': 0,
      'left': 0
    }
  },
  {
    id: 'socialdemocrat',
    name: 'Sozialdemokraten',
    color: '#ef4444', // Rot
    support: 11,
    loyalVoters: 60,
    swingVoters: 40,
    priorities: ['Soziale Gerechtigkeit', 'Arbeiterrechte', 'Rente', 'Gesundheit'],
    redLines: ['Sozialstaatsabbau', 'Massive Lohnkürzungen'],
    relationshipMatrix: {
      'progressive': 15,
      'conservative': -25,
      'liberal': 10,
      'right': -45,
      'green': 20,
      'left': 35
    },
    coalitionWillingness: {
      'progressive': 70,
      'conservative': 30,
      'liberal': 60,
      'right': 5,
      'green': 80,
      'left': 65
    }
  },
  {
    id: 'green',
    name: 'Grüne',
    color: '#22c55e', // Grün
    support: 10,
    loyalVoters: 65,
    swingVoters: 35,
    priorities: ['Klimaschutz', 'Umwelt', 'Nachhaltigkeit', 'Erneuerbare Energien'],
    redLines: ['Atomkraft-Ausbau', 'Kohle-Renaissance'],
    relationshipMatrix: {
      'progressive': 40,
      'conservative': -40,
      'liberal': 5,
      'right': -80,
      'socialdemocrat': 20,
      'left': 30
    },
    coalitionWillingness: {
      'progressive': 85,
      'conservative': 10,
      'liberal': 45,
      'right': 0,
      'socialdemocrat': 80,
      'left': 70
    }
  },
  {
    id: 'left',
    name: 'Linke',
    color: '#a855f7', // Lila
    support: 5,
    loyalVoters: 75,
    swingVoters: 25,
    priorities: ['Sozialismus', 'Umverteilung', 'Friedenspolitik', 'NATO-Kritik'],
    redLines: ['Militärische Ausrüstung', 'Neoliberale Politik'],
    relationshipMatrix: {
      'progressive': -10,
      'conservative': -70,
      'liberal': -50,
      'right': -90,
      'socialdemocrat': 35,
      'green': 30
    },
    coalitionWillingness: {
      'progressive': 35,
      'conservative': 5,
      'liberal': 20,
      'right': 0,
      'socialdemocrat': 65,
      'green': 70
    }
  },
  {
    id: 'others',
    name: 'Sonstige',
    color: '#6b7280', // Grau
    support: 3,
    loyalVoters: 30,
    swingVoters: 70,
    priorities: ['Verschiedene'],
    redLines: [],
    relationshipMatrix: {
      'progressive': 0,
      'conservative': 0,
      'liberal': 0,
      'right': 0,
      'socialdemocrat': 0,
      'green': 0,
      'left': 0
    },
    coalitionWillingness: {
      'progressive': 20,
      'conservative': 20,
      'liberal': 20,
      'right': 10,
      'socialdemocrat': 20,
      'green': 20,
      'left': 15
    }
  }
];