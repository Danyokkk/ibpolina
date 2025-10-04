
import React from 'react';
import { UserSubjectSelection } from '../../../types';
import { CheckCircleIcon, ExclamationCircleIcon, ChevronRightIcon, FireIcon } from '../../IconComponents';
import { MockupScreen } from '../../../types';

interface DashboardScreenProps {
  userSubjects: UserSubjectSelection[];
  progress: Record<string, { predictedScore: number; completion: number }>;
  xp: number;
  onViewSubject: (subject: UserSubjectSelection) => void;
  onNavigate: (screen: MockupScreen) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ userSubjects, progress, xp, onViewSubject, onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-slate-100 text-slate-800">
      <header className="p-4 bg-white border-b">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-lg">Dashboard</h1>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1 text-amber-500 font-bold">
              <FireIcon className="h-5 w-5" />
              <span>7</span>
            </div>
            <div className="font-bold text-indigo-600">{xp} XP</div>
          </div>
        </div>
      </header>

      <div className="flex-grow overflow-y-auto p-3 space-y-3">
        {/* Core Compliance */}
        <div className="bg-white p-3 rounded-lg shadow-sm">
          <h2 className="font-semibold text-sm mb-2">Core Compliance Status</h2>
          <div className="flex justify-around text-xs">
            <div className="flex flex-col items-center text-green-600">
              <CheckCircleIcon className="h-6 w-6 mb-1" />
              <span>TOK</span>
            </div>
            <div className="flex flex-col items-center text-red-500">
              <ExclamationCircleIcon className="h-6 w-6 mb-1" />
              <span>EE</span>
            </div>
            <div className="flex flex-col items-center text-green-600">
              <CheckCircleIcon className="h-6 w-6 mb-1" />
              <span>CAS</span>
            </div>
          </div>
           <button onClick={() => onNavigate('core')} className="text-xs text-indigo-600 font-semibold mt-2 w-full text-right">Go to Core Hub &rarr;</button>
        </div>

        {/* Today's Goals */}
        <div className="bg-white p-3 rounded-lg shadow-sm">
            <h2 className="font-semibold text-sm mb-2">Today's Goals</h2>
            <ul className="space-y-2 text-sm">
                <li className="p-2 bg-indigo-50 rounded-md">Math AA: Review Geometric Sequences</li>
                <li className="p-2 bg-indigo-50 rounded-md">CAS: Log a reflection</li>
            </ul>
        </div>
        
        {/* Subjects */}
        <div>
          <h2 className="font-semibold text-sm my-2 px-1">Your Subjects</h2>
          <div className="space-y-2">
            {userSubjects.map(selection => (
              <button 
                key={selection.subject.id} 
                onClick={() => onViewSubject(selection)}
                className="w-full text-left bg-white p-3 rounded-lg shadow-sm flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div>
                  <span className="font-semibold text-sm">{selection.subject.name}</span>
                  <span className={`ml-2 text-xs font-bold px-1.5 py-0.5 rounded ${selection.level === 'HL' ? 'bg-indigo-200 text-indigo-800' : 'bg-slate-200 text-slate-800'}`}>
                    {selection.level}
                  </span>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${progress[selection.subject.id]?.completion || 0}%` }}></div>
                  </div>
                </div>
                <div className="text-right flex items-center">
                    <span className="font-bold text-lg mr-2">{progress[selection.subject.id]?.predictedScore || 0}/7</span>
                    <ChevronRightIcon className="h-5 w-5 text-slate-400"/>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
