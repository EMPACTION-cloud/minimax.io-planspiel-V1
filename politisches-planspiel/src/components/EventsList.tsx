import React, { useState } from 'react';
import { GameEvent } from '../types/gameTypes';
import { Calendar, TrendingUp, TrendingDown, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { getCriticalEvents, groupEventsByStakeholder } from '../utils/eventCalculations';

interface EventsListProps {
  events: GameEvent[];
  title: string;
}

export const EventsList: React.FC<EventsListProps> = ({ events, title }) => {
  const [filter, setFilter] = useState<'all' | 'critical' | 'positive' | 'negative'>('all');
  const [groupBy, setGroupBy] = useState<'chronological' | 'stakeholder'>('chronological');
  
  const getEventIcon = (type: GameEvent['type']) => {
    switch (type) {
      case 'positive':
        return <TrendingUp size={16} className="text-green-500" />;
      case 'negative':
        return <TrendingDown size={16} className="text-red-500" />;
      default:
        return <AlertCircle size={16} className="text-blue-500" />;
    }
  };

  const getEventColor = (type: GameEvent['type']): string => {
    switch (type) {
      case 'positive':
        return 'border-l-green-500 bg-green-50';
      case 'negative':
        return 'border-l-red-500 bg-red-50';
      default:
        return 'border-l-blue-500 bg-blue-50';
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };
  
  const getFilteredEvents = (): GameEvent[] => {
    let filteredEvents = events;
    
    switch (filter) {
      case 'critical':
        filteredEvents = getCriticalEvents(events);
        break;
      case 'positive':
        filteredEvents = events.filter(e => e.type === 'positive');
        break;
      case 'negative':
        filteredEvents = events.filter(e => e.type === 'negative');
        break;
      default:
        filteredEvents = events;
    }
    
    return filteredEvents.sort((a, b) => b.date.getTime() - a.date.getTime());
  };
  
  const renderEventsByStakeholder = () => {
    const groupedEvents = groupEventsByStakeholder(getFilteredEvents());
    
    return (
      <div className="space-y-4">
        {Object.entries(groupedEvents).map(([stakeholder, stakeholderEvents]) => (
          <div key={stakeholder} className="border rounded-lg p-3">
            <h5 className="font-semibold text-sm text-gray-700 mb-2 flex items-center space-x-2">
              <span>{stakeholder}</span>
              <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs">
                {stakeholderEvents.length}
              </span>
            </h5>
            <div className="space-y-2">
              {stakeholderEvents.slice(0, 3).map((event) => (
                <div key={event.id} className="text-sm">
                  <div className="flex items-center space-x-2">
                    {getEventIcon(event.type)}
                    <span className="font-medium">{event.title}</span>
                  </div>
                  <div className="text-xs text-gray-500 ml-5">
                    {formatDate(event.date)}
                  </div>
                </div>
              ))}
              {stakeholderEvents.length > 3 && (
                <div className="text-xs text-gray-500 ml-5">
                  +{stakeholderEvents.length - 3} weitere Ereignisse
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  const renderChronologicalEvents = () => {
    const filteredEvents = getFilteredEvents();
    
    return (
      <div className="space-y-3">
        {filteredEvents.map((event) => {
          const isCritical = getCriticalEvents([event]).length > 0;
          
          return (
            <div
              key={event.id}
              className={`border-l-4 p-3 rounded-r relative ${
                getEventColor(event.type)
              } ${isCritical ? 'ring-2 ring-orange-300' : ''}`}
            >
              {isCritical && (
                <div className="absolute top-2 right-2">
                  <AlertTriangle size={14} className="text-orange-500" />
                </div>
              )}
              
              <div className="flex items-start space-x-3">
                {getEventIcon(event.type)}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm flex items-center space-x-2">
                    <span>{event.title}</span>
                    {isCritical && (
                      <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">
                        Kritisch
                      </span>
                    )}
                  </h4>
                  
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="flex items-center space-x-3 mt-2">
                    <span className="text-xs text-gray-500">
                      {formatDate(event.date)}
                    </span>
                    {event.stakeholder && (
                      <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                        {event.stakeholder}
                      </span>
                    )}
                  </div>
                  
                  {/* Auswirkungen anzeigen */}
                  {Object.keys(event.effects).length > 0 && (
                    <details className="mt-2">
                      <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
                        Auswirkungen anzeigen
                      </summary>
                      <div className="mt-1 text-xs">
                        <div className="grid grid-cols-2 gap-1">
                          {Object.entries(event.effects)
                            .filter(([_, value]) => value !== 0)
                            .slice(0, 4) // Zeige nur die ersten 4 Effekte
                            .map(([key, value]) => (
                              <div key={key} className={`flex justify-between ${
                                value > 0 ? 'text-green-700' : 'text-red-700'
                              }`}>
                                <span>{key}:</span>
                                <span>{value > 0 ? '+' : ''}{value}</span>
                              </div>
                            ))
                          }
                        </div>
                      </div>
                    </details>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        
        {events.length > 0 && (
          <div className="flex items-center space-x-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="text-sm border border-gray-300 rounded px-2 py-1"
            >
              <option value="all">Alle ({events.length})</option>
              <option value="critical">Kritisch ({getCriticalEvents(events).length})</option>
              <option value="positive">Positiv ({events.filter(e => e.type === 'positive').length})</option>
              <option value="negative">Negativ ({events.filter(e => e.type === 'negative').length})</option>
            </select>
            
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as any)}
              className="text-sm border border-gray-300 rounded px-2 py-1"
            >
              <option value="chronological">Chronologisch</option>
              <option value="stakeholder">Nach Akteur</option>
            </select>
          </div>
        )}
      </div>
      
      {events.length === 0 ? (
        <div className="text-gray-500 text-center py-8">
          <Calendar size={48} className="mx-auto mb-2 opacity-50" />
          <p>Noch keine Ereignisse</p>
          <p className="text-sm mt-1">Ereignisse werden basierend auf Ihren Entscheidungen ausgelöst</p>
        </div>
      ) : (
        <div>
          {groupBy === 'chronological' ? renderChronologicalEvents() : renderEventsByStakeholder()}
        </div>
      )}
      
      {events.length > 0 && (
        <div className="mt-4 text-xs text-gray-500 border-t pt-2">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-1 bg-green-500 rounded"></div>
              <span>Positive Ereignisse</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-1 bg-red-500 rounded"></div>
              <span>Negative Ereignisse</span>
            </div>
            <div className="flex items-center space-x-1">
              <AlertTriangle size={12} className="text-orange-500" />
              <span>Kritische Ereignisse</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};