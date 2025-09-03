import React from 'react';
import { BarChart3, Vote, Users, History, FileText } from 'lucide-react';

type Tab = 'dashboard' | 'decisions' | 'parties' | 'history' | 'reports';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'dashboard' as Tab,
      name: 'Dashboard',
      icon: BarChart3,
      description: 'Übersicht aller Bewertungen und Metriken'
    },
    {
      id: 'decisions' as Tab,
      name: 'Entscheidungen',
      icon: Vote,
      description: 'Politische Entscheidungen treffen'
    },
    {
      id: 'parties' as Tab,
      name: 'Parteien',
      icon: Users,
      description: 'Umfragewerte und Koalitionen'
    },
    {
      id: 'history' as Tab,
      name: 'Historie',
      icon: History,
      description: 'Bereits getroffene Entscheidungen'
    },
    {
      id: 'reports' as Tab,
      name: 'Auswertungen',
      icon: FileText,
      description: 'Jahres- und Legislaturberichte'
    }
  ];

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex space-x-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors
                  ${
                    isActive
                      ? 'border-blue-600 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
                title={tab.description}
              >
                <Icon size={20} />
                <span className="hidden sm:inline">{tab.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};