import React from 'react';
import { useGame } from '../context/GameContext';
import { Play, Pause, SkipForward, FastForward } from 'lucide-react';
import { formatNumber } from '../utils/gameCalculations';

export const Header: React.FC = () => {
  const { state, dispatch } = useGame();
  
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };
  
  const formatTime = (date: Date): string => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / 365) * 24 + Math.floor((diff % 365) / 30) * 2 + (diff % 30);
    const minutes = Math.floor((hours % 1) * 60);
    const seconds = Math.floor(((hours % 1) * 60 % 1) * 60);
    
    return `${Math.floor(hours)}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  const getCurrentLegislaturePeriod = (): string => {
    const year = state.currentDate.getFullYear();
    if (year >= 2025 && year < 2029) return '2025-2029';
    if (year >= 2029 && year < 2033) return '2029-2033';
    if (year >= 2033 && year <= 2037) return '2033-2037';
    return '2025-2029';
  };
  
  const handlePlayPause = () => {
    if (state.isPlaying) {
      dispatch({ type: 'PAUSE_GAME' });
    } else {
      dispatch({ type: 'RESUME_GAME' });
    }
  };
  
  const handleNextYear = () => {
    dispatch({ type: 'NEXT_YEAR' });
  };
  
  const handleNextLegislativePeriod = () => {
    dispatch({ type: 'NEXT_LEGISLATIVE_PERIOD' });
  };
  
  const getCoalitionDisplay = (): string => {
    const coalitionParties = state.parties.filter(p => state.coalition.includes(p.id));
    return coalitionParties.map(p => p.name).join(' + ');
  };
  
  const getPopularityColor = (popularity: number): string => {
    if (popularity >= 60) return 'text-green-600';
    if (popularity >= 40) return 'text-blue-600';
    if (popularity >= 25) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  const getDebtColor = (debt: number): string => {
    if (debt === 0) return 'text-green-600';
    if (debt < 50000000000) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <header className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo und Titel */}
          <div className="flex items-center space-x-4">
            <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl">
              P
            </div>
            <div>
              <h1 className="text-2xl font-bold">Politisches Planspiel Deutschland</h1>
              <p className="text-blue-200 text-sm">
                Bundeskanzler der {state.parties.find(p => p.id === state.playerParty)?.name}
              </p>
            </div>
          </div>
          
          {/* Datum und Timer */}
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{formatDate(state.currentDate)}</div>
            <div className="text-blue-200 text-sm">
              Legislaturperiode: {getCurrentLegislaturePeriod()}
            </div>
            <div className="text-blue-200 text-xs mt-1">
              Timer: {formatTime(state.currentDate)}
            </div>
          </div>
          
          {/* Timer-Kontrollen */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePlayPause}
              className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              {state.isPlaying ? <Pause size={20} /> : <Play size={20} />}
              <span>{state.isPlaying ? 'Pause' : 'Start'}</span>
            </button>
            
            <button
              onClick={handleNextYear}
              className="bg-blue-700 hover:bg-blue-600 px-3 py-2 rounded-lg transition-colors"
              title="Nächstes Jahr"
            >
              <SkipForward size={20} />
            </button>
            
            <button
              onClick={handleNextLegislativePeriod}
              className="bg-blue-700 hover:bg-blue-600 px-3 py-2 rounded-lg transition-colors"
              title="Bis Legislaturende"
            >
              <FastForward size={20} />
            </button>
          </div>
        </div>
        
        {/* Status-Leiste */}
        <div className="mt-4 pt-4 border-t border-blue-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-blue-200">Koalition:</span>
              <div className="font-semibold">{getCoalitionDisplay()}</div>
            </div>
            
            <div>
              <span className="text-blue-200">Popularität:</span>
              <div className={`font-semibold ${getPopularityColor(state.evaluationMetrics.popularity)}`}>
                {formatNumber(state.evaluationMetrics.popularity, 'percentage')}
              </div>
            </div>
            
            <div>
              <span className="text-blue-200">Schulden:</span>
              <div className={`font-semibold ${getDebtColor(state.debt)}`}>
                {formatNumber(state.debt, 'currency')}
              </div>
            </div>
            
            <div>
              <span className="text-blue-200">Wirtschaftswachstum:</span>
              <div className={`font-semibold ${
                state.evaluationMetrics.economicGrowth > 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {formatNumber(state.evaluationMetrics.economicGrowth, 'percentage')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};