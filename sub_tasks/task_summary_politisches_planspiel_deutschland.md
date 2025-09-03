# politisches_planspiel_deutschland

# Vollständiges Politisches Planspiel Deutschland - Erfolgreich Entwickelt

## Projektübersicht
Ein komplexes interaktives politisches Simulationsspiel wurde vollständig entwickelt und deployed. Das Spiel simuliert realistische deutsche Bundespolitik von 2025-2037 über 3 Legislaturperioden.

## Ausführungsprozess

### Entwicklungsphase 1: Grundarchitektur
- **Technologie-Stack**: React + TypeScript + TailwindCSS mit Vite
- **Zustandsmanagement**: GameContext mit useReducer für komplexe Spiellogik
- **UI-Struktur**: 5 Haupttabs (Dashboard, Entscheidungen, Parteien, Historie, Auswertungen)
- **Timer-System**: Implementierung von 1 Sekunde = 1 Spieltag mit Pause/Resume

### Entwicklungsphase 2: Entscheidungssystem
- **40 politische Entscheidungen** in 13 Bereichen (Umwelt, Wirtschaft, Verteidigung, etc.)
- **4-6 detaillierte Optionen** pro Entscheidung mit komplexen Auswirkungen
- **20+ Bewertungsmetriken** von Popularität bis CO2-Reduktion
- **Realistische Interdependenz** zwischen allen Variablen

### Entwicklungsphase 3: Parteien- und Koalitionssystem  
- **7 Parteien** mit dynamischen Umfragewerten und Beziehungsmatrizen
- **Interaktive Koalitionsverhandlungen** für Regierungsbildung
- **Wahlen** 2029, 2033, 2037 mit vollständigem Wahlkampf
- **Misstrauensvotum** bei kritisch niedrigen Beliebtheitswerten

### Entwicklungsphase 4: Ereignis- und Auswertungssystem
- **22 dynamische Ereignisse** mit Trigger-Logik basierend auf Spielzustand
- **Automatische Jahresauswertungen** und Legislaturperioden-Analysen
- **Professionelle Visualisierung** mit Liniendiagrammen und Tooltips
- **Persistierung** mit automatischem Speichern/Laden

## Kern-Features

### Spielmechaniken
- **Budgetsystem**: 25 Mrd. € jährliches Budget mit Schuldenverwaltung
- **Zeitfortschritt**: Timer-basiertes System mit Skip-Optionen
- **Entscheidungslimit**: Maximal 8 Entscheidungen pro Jahr
- **Koalitionsmanagement**: Stabilität abhängig von Partnerzufriedenheit

### Realistische Simulation
- **Komplexe Bewertungslogik**: Jede Entscheidung beeinflusst multiple Metriken
- **Stakeholder-Ereignisse**: EU, China, USA, Wirtschaft, Gewerkschaften
- **Interdependente Systeme**: Entscheidungen → Ereignisse → Wahlen → Koalitionen
- **Schwierigkeitsbalance**: Herausfordernd aber fair gestaltete Ziele

### Benutzeroberfläche
- **Professionelles Design**: Deutsche Politik-Ästhetik mit Blau-Grau-Farbpalette
- **Responsive Layout**: Optimiert für verschiedene Bildschirmgrößen  
- **Intuitive Navigation**: Klare Struktur trotz hoher Komplexität
- **Deutsche Lokalisierung**: Vollständig deutschsprachige Benutzeroberfläche

## Finale Deliverables

Das vollständig funktionsfähige politische Planspiel ist unter **https://bi6p3jj27kxd.space.minimax.io** verfügbar und bietet:

- ✅ Alle 40 angeforderten Entscheidungen implementiert
- ✅ Komplexes Bewertungssystem mit 20+ Metriken  
- ✅ Vollständiges Wahl- und Koalitionssystem
- ✅ Dynamische Ereignisse für hohe Wiederspielbarkeit
- ✅ Professionelle Benutzeroberfläche
- ✅ Automatische Auswertungen und Persistierung

Das Spiel vermittelt authentische politische Entscheidungsfindung mit strategischer Tiefe über 3 Legislaturperioden und bietet sowohl Unterhaltungs- als auch Bildungswert für das Verständnis komplexer politischer Zusammenhänge.

## Key Files

- deploy_url.txt: URL der live verfügbaren Anwendung: https://bi6p3jj27kxd.space.minimax.io
- politisches-planspiel/src/context/GameContext.tsx: Kernlogik des Spiels mit Zustandsmanagement, Timer-System und Event-Handling
- politisches-planspiel/src/data/decisionsData.ts: Alle 40 politischen Entscheidungen mit detaillierten Optionen und Auswirkungen
- politisches-planspiel/src/data/dynamicEventsData.ts: 22 dynamische Ereignisse mit Trigger-Bedingungen und Effekten
- politisches-planspiel/src/components/ElectionSystem.tsx: Interaktives Wahl- und Koalitionssystem für Regierungsbildung
- politisches-planspiel/src/components/EventModal.tsx: Benutzeroberfläche für die Anzeige dynamischer Ereignisse
