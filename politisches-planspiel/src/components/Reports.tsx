import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { YearlyReport, LegislativeReport } from '../types/gameTypes';
import { FileText, Award, TrendingUp, TrendingDown, Calendar, BarChart } from 'lucide-react';
import { formatNumber } from '../utils/gameCalculations';

export const Reports: React.FC = () => {
  const { state } = useGame();
  const [activeTab, setActiveTab] = useState<'yearly' | 'legislative'>('yearly');
  const [selectedReport, setSelectedReport] = useState<YearlyReport | LegislativeReport | null>(null);
  
  const getGradeColor = (grade: string): string => {
    switch (grade) {
      case 'Sehr gut':
        return 'text-green-600';
      case 'Gut':
        return 'text-blue-600';
      case 'Befriedigend':
        return 'text-yellow-600';
      case 'Ausreichend':
        return 'text-orange-600';
      default:
        return 'text-red-600';
    }
  };
  
  const getGradeIcon = (grade: string) => {
    switch (grade) {
      case 'Sehr gut':
      case 'Gut':
        return <Award className="text-green-500" size={20} />;
      case 'Befriedigend':
        return <BarChart className="text-yellow-500" size={20} />;
      default:
        return <TrendingDown className="text-red-500" size={20} />;
    }
  };
  
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Auswertungen und Berichte</h2>
        <p className="text-gray-600">
          Automatische Jahres- und Legislaturperioden-Auswertungen Ihrer Regierungsarbeit
        </p>
      </div>
      
      {/* Navigation */}
      <div className="bg-white rounded-lg p-4 shadow-sm border">
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab('yearly')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'yearly'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Calendar size={16} />
            <span>Jahresberichte ({state.yearlyReports.length})</span>
          </button>
          
          <button
            onClick={() => setActiveTab('legislative')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'legislative'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FileText size={16} />
            <span>Legislaturberichte ({state.legislativeReports.length})</span>
          </button>
        </div>
      </div>
      
      {/* Inhalt basierend auf aktivem Tab */}
      {activeTab === 'yearly' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Berichtsliste */}
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">Jahresberichte</h3>
            
            {state.yearlyReports.length === 0 ? (
              <div className="text-center py-8">
                <Calendar size={48} className="mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600">
                  Noch keine Jahresberichte verfügbar. Berichte werden automatisch am Ende jedes Jahres erstellt.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {state.yearlyReports
                  .sort((a, b) => b.year - a.year)
                  .map(report => (
                    <div
                      key={report.year}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedReport === report
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedReport(report)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            Jahresbericht {report.year}
                          </h4>
                          <div className="flex items-center space-x-2 mt-1">
                            {getGradeIcon(report.grade)}
                            <span className={`font-medium ${getGradeColor(report.grade)}`}>
                              {report.grade}
                            </span>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-sm text-gray-600">
                            {report.keyDecisions.length} Entscheidungen
                          </div>
                          <div className="text-sm text-gray-600">
                            {formatNumber(report.budget.deficit, 'currency')} Defizit
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                }
              </div>
            )}
          </div>
          
          {/* Berichtsdetails */}
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            {selectedReport && 'year' in selectedReport ? (
              <div className="space-y-6">
                <div className="border-b pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold">
                      Jahresbericht {selectedReport.year}
                    </h3>
                    <div className="flex items-center space-x-2">
                      {getGradeIcon(selectedReport.grade)}
                      <span className={`text-lg font-bold ${getGradeColor(selectedReport.grade)}`}>
                        {selectedReport.grade}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Budget-Übersicht */}
                <div>
                  <h4 className="font-semibold mb-3">Budget-Übersicht</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-3 rounded">
                      <div className="text-sm text-green-700">Einnahmen</div>
                      <div className="text-lg font-semibold text-green-800">
                        {formatNumber(selectedReport.budget.revenue, 'currency')}
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-3 rounded">
                      <div className="text-sm text-blue-700">Ausgaben</div>
                      <div className="text-lg font-semibold text-blue-800">
                        {formatNumber(selectedReport.budget.spending, 'currency')}
                      </div>
                    </div>
                    
                    <div className={`p-3 rounded ${
                      selectedReport.budget.deficit > 0 ? 'bg-red-50' : 'bg-green-50'
                    }`}>
                      <div className={`text-sm ${
                        selectedReport.budget.deficit > 0 ? 'text-red-700' : 'text-green-700'
                      }`}>
                        {selectedReport.budget.deficit > 0 ? 'Defizit' : 'Überschuss'}
                      </div>
                      <div className={`text-lg font-semibold ${
                        selectedReport.budget.deficit > 0 ? 'text-red-800' : 'text-green-800'
                      }`}>
                        {formatNumber(Math.abs(selectedReport.budget.deficit), 'currency')}
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded">
                      <div className="text-sm text-gray-700">Gesamtschulden</div>
                      <div className="text-lg font-semibold text-gray-800">
                        {formatNumber(selectedReport.budget.debt, 'currency')}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Highlights */}
                {selectedReport.highlights.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center space-x-2">
                      <TrendingUp className="text-green-500" size={16} />
                      <span>Erfolge des Jahres</span>
                    </h4>
                    <ul className="space-y-1">
                      {selectedReport.highlights.map((highlight, index) => (
                        <li key={index} className="text-green-800 bg-green-50 px-3 py-2 rounded">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Herausforderungen */}
                {selectedReport.challenges.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center space-x-2">
                      <TrendingDown className="text-red-500" size={16} />
                      <span>Herausforderungen</span>
                    </h4>
                    <ul className="space-y-1">
                      {selectedReport.challenges.map((challenge, index) => (
                        <li key={index} className="text-red-800 bg-red-50 px-3 py-2 rounded">
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Wichtige Entscheidungen */}
                <div>
                  <h4 className="font-semibold mb-3">Wichtige Entscheidungen ({selectedReport.keyDecisions.length})</h4>
                  {selectedReport.keyDecisions.length === 0 ? (
                    <p className="text-gray-600 bg-gray-50 p-3 rounded">
                      Keine bedeutsamen Entscheidungen in diesem Jahr getroffen.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedReport.keyDecisions.slice(0, 5).map((decision, index) => {
                        const originalDecision = state.decisions.find(d => d.id === decision.decisionId);
                        const option = originalDecision?.options.find(o => o.id === decision.optionId);
                        return (
                          <div key={index} className="bg-gray-50 p-3 rounded">
                            <div className="font-medium text-gray-900">
                              {originalDecision?.title}
                            </div>
                            <div className="text-sm text-blue-600">{option?.title}</div>
                            <div className="text-xs text-gray-600 mt-1">
                              {formatDate(decision.date)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText size={48} className="mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Wählen Sie einen Bericht
                </h3>
                <p className="text-gray-600">
                  Klicken Sie auf einen Jahresbericht, um die Details zu sehen.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      
      {activeTab === 'legislative' && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Legislaturperioden-Berichte</h3>
          
          {state.legislativeReports.length === 0 ? (
            <div className="text-center py-8">
              <FileText size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600">
                Noch keine Legislaturperioden-Berichte verfügbar. 
                Berichte werden am Ende jeder Legislaturperiode erstellt.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Aktuelle Periode: {new Date().getFullYear() >= 2025 && new Date().getFullYear() < 2029 
                  ? '2025-2029' 
                  : new Date().getFullYear() >= 2029 && new Date().getFullYear() < 2033 
                  ? '2029-2033' 
                  : '2033-2037'}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {state.legislativeReports.map((report, index) => (
                <div key={index} className="border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold">
                      Legislaturperiode {report.period}
                    </h4>
                    <div className="flex items-center space-x-2">
                      {getGradeIcon(report.grade)}
                      <span className={`text-lg font-bold ${getGradeColor(report.grade)}`}>
                        {report.grade}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h5 className="font-medium mb-2">Leistungsdaten</h5>
                      <div className="space-y-2 text-sm">
                        <div>Entscheidungen: {report.totalDecisions}</div>
                        <div>Wirtschaftswachstum: {formatNumber(report.economicPerformance.averageGrowth, 'percentage')}</div>
                        <div>Schuldenanstieg: {formatNumber(report.economicPerformance.debtIncrease, 'currency')}</div>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-medium mb-2">Wichtigste Erfolge</h5>
                      <ul className="text-sm space-y-1">
                        {report.keyAchievements.slice(0, 3).map((achievement, i) => (
                          <li key={i} className="text-green-700">• {achievement}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h5 className="font-medium mb-2">Vermächtnis</h5>
                      <p className="text-sm text-gray-700">{report.legacy}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};