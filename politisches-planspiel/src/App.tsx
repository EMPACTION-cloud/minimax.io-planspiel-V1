import React, { useState, useEffect } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Decisions } from './components/Decisions';
import { Parties } from './components/Parties';
import { History } from './components/History';
import { Reports } from './components/Reports';
import { ElectionSystem } from './components/ElectionSystem';
import { EventModal } from './components/EventModal';
import './App.css';

type Tab = 'dashboard' | 'decisions' | 'parties' | 'history' | 'reports';

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showElection, setShowElection] = useState(false);
  const { state, dispatch } = useGame();
  
  // Prüfe auf Wahlanlässe
  useEffect(() => {
    const currentYear = state.currentDate.getFullYear();
    const isRegularElectionYear = [2029, 2033, 2037].includes(currentYear);
    const isEarlyElection = (
      state.evaluationMetrics.coalitionLiberal < 10 || 
      state.evaluationMetrics.coalitionSocialDemocrats < 10 ||
      state.evaluationMetrics.popularity < 20
    );
    
    if ((isRegularElectionYear || isEarlyElection) && !state.isPlaying && !showElection) {
      setShowElection(true);
    }
  }, [state.currentDate, state.evaluationMetrics, state.isPlaying, showElection]);
  
  // Prüfe Koalitionsstabilität regelmäßig
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'CHECK_COALITION_STABILITY' });
    }, 5000);
    
    return () => clearInterval(interval);
  }, [dispatch]);

  // Event-Handling
  const handleEventModalClose = () => {
    if (state.currentEventToShow) {
      dispatch({ type: 'MARK_EVENT_READ', payload: state.currentEventToShow });
    }
  };

  const getCurrentEvent = () => {
    if (!state.currentEventToShow) return null;
    return state.events.find(event => event.id === state.currentEventToShow);
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'decisions':
        return <Decisions />;
      case 'parties':
        return <Parties />;
      case 'history':
        return <History />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container mx-auto px-4 py-6">
        {renderActiveTab()}
      </main>
      
      {/* Wahlsystem */}
      {showElection && (
        <ElectionSystem onClose={() => setShowElection(false)} />
      )}
      
      {/* Event Modal */}
      {getCurrentEvent() && (
        <EventModal 
          event={getCurrentEvent()!} 
          onClose={handleEventModalClose} 
        />
      )}
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;