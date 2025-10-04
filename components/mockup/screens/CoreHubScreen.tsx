
import React from 'react';
import { MockupScreen } from '../../../types';
import { ChevronRightIcon } from '../../IconComponents';

interface CoreHubScreenProps {
  onNavigate: (screen: MockupScreen) => void;
  onBack: () => void;
}

const CoreHubScreen: React.FC<CoreHubScreenProps> = ({ onNavigate, onBack }) => {
  return (
    <div className="flex flex-col h-full bg-slate-100">
      <header className="p-4 bg-white border-b flex items-center">
        <button onClick={onBack} className="mr-2">&larr;</button>
        <h1 className="font-bold text-lg">DP Core Hub</h1>
      </header>

      <div className="flex-grow p-4 space-y-4">
        <button
          onClick={() => {}}
          className="w-full text-left p-4 bg-white rounded-lg shadow-sm flex justify-between items-center"
        >
          <div>
            <h2 className="font-bold text-blue-700">Theory of Knowledge (TOK)</h2>
            <p className="text-xs text-slate-500 mt-1">Practice exhibitions and essay prompts.</p>
          </div>
          <ChevronRightIcon className="h-6 w-6 text-slate-400" />
        </button>
        <button
          onClick={() => onNavigate('ee')}
          className="w-full text-left p-4 bg-white rounded-lg shadow-sm flex justify-between items-center"
        >
          <div>
            <h2 className="font-bold text-purple-700">Extended Essay (EE)</h2>
            <p className="text-xs text-slate-500 mt-1">Master your research and writing criteria.</p>
          </div>
          <ChevronRightIcon className="h-6 w-6 text-slate-400" />
        </button>
        <button
          onClick={() => onNavigate('cas')}
          className="w-full text-left p-4 bg-white rounded-lg shadow-sm flex justify-between items-center"
        >
          <div>
            <h2 className="font-bold text-amber-700">Creativity, Activity, Service (CAS)</h2>
            <p className="text-xs text-slate-500 mt-1">Track your progress and log reflections.</p>
          </div>
          <ChevronRightIcon className="h-6 w-6 text-slate-400" />
        </button>
      </div>
    </div>
  );
};

export default CoreHubScreen;
