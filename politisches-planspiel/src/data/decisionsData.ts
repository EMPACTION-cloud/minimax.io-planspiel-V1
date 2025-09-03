import { Decision, PolicyArea } from '../types/gameTypes';

export const decisionsData: Decision[] = [
  // UMWELTPOLITIK
  {
    id: 'ENV_001',
    title: 'Klimaschutzgesetz verschärfen',
    description: 'Sollen die deutschen Klimaziele für 2030 verschärft und rechtlich verbindlicher gemacht werden?',
    category: PolicyArea.ENVIRONMENT,
    maxPerYear: 1,
    options: [
      {
        id: 'ENV_001.0001',
        title: 'Drastische Verschärfung (-65% CO2 bis 2030)',
        description: 'Klimaziele auf 65% CO2-Reduktion bis 2030 setzen mit Strafzahlungen bei Verfehlungen',
        cost: 15000000000,
        effects: {
          co2ReductionPath: 25,
          renewableEnergyShare: 8,
          economicGrowth: -1.2,
          investmentAttractiveness: -5,
          popularity: -3
        },
        partyReactions: {
          'progressive': 3,
          'conservative': -8,
          'liberal': -6,
          'right': -12,
          'socialdemocrat': 1,
          'green': 15,
          'left': 8
        },
        justification: 'Ambitionierte Klimaziele schaffen Planungssicherheit für Investoren und positionieren Deutschland als Vorreiter',
        consequences: ['Hohe Investitionen in grüne Technologien erforderlich', 'Mögliche Belastung für Industrie']
      },
      {
        id: 'ENV_001.0002',
        title: 'Moderate Anpassung (-55% CO2 bis 2030)',
        description: 'Klimaziele gemäß EU-Vorgaben auf 55% CO2-Reduktion anpassen',
        cost: 8000000000,
        effects: {
          co2ReductionPath: 15,
          renewableEnergyShare: 5,
          economicGrowth: -0.3,
          popularity: 2
        },
        partyReactions: {
          'progressive': 5,
          'conservative': -2,
          'liberal': 2,
          'right': -6,
          'socialdemocrat': 3,
          'green': 8,
          'left': 4
        },
        justification: 'Ausgewogener Ansatz zwischen Klimaschutz und wirtschaftlicher Stabilität',
        consequences: ['Kontinuierliche Investitionen in erneuerbare Energien', 'EU-konforme Klimapolitik']
      },
      {
        id: 'ENV_001.0003',
        title: 'Status quo beibehalten',
        description: 'Aktuelle Klimaziele unverändert lassen',
        cost: 0,
        effects: {
          co2ReductionPath: -5,
          popularity: -2
        },
        partyReactions: {
          'progressive': -3,
          'conservative': 5,
          'liberal': 3,
          'right': 8,
          'socialdemocrat': -1,
          'green': -15,
          'left': -5
        },
        justification: 'Stabilität für Unternehmen durch Planungssicherheit ohne neue Belastungen',
        consequences: ['Risiko von EU-Strafzahlungen', 'Kritik von Umweltverbänden']
      },
      {
        id: 'ENV_001.0004',
        title: 'Marktwirtschaftliche Lösung',
        description: 'CO2-Zertifikatehandel stärken und Preise erhöhen statt staatliche Vorgaben',
        cost: -2000000000,
        effects: {
          co2ReductionPath: 8,
          economicGrowth: 0.5,
          investmentAttractiveness: 3,
          taxRevenue: 2000000000
        },
        partyReactions: {
          'progressive': 2,
          'conservative': 8,
          'liberal': 12,
          'right': 3,
          'socialdemocrat': -2,
          'green': -8,
          'left': -10
        },
        justification: 'Marktmechanismen sind effizienter als staatliche Regulierung',
        consequences: ['Höhere Energiekosten für Verbraucher', 'Technologische Innovationen durch Preissignale']
      }
    ]
  },
  
  // WIRTSCHAFT
  {
    id: 'ECO_001',
    title: 'Investitionsprogramm "Deutschland 2030"',
    description: 'Ein umfassendes staatliches Investitionsprogramm für Infrastruktur und Technologie auflegen?',
    category: PolicyArea.ECONOMY,
    maxPerYear: 1,
    options: [
      {
        id: 'ECO_001.0001',
        title: 'Großprogramm 100 Mrd. Euro',
        description: '100 Milliarden Euro über 4 Jahre in Infrastruktur, Digitalisierung und grüne Technologien',
        cost: 25000000000,
        effects: {
          economicGrowth: 2.5,
          unemploymentRate: -1.2,
          investmentAttractiveness: 15,
          digitalizationIndex: 12,
          futureViabilityIndex: 10,
          popularity: 8
        },
        partyReactions: {
          'progressive': 10,
          'conservative': -5,
          'liberal': -3,
          'right': -8,
          'socialdemocrat': 12,
          'green': 8,
          'left': 15
        },
        justification: 'Massive Investitionen schaffen Wachstum und Arbeitsplätze',
        consequences: ['Hohe Schuldenaufnahme erforderlich', 'Langfristige positive Effekte auf Wirtschaftsleistung']
      },
      {
        id: 'ECO_001.0002',
        title: 'Gezieltes Programm 40 Mrd. Euro',
        description: '40 Milliarden Euro fokussiert auf Schlüsseltechnologien und Digitalisierung',
        cost: 10000000000,
        effects: {
          economicGrowth: 1.2,
          unemploymentRate: -0.5,
          investmentAttractiveness: 8,
          digitalizationIndex: 8,
          futureViabilityIndex: 6,
          popularity: 5
        },
        partyReactions: {
          'progressive': 8,
          'conservative': 2,
          'liberal': 5,
          'right': -3,
          'socialdemocrat': 6,
          'green': 4,
          'left': 8
        },
        justification: 'Fokussierte Investitionen in Zukunftsbereiche mit hoher Rendite',
        consequences: ['Moderate Schuldenaufnahme', 'Konzentration auf innovative Bereiche']
      },
      {
        id: 'ECO_001.0003',
        title: 'Keine zusätzlichen Investitionen',
        description: 'Auf neue Staatsinvestitionen verzichten, private Investitionen fördern',
        cost: 0,
        effects: {
          economicGrowth: -0.5,
          futureViabilityIndex: -3,
          popularity: -5
        },
        partyReactions: {
          'progressive': -8,
          'conservative': 8,
          'liberal': 10,
          'right': 5,
          'socialdemocrat': -10,
          'green': -6,
          'left': -15
        },
        justification: 'Haushaltskonsolidierung und Vertrauen auf private Initiative',
        consequences: ['Geringere öffentliche Verschuldung', 'Risiko von Investitionsrückstand']
      }
    ]
  },
  
  // BILDUNG
  {
    id: 'EDU_001',
    title: 'Digitalpakt Schule 2.0',
    description: 'Wie soll die digitale Ausstattung der Schulen weiter vorangetrieben werden?',
    category: PolicyArea.EDUCATION,
    maxPerYear: 1,
    options: [
      {
        id: 'EDU_001.0001',
        title: 'Vollausstattung aller Schulen',
        description: '20 Milliarden für komplette Digitalisierung: Tablets für alle Schüler, Glasfaser, KI-Tutoren',
        cost: 20000000000,
        effects: {
          digitalizationIndex: 20,
          futureViabilityIndex: 15,
          economicGrowth: 0.8,
          popularity: 12
        },
        partyReactions: {
          'progressive': 15,
          'conservative': 5,
          'liberal': 12,
          'right': -2,
          'socialdemocrat': 10,
          'green': 8,
          'left': 12
        },
        justification: 'Bildung ist die wichtigste Zukunftsinvestition',
        consequences: ['Massive Verbesserung der digitalen Kompetenzen', 'Hohe Anfangsinvestitionen']
      },
      {
        id: 'EDU_001.0002',
        title: 'Grundausstattung erweitern',
        description: '8 Milliarden für Breitband-Internet und Tablets für bedürftige Schüler',
        cost: 8000000000,
        effects: {
          digitalizationIndex: 10,
          futureViabilityIndex: 8,
          economicGrowth: 0.3,
          popularity: 6
        },
        partyReactions: {
          'progressive': 8,
          'conservative': 8,
          'liberal': 8,
          'right': 2,
          'socialdemocrat': 12,
          'green': 6,
          'left': 8
        },
        justification: 'Ausgewogene Investition mit Fokus auf Chancengleichheit',
        consequences: ['Schrittweise Verbesserung', 'Fokus auf soziale Gerechtigkeit']
      },
      {
        id: 'EDU_001.0003',
        title: 'Status quo mit kleinen Verbesserungen',
        description: '2 Milliarden für Wartung und punktuelle Verbesserungen',
        cost: 2000000000,
        effects: {
          digitalizationIndex: 3,
          popularity: -2
        },
        partyReactions: {
          'progressive': -5,
          'conservative': 5,
          'liberal': 2,
          'right': 8,
          'socialdemocrat': -3,
          'green': -2,
          'left': -8
        },
        justification: 'Kontinuität und finanzielle Vorsicht',
        consequences: ['Langsamer Fortschritt', 'Risiko des Zurückfallens im internationalen Vergleich']
      }
    ]
  },
  
  // SOZIALES
  {
    id: 'SOC_001',
    title: 'Bürgergeld-Reform',
    description: 'Wie soll das Bürgergeld weiterentwickelt werden?',
    category: PolicyArea.SOCIAL,
    maxPerYear: 1,
    options: [
      {
        id: 'SOC_001.0001',
        title: 'Bedingungsloses Grundeinkommen testen',
        description: 'Pilotprojekt mit 1000 Euro monatlich für alle Erwachsenen in 3 Modellregionen',
        cost: 5000000000,
        effects: {
          popularity: 15,
          giniCoefficient: -0.05,
          economicGrowth: 0.5,
          bureaucracyIndex: -20
        },
        partyReactions: {
          'progressive': 12,
          'conservative': -15,
          'liberal': -8,
          'right': -20,
          'socialdemocrat': 8,
          'green': 10,
          'left': 20
        },
        justification: 'Innovative Lösung für soziale Sicherheit im 21. Jahrhundert',
        consequences: ['Hohe gesellschaftliche Diskussion', 'Experimenteller Charakter']
      },
      {
        id: 'SOC_001.0002',
        title: 'Bürgergeld erhöhen',
        description: 'Regelbedarfe um 10% erhöhen und Hinzuverdienst-Möglichkeiten verbessern',
        cost: 3000000000,
        effects: {
          popularity: 8,
          giniCoefficient: -0.02,
          economicGrowth: 0.2
        },
        partyReactions: {
          'progressive': 5,
          'conservative': -8,
          'liberal': -5,
          'right': -15,
          'socialdemocrat': 12,
          'green': 8,
          'left': 15
        },
        justification: 'Armut bekämpfen und Würde der Betroffenen wahren',
        consequences: ['Höhere Sozialausgaben', 'Verbesserte Lebenssituation']
      },
      {
        id: 'SOC_001.0003',
        title: 'Bürgergeld reformieren',
        description: 'Mehr Sanktionen bei Arbeitsverweigerung, stärkere Aktivierung',
        cost: -1000000000,
        effects: {
          popularity: -5,
          unemploymentRate: -0.3,
          giniCoefficient: 0.01
        },
        partyReactions: {
          'progressive': -2,
          'conservative': 12,
          'liberal': 8,
          'right': 15,
          'socialdemocrat': -10,
          'green': -8,
          'left': -20
        },
        justification: 'Fördern und Fordern stärker betonen',
        consequences: ['Mögliche Härten für Betroffene', 'Höherer Druck zur Arbeitsaufnahme']
      }
    ]
  },
  
  // VERKEHR
  {
    id: 'TRA_001',
    title: 'Verkehrswende beschleunigen',
    description: 'Mit welchen Maßnahmen soll der Verkehrssektor klimaneutral werden?',
    category: PolicyArea.TRANSPORT,
    maxPerYear: 1,
    options: [
      {
        id: 'TRA_001.0001',
        title: 'Massiver ÖPNV-Ausbau + Tempolimit',
        description: '50 Mrd. für ÖPNV, 9-Euro-Ticket dauerhaft, Tempolimit 120 km/h, City-Maut',
        cost: 50000000000,
        effects: {
          co2ReductionPath: 15,
          popularity: 5,
          economicGrowth: -0.5,
          electrificationRate: 8
        },
        partyReactions: {
          'progressive': 12,
          'conservative': -10,
          'liberal': -8,
          'right': -15,
          'socialdemocrat': 15,
          'green': 20,
          'left': 18
        },
        justification: 'Öffentlicher Verkehr ist der Schlüssel zur Verkehrswende',
        consequences: ['Drastische Veränderung der Mobilität', 'Widerstand von Autofahrern']
      },
      {
        id: 'TRA_001.0002',
        title: 'Elektromobilität fördern',
        description: '20 Mrd. für Ladenetz-Ausbau und E-Auto-Prämien',
        cost: 20000000000,
        effects: {
          co2ReductionPath: 10,
          electrificationRate: 12,
          investmentAttractiveness: 5,
          popularity: 8
        },
        partyReactions: {
          'progressive': 10,
          'conservative': 3,
          'liberal': 12,
          'right': -5,
          'socialdemocrat': 8,
          'green': 15,
          'left': 5
        },
        justification: 'Technologieoffenheit und Innovationsförderung',
        consequences: ['Stärkung der deutschen Autoindustrie', 'Abhängigkeit von Batterietechnologie']
      },
      {
        id: 'TRA_001.0003',
        title: 'Marktwirtschaftliche Lösung',
        description: 'CO2-Preis für Verkehr deutlich erhöhen, keine direkten Subventionen',
        cost: 0,
        effects: {
          co2ReductionPath: 6,
          taxRevenue: 5000000000,
          popularity: -3,
          inflationRate: 0.2
        },
        partyReactions: {
          'progressive': 3,
          'conservative': 8,
          'liberal': 15,
          'right': 5,
          'socialdemocrat': -8,
          'green': -5,
          'left': -12
        },
        justification: 'Preissignale schaffen die richtigen Anreize',
        consequences: ['Höhere Spritkosten', 'Belastung für Geringverdiener']
      }
    ]
  },
  
  
  // VERTEIDIGUNG
  {
    id: 'DEF_001',
    title: 'Verteidigungsausgaben erhöhen',
    description: 'Sollen die deutschen Verteidigungsausgaben auf das NATO-Ziel von 2% des BIP erhöht werden?',
    category: PolicyArea.DEFENSE,
    maxPerYear: 1,
    options: [
      {
        id: 'DEF_001.0001',
        title: 'Sofortige Erhöhung auf 2% BIP',
        description: 'Massive Erhöhung der Verteidigungsausgaben um 30 Milliarden Euro jährlich',
        cost: 30000000000,
        effects: {
          security: 20,
          popularity: -8,
          economicGrowth: 0.5,
          investmentAttractiveness: -3
        },
        partyReactions: {
          'progressive': -5,
          'conservative': 15,
          'liberal': 3,
          'right': 12,
          'socialdemocrat': -8,
          'green': -15,
          'left': -25
        },
        justification: 'NATO-Verpflichtungen erfüllen und Sicherheit stärken',
        consequences: ['Deutlich höhere Staatsausgaben', 'Stärkung der Bundeswehr']
      },
      {
        id: 'DEF_001.0002',
        title: 'Schrittweise Erhöhung auf 1.8%',
        description: 'Moderate Erhöhung um 20 Milliarden über 3 Jahre',
        cost: 20000000000,
        effects: {
          security: 12,
          popularity: -3
        },
        partyReactions: {
          'progressive': -2,
          'conservative': 8,
          'liberal': 5,
          'right': 8,
          'socialdemocrat': -3,
          'green': -8,
          'left': -15
        },
        justification: 'Ausgewogener Ansatz zwischen Sicherheit und Haushalt',
        consequences: ['Kontinuierlicher Ausbau der Verteidigungsfähigkeiten']
      },
      {
        id: 'DEF_001.0003',
        title: 'Status quo beibehalten',
        description: 'Verteidigungsausgaben auf aktuellem Niveau halten',
        cost: 0,
        effects: {
          security: -5,
          popularity: 2
        },
        partyReactions: {
          'progressive': 2,
          'conservative': -8,
          'liberal': 2,
          'right': -10,
          'socialdemocrat': 5,
          'green': 8,
          'left': 12
        },
        justification: 'Haushaltskonsolidierung hat Priorität',
        consequences: ['Mögliche NATO-Kritik', 'Begrenzte Verteidigungsfähigkeiten']
      }
    ]
  },
  
  {
    id: 'DEF_002',
    title: 'Cyber-Verteidigung ausbauen',
    description: 'Wie soll Deutschland auf wachsende Cyber-Bedrohungen reagieren?',
    category: PolicyArea.DEFENSE,
    maxPerYear: 1,
    options: [
      {
        id: 'DEF_002.0001',
        title: 'Cyber-Kommando aufbauen',
        description: '5 Milliarden für neue Cyber-Verteidigungseinheit',
        cost: 5000000000,
        effects: {
          security: 15,
          digitalizationIndex: 8,
          futureViabilityIndex: 5
        },
        partyReactions: {
          'progressive': 8,
          'conservative': 12,
          'liberal': 10,
          'right': 8,
          'socialdemocrat': 3,
          'green': -2,
          'left': -5
        },
        justification: 'Schutz kritischer Infrastrukturen vor Cyber-Angriffen',
        consequences: ['Neue militärische Fähigkeiten', 'Datenschutz-Diskussionen']
      }
    ]
  },
  
  // GESUNDHEIT
  {
    id: 'HEA_001',
    title: 'Gesundheitssystem reformieren',
    description: 'Wie soll das deutsche Gesundheitssystem für die Zukunft aufgestellt werden?',
    category: PolicyArea.HEALTH,
    maxPerYear: 1,
    options: [
      {
        id: 'HEA_001.0001',
        title: 'Bürgerversicherung einführen',
        description: 'Alle Bürger in einer gemeinsamen Krankenversicherung',
        cost: 10000000000,
        effects: {
          giniCoefficient: -0.03,
          popularity: 8,
          bureaucracyIndex: -10
        },
        partyReactions: {
          'progressive': 8,
          'conservative': -12,
          'liberal': -15,
          'right': -8,
          'socialdemocrat': 15,
          'green': 12,
          'left': 20
        },
        justification: 'Solidarische Finanzierung des Gesundheitswesens',
        consequences: ['Ende der Zwei-Klassen-Medizin', 'Widerstand der Privatversicherungen']
      },
      {
        id: 'HEA_001.0002',
        title: 'Digitalisierung vorantreiben',
        description: '8 Milliarden für digitale Gesundheitsakte und Telemedizin',
        cost: 8000000000,
        effects: {
          digitalizationIndex: 15,
          bureaucracyIndex: -15,
          futureViabilityIndex: 8
        },
        partyReactions: {
          'progressive': 12,
          'conservative': 5,
          'liberal': 15,
          'right': 3,
          'socialdemocrat': 8,
          'green': 8,
          'left': 5
        },
        justification: 'Effizienzsteigerung durch moderne Technologie',
        consequences: ['Verbesserte Patientenversorgung', 'Datenschutz-Herausforderungen']
      }
    ]
  },
  
  {
    id: 'HEA_002',
    title: 'Pflegenotstand bekämpfen',
    description: 'Welche Maßnahmen gegen den Pflegenotstand ergreifen?',
    category: PolicyArea.HEALTH,
    maxPerYear: 1,
    options: [
      {
        id: 'HEA_002.0001',
        title: 'Löhne und Arbeitsbedingungen verbessern',
        description: '15 Milliarden für bessere Bezahlung und mehr Personal',
        cost: 15000000000,
        effects: {
          popularity: 12,
          giniCoefficient: -0.02,
          medianIncome: 800
        },
        partyReactions: {
          'progressive': 10,
          'conservative': -3,
          'liberal': -2,
          'right': -5,
          'socialdemocrat': 18,
          'green': 12,
          'left': 20
        },
        justification: 'Attraktivität des Pflegeberufs steigern',
        consequences: ['Mehr Pflegekräfte', 'Höhere Sozialversicherungsbeiträge']
      }
    ]
  },
  
  // WOHNEN & BAUWESEN
  {
    id: 'HOU_001',
    title: 'Wohnungsbauprogramm auflegen',
    description: 'Wie soll der Mangel an bezahlbarem Wohnraum bekämpft werden?',
    category: PolicyArea.HOUSING,
    maxPerYear: 1,
    options: [
      {
        id: 'HOU_001.0001',
        title: 'Sozialer Wohnungsbau massiv ausbauen',
        description: '25 Milliarden für 500.000 neue Sozialwohnungen',
        cost: 25000000000,
        effects: {
          popularity: 15,
          giniCoefficient: -0.04,
          economicGrowth: 1.2,
          unemploymentRate: -0.8
        },
        partyReactions: {
          'progressive': 12,
          'conservative': -5,
          'liberal': -8,
          'right': -3,
          'socialdemocrat': 20,
          'green': 15,
          'left': 25
        },
        justification: 'Grundrecht auf Wohnen verwirklichen',
        consequences: ['Entspannung der Wohnungsmärkte', 'Hohe Staatsinvestitionen']
      },
      {
        id: 'HOU_001.0002',
        title: 'Mietpreisbremse verschärfen',
        description: 'Strengere Regulierung der Mietpreise in Ballungsräumen',
        cost: 500000000,
        effects: {
          popularity: 8,
          investmentAttractiveness: -8,
          giniCoefficient: -0.02
        },
        partyReactions: {
          'progressive': 5,
          'conservative': -8,
          'liberal': -15,
          'right': -5,
          'socialdemocrat': 12,
          'green': 10,
          'left': 18
        },
        justification: 'Schutz der Mieter vor Preisexplosion',
        consequences: ['Geringere Bautätigkeit', 'Schutz bestehender Mieter']
      }
    ]
  },
  
  // AUßENPOLITIK
  {
    id: 'FOR_001',
    title: 'EU-Integration vertiefen',
    description: 'Wie soll sich Deutschland zur weiteren europäischen Integration positionieren?',
    category: PolicyArea.FOREIGN_POLICY,
    maxPerYear: 1,
    options: [
      {
        id: 'FOR_001.0001',
        title: 'Vereinigte Staaten von Europa anstreben',
        description: 'Initiative für föderale EU mit gemeinsamer Außen- und Verteidigungspolitik',
        cost: 5000000000,
        effects: {
          investmentAttractiveness: 8,
          security: 10,
          popularity: -5
        },
        partyReactions: {
          'progressive': 12,
          'conservative': -8,
          'liberal': 8,
          'right': -25,
          'socialdemocrat': 10,
          'green': 15,
          'left': -5
        },
        justification: 'Stärkung Europas in globaler Konkurrenz',
        consequences: ['Weniger nationale Souveränität', 'Stärkere EU-Institutionen']
      }
    ]
  },
  
  {
    id: 'FOR_002',
    title: 'China-Politik neu ausrichten',
    description: 'Wie soll Deutschland mit dem Systemrivalen China umgehen?',
    category: PolicyArea.FOREIGN_POLICY,
    maxPerYear: 1,
    options: [
      {
        id: 'FOR_002.0001',
        title: 'Strategische Autonomie stärken',
        description: 'Abhängigkeiten reduzieren, kritische Technologien schützen',
        cost: 12000000000,
        effects: {
          security: 12,
          investmentAttractiveness: -5,
          economicGrowth: -0.8,
          futureViabilityIndex: 8
        },
        partyReactions: {
          'progressive': 8,
          'conservative': 12,
          'liberal': -5,
          'right': 15,
          'socialdemocrat': 5,
          'green': 12,
          'left': -8
        },
        justification: 'Nationale Sicherheit und Werte schützen',
        consequences: ['Höhere Kosten', 'Weniger wirtschaftliche Verflechtung']
      }
    ]
  },
  
  // MIGRATION
  {
    id: 'MIG_001',
    title: 'Migrationspolitik reformieren',
    description: 'Wie soll Deutschland mit Zuwanderung und Integration umgehen?',
    category: PolicyArea.MIGRATION,
    maxPerYear: 1,
    options: [
      {
        id: 'MIG_001.0001',
        title: 'Einwanderungsgesetz nach kanadischem Vorbild',
        description: 'Punktesystem für qualifizierte Zuwanderung',
        cost: 3000000000,
        effects: {
          economicGrowth: 0.8,
          investmentAttractiveness: 5,
          popularity: -3,
          migration: -50000
        },
        partyReactions: {
          'progressive': 10,
          'conservative': 8,
          'liberal': 15,
          'right': -12,
          'socialdemocrat': 5,
          'green': 8,
          'left': -3
        },
        justification: 'Fachkräftemangel bekämpfen, Integration fördern',
        consequences: ['Mehr qualifizierte Zuwanderung', 'Kontroverse über Kriterien']
      },
      {
        id: 'MIG_001.0002',
        title: 'Asylverfahren beschleunigen',
        description: '5 Milliarden für schnellere und fairere Asylverfahren',
        cost: 5000000000,
        effects: {
          bureaucracyIndex: -8,
          security: 5,
          popularity: 3
        },
        partyReactions: {
          'progressive': 8,
          'conservative': 5,
          'liberal': 8,
          'right': -5,
          'socialdemocrat': 10,
          'green': 12,
          'left': 8
        },
        justification: 'Rechtssicherheit und Menschenwürde gewährleisten',
        consequences: ['Schnellere Entscheidungen', 'Weniger Unsicherheit']
      }
    ]
  },
  
  // LANDWIRTSCHAFT
  {
    id: 'AGR_001',
    title: 'Landwirtschaft ökologisch umbauen',
    description: 'Wie soll der Wandel zu nachhaltiger Landwirtschaft gefördert werden?',
    category: PolicyArea.AGRICULTURE,
    maxPerYear: 1,
    options: [
      {
        id: 'AGR_001.0001',
        title: 'Bio-Offensive starten',
        description: '10 Milliarden für Umstellung auf ökologischen Landbau',
        cost: 10000000000,
        effects: {
          co2ReductionPath: 8,
          renewableEnergyShare: 3,
          popularity: 5,
          economicGrowth: 0.3
        },
        partyReactions: {
          'progressive': 8,
          'conservative': -5,
          'liberal': 2,
          'right': -8,
          'socialdemocrat': 5,
          'green': 20,
          'left': 12
        },
        justification: 'Umweltschutz und Klimaziele erreichen',
        consequences: ['Höhere Lebensmittelpreise', 'Besserer Umweltschutz']
      }
    ]
  },
  
  // INFRASTRUKTUR
  {
    id: 'INF_001',
    title: 'Breitbandausbau beschleunigen',
    description: 'Wie soll Deutschland beim schnellen Internet aufholen?',
    category: PolicyArea.INFRASTRUCTURE,
    maxPerYear: 1,
    options: [
      {
        id: 'INF_001.0001',
        title: 'Glasfaser für alle bis 2027',
        description: '30 Milliarden für flächendeckende Glasfaserversorgung',
        cost: 30000000000,
        effects: {
          digitalizationIndex: 25,
          investmentAttractiveness: 12,
          economicGrowth: 0.8,
          futureViabilityIndex: 15
        },
        partyReactions: {
          'progressive': 15,
          'conservative': 5,
          'liberal': 18,
          'right': 3,
          'socialdemocrat': 10,
          'green': 12,
          'left': 8
        },
        justification: 'Digitaler Standortvorteil für die Zukunft',
        consequences: ['Massive Bauarbeiten', 'Technologischer Vorsprung']
      }
    ]
  },
  
  {
    id: 'INF_002',
    title: 'Schienenverkehr modernisieren',
    description: 'Wie soll die Deutsche Bahn für die Zukunft aufgestellt werden?',
    category: PolicyArea.INFRASTRUCTURE,
    maxPerYear: 1,
    options: [
      {
        id: 'INF_002.0001',
        title: 'Bahn-Infrastruktur sanieren',
        description: '50 Milliarden für Gleise, Brücken und Bahnhöfe',
        cost: 50000000000,
        effects: {
          co2ReductionPath: 12,
          economicGrowth: 1.0,
          investmentAttractiveness: 8,
          unemploymentRate: -0.5
        },
        partyReactions: {
          'progressive': 12,
          'conservative': 3,
          'liberal': 8,
          'right': -2,
          'socialdemocrat': 15,
          'green': 20,
          'left': 18
        },
        justification: 'Klimafreundliche Mobilität stärken',
        consequences: ['Bessere Bahnverbindungen', 'Massive Investitionen']
      }
    ]
  },
  
  // WEITERE WIRTSCHAFTSENTSCHEIDUNGEN
  {
    id: 'ECO_002',
    title: 'Steuersystem reformieren',
    description: 'Wie soll das deutsche Steuersystem modernisiert werden?',
    category: PolicyArea.ECONOMY,
    maxPerYear: 1,
    options: [
      {
        id: 'ECO_002.0001',
        title: 'Vermögensteuer wieder einführen',
        description: '2% Steuer auf Vermögen über 2 Millionen Euro',
        cost: -15000000000,
        effects: {
          giniCoefficient: -0.05,
          taxRevenue: 15000000000,
          investmentAttractiveness: -8,
          popularity: 8
        },
        partyReactions: {
          'progressive': 5,
          'conservative': -15,
          'liberal': -20,
          'right': -12,
          'socialdemocrat': 18,
          'green': 15,
          'left': 25
        },
        justification: 'Umverteilung und Finanzierung öffentlicher Aufgaben',
        consequences: ['Mehr Steuereinnahmen', 'Kapitalflucht möglich']
      }
    ]
  },
  
  // WEITERE BILDUNGSENTSCHEIDUNGEN
  {
    id: 'EDU_002',
    title: 'Hochschulfinanzierung reformieren',
    description: 'Wie sollen deutsche Universitäten finanziert werden?',
    category: PolicyArea.EDUCATION,
    maxPerYear: 1,
    options: [
      {
        id: 'EDU_002.0001',
        title: 'Studiengebühren für Nicht-EU-Ausländer',
        description: '10.000 Euro pro Jahr für Studierende aus Drittstaaten',
        cost: -2000000000,
        effects: {
          taxRevenue: 2000000000,
          investmentAttractiveness: -5,
          popularity: -3
        },
        partyReactions: {
          'progressive': -3,
          'conservative': 10,
          'liberal': 12,
          'right': 15,
          'socialdemocrat': -10,
          'green': -8,
          'left': -20
        },
        justification: 'Hochschulen finanzieren, Anreize setzen',
        consequences: ['Weniger internationale Studierende', 'Mehr Hochschul-Budget']
      }
    ]
  },
  
  // WEITERE UMWELTENTSCHEIDUNGEN
  {
    id: 'ENV_002',
    title: 'Kernenergie-Ausstieg überdenken',
    description: 'Soll der Atomausstieg angesichts der Klimakrise überdacht werden?',
    category: PolicyArea.ENVIRONMENT,
    maxPerYear: 1,
    options: [
      {
        id: 'ENV_002.0001',
        title: 'Laufzeitverlängerung für bestehende AKWs',
        description: '5 Jahre längere Nutzung der verbliebenen Kernkraftwerke',
        cost: 3000000000,
        effects: {
          co2ReductionPath: 15,
          energySecurity: 20,
          popularity: -8,
          renewableEnergyShare: -5
        },
        partyReactions: {
          'progressive': -8,
          'conservative': 15,
          'liberal': 8,
          'right': 12,
          'socialdemocrat': -12,
          'green': -25,
          'left': -18
        },
        justification: 'CO2-freie Energie für Übergangszeit',
        consequences: ['Kontroverse Debatte', 'Atomare Risiken']
      }
    ]
  },
  
  // WEITERE SOZIALENTSCHEIDUNGEN  
  {
    id: 'SOC_002',
    title: 'Rente mit 67 reformieren',
    description: 'Wie soll die Altersrente angesichts des demografischen Wandels gestaltet werden?',
    category: PolicyArea.SOCIAL,
    maxPerYear: 1,
    options: [
      {
        id: 'SOC_002.0001',
        title: 'Flexible Rente einführen',
        description: 'Renteneintritt zwischen 63 und 70 mit entsprechenden Abschlägen/Zuschlägen',
        cost: 5000000000,
        effects: {
          popularity: 12,
          economicGrowth: 0.3,
          ageQuotient: -1.2
        },
        partyReactions: {
          'progressive': 8,
          'conservative': 5,
          'liberal': 12,
          'right': 8,
          'socialdemocrat': 15,
          'green': 10,
          'left': 5
        },
        justification: 'Individuelle Lebensplanung ermöglichen',
        consequences: ['Mehr Wahlfreiheit', 'Komplexeres System']
      }
    ]
  },
  
  // WEITERE VERKEHRSENTSCHEIDUNGEN
  {
    id: 'TRA_002',
    title: 'Luftfahrt klimaneutral machen',
    description: 'Wie soll der Flugverkehr umweltfreundlicher werden?',
    category: PolicyArea.TRANSPORT,
    maxPerYear: 1,
    options: [
      {
        id: 'TRA_002.0001',
        title: 'Kerosin-Steuer und SAF-Förderung',
        description: 'Besteuerung von Flugbenzin und Förderung nachhaltiger Kraftstoffe',
        cost: -5000000000,
        effects: {
          co2ReductionPath: 10,
          taxRevenue: 5000000000,
          economicGrowth: -0.3,
          inflationRate: 0.2
        },
        partyReactions: {
          'progressive': 8,
          'conservative': -8,
          'liberal': -5,
          'right': -10,
          'socialdemocrat': 3,
          'green': 20,
          'left': 12
        },
        justification: 'Verursacherprinzip und Klimaschutz',
        consequences: ['Teurere Flüge', 'Innovation bei Flugkraftstoffen']
      }
    ]
  },
  
  // WEITERE DIGITALISIERUNGSENTSCHEIDUNGEN
  {
    id: 'DIG_001',
    title: 'KI-Regulierung entwickeln',
    description: 'Wie soll Deutschland mit Künstlicher Intelligenz umgehen?',
    category: PolicyArea.DIGITALIZATION,
    maxPerYear: 1,
    options: [
      {
        id: 'DIG_001.0001',
        title: 'KI-Innovationszentren schaffen',
        description: '8 Milliarden für KI-Forschung und ethische Standards',
        cost: 8000000000,
        effects: {
          digitalizationIndex: 20,
          futureViabilityIndex: 15,
          investmentAttractiveness: 10,
          economicGrowth: 0.5
        },
        partyReactions: {
          'progressive': 15,
          'conservative': 5,
          'liberal': 18,
          'right': 3,
          'socialdemocrat': 8,
          'green': 10,
          'left': 3
        },
        justification: 'Technologieführerschaft und verantwortliche KI',
        consequences: ['Technologischer Vorsprung', 'Ethische Herausforderungen']
      }
    ]
  },
  
  // WEITERE ENTSCHEIDUNGEN UM 40 ZU ERREICHEN
  {
    id: 'ENV_003',
    title: 'Wasserstoff-Strategie umsetzen',
    description: 'Wie soll Deutschland zur Wasserstoff-Nation werden?',
    category: PolicyArea.ENVIRONMENT,
    maxPerYear: 1,
    options: [
      {
        id: 'ENV_003.0001',
        title: 'Nationale Wasserstoff-Allianz gründen',
        description: '20 Milliarden für grünen Wasserstoff und Industrie-Transformation',
        cost: 20000000000,
        effects: {
          co2ReductionPath: 18,
          futureViabilityIndex: 20,
          investmentAttractiveness: 15,
          economicGrowth: 1.2
        },
        partyReactions: {
          'progressive': 15,
          'conservative': 8,
          'liberal': 12,
          'right': 3,
          'socialdemocrat': 12,
          'green': 20,
          'left': 10
        },
        justification: 'Zukunftstechnologie für klimaneutrale Industrie',
        consequences: ['Technologieführerschaft', 'Hohe Anfangsinvestitionen']
      }
    ]
  },
  
  {
    id: 'ECO_003',
    title: 'Mindestlohn erhöhen',
    description: 'Soll der Mindestlohn deutlich angehoben werden?',
    category: PolicyArea.ECONOMY,
    maxPerYear: 1,
    options: [
      {
        id: 'ECO_003.0001',
        title: 'Mindestlohn auf 15 Euro erhöhen',
        description: 'Schrittweise Erhöhung auf 15 Euro bis 2027',
        cost: 3000000000,
        effects: {
          giniCoefficient: -0.04,
          popularity: 12,
          medianIncome: 1200,
          unemploymentRate: 0.3
        },
        partyReactions: {
          'progressive': 8,
          'conservative': -12,
          'liberal': -15,
          'right': -8,
          'socialdemocrat': 20,
          'green': 15,
          'left': 25
        },
        justification: 'Existenzsichernde Löhne für alle',
        consequences: ['Höhere Arbeitskosten', 'Weniger Armut trotz Arbeit']
      }
    ]
  },
  
  {
    id: 'TRA_003',
    title: 'Straßeninfrastruktur sanieren',
    description: 'Wie soll der Sanierungsstau bei Straßen und Brücken angegangen werden?',
    category: PolicyArea.TRANSPORT,
    maxPerYear: 1,
    options: [
      {
        id: 'TRA_003.0001',
        title: 'Straßen-Sanierungsprogramm',
        description: '40 Milliarden für Straßen, Brücken und Tunnel',
        cost: 40000000000,
        effects: {
          economicGrowth: 0.8,
          unemploymentRate: -0.6,
          investmentAttractiveness: 8,
          security: 5
        },
        partyReactions: {
          'progressive': 8,
          'conservative': 12,
          'liberal': 10,
          'right': 10,
          'socialdemocrat': 12,
          'green': -5,
          'left': 8
        },
        justification: 'Erhalt der Verkehrsinfrastruktur',
        consequences: ['Bessere Straßen', 'Hohe Staatsinvestitionen']
      }
    ]
  },
  
  {
    id: 'DIG_002',
    title: 'Digitale Verwaltung ausbauen',
    description: 'Wie kann die öffentliche Verwaltung digitalisiert werden?',
    category: PolicyArea.DIGITALIZATION,
    maxPerYear: 1,
    options: [
      {
        id: 'DIG_002.0001',
        title: 'Once-Only-Prinzip umsetzen',
        description: '12 Milliarden für durchgängig digitale Verwaltung',
        cost: 12000000000,
        effects: {
          digitalizationIndex: 25,
          bureaucracyIndex: -30,
          popularity: 10,
          economicGrowth: 0.5
        },
        partyReactions: {
          'progressive': 18,
          'conservative': 8,
          'liberal': 20,
          'right': 5,
          'socialdemocrat': 12,
          'green': 12,
          'left': 8
        },
        justification: 'Bürokratieabbau und Effizienzsteigerung',
        consequences: ['Weniger Papierkram', 'Datenschutz-Herausforderungen']
      }
    ]
  },
  
  {
    id: 'SOC_003',
    title: 'Kindergeld reformieren',
    description: 'Wie soll die Familienförderung modernisiert werden?',
    category: PolicyArea.SOCIAL,
    maxPerYear: 1,
    options: [
      {
        id: 'SOC_003.0001',
        title: 'Kindergrundsicherung einführen',
        description: 'Einheitliche Leistung für alle Kinder, einkommensabhängig',
        cost: 8000000000,
        effects: {
          giniCoefficient: -0.03,
          popularity: 15,
          bureaucracyIndex: -10
        },
        partyReactions: {
          'progressive': 12,
          'conservative': -8,
          'liberal': -5,
          'right': -8,
          'socialdemocrat': 18,
          'green': 20,
          'left': 25
        },
        justification: 'Kinderarmut wirksam bekämpfen',
        consequences: ['Weniger Kinderarmut', 'Komplexe Umstellung']
      }
    ]
  },
  
  {
    id: 'HEA_003',
    title: 'Prävention stärken',
    description: 'Wie soll Gesundheitsvorsorge verbessert werden?',
    category: PolicyArea.HEALTH,
    maxPerYear: 1,
    options: [
      {
        id: 'HEA_003.0001',
        title: 'Nationale Präventionsstrategie',
        description: '6 Milliarden für Vorsorge, Sport und gesunde Ernährung',
        cost: 6000000000,
        effects: {
          popularity: 8,
          futureViabilityIndex: 10,
          economicGrowth: 0.2
        },
        partyReactions: {
          'progressive': 12,
          'conservative': 5,
          'liberal': 8,
          'right': 5,
          'socialdemocrat': 10,
          'green': 15,
          'left': 8
        },
        justification: 'Vorbeugen ist besser als heilen',
        consequences: ['Gesündere Bevölkerung', 'Langfristige Kostenersparnis']
      }
    ]
  },
  
  {
    id: 'AGR_002',
    title: 'Tierschutz in der Landwirtschaft',
    description: 'Wie sollen Tierschutzstandards verbessert werden?',
    category: PolicyArea.AGRICULTURE,
    maxPerYear: 1,
    options: [
      {
        id: 'AGR_002.0001',
        title: 'Tierschutzlabel verpflichtend',
        description: '4 Milliarden für bessere Tierhaltung und Labels',
        cost: 4000000000,
        effects: {
          popularity: 12,
          economicGrowth: -0.1,
          co2ReductionPath: 3
        },
        partyReactions: {
          'progressive': 10,
          'conservative': -5,
          'liberal': 3,
          'right': -8,
          'socialdemocrat': 8,
          'green': 25,
          'left': 15
        },
        justification: 'Tierwohl und Verbraucherschutz',
        consequences: ['Teurere Fleischpreise', 'Bessere Tierhaltung']
      }
    ]
  },
  
  {
    id: 'EDU_003',
    title: 'Berufsausbildung stärken',
    description: 'Wie kann die duale Ausbildung attraktiver werden?',
    category: PolicyArea.EDUCATION,
    maxPerYear: 1,
    options: [
      {
        id: 'EDU_003.0001',
        title: 'Ausbildungsgarantie und höhere Vergütung',
        description: '5 Milliarden für bessere Ausbildungsbedingungen',
        cost: 5000000000,
        effects: {
          unemploymentRate: -0.5,
          futureViabilityIndex: 8,
          economicGrowth: 0.4
        },
        partyReactions: {
          'progressive': 12,
          'conservative': 10,
          'liberal': 12,
          'right': 8,
          'socialdemocrat': 15,
          'green': 10,
          'left': 12
        },
        justification: 'Fachkräfte von morgen ausbilden',
        consequences: ['Weniger Fachkräftemangel', 'Stärkung des Mittelstands']
      }
    ]
  },
  
  {
    id: 'FOR_003',
    title: 'Entwicklungshilfe ausbauen',
    description: 'Soll Deutschland mehr für globale Entwicklung tun?',
    category: PolicyArea.FOREIGN_POLICY,
    maxPerYear: 1,
    options: [
      {
        id: 'FOR_003.0001',
        title: '0,7% des BIP für Entwicklungshilfe',
        description: 'UN-Ziel erreichen mit 10 Milliarden zusätzlich',
        cost: 10000000000,
        effects: {
          popularity: -2,
          migration: -20000,
          security: 5
        },
        partyReactions: {
          'progressive': 8,
          'conservative': -8,
          'liberal': 3,
          'right': -15,
          'socialdemocrat': 12,
          'green': 20,
          'left': 18
        },
        justification: 'Fluchtursachen bekämpfen, internationale Verantwortung',
        consequences: ['Weniger Migration', 'Kritik wegen hoher Kosten']
      }
    ]
  },
  
  {
    id: 'INF_003',
    title: 'Energienetz ausbauen',
    description: 'Wie sollen die Stromnetze für erneuerbare Energien ausgebaut werden?',
    category: PolicyArea.INFRASTRUCTURE,
    maxPerYear: 1,
    options: [
      {
        id: 'INF_003.0001',
        title: 'Stromnetz-Offensive',
        description: '35 Milliarden für Netzausbau und Smart Grids',
        cost: 35000000000,
        effects: {
          renewableEnergyShare: 15,
          energySecurity: 20,
          co2ReductionPath: 12,
          economicGrowth: 0.6
        },
        partyReactions: {
          'progressive': 15,
          'conservative': 5,
          'liberal': 10,
          'right': 3,
          'socialdemocrat': 12,
          'green': 25,
          'left': 10
        },
        justification: 'Voraussetzung für Energiewende',
        consequences: ['Stabilere Stromversorgung', 'Massive Bauarbeiten']
      }
    ]
  }
];