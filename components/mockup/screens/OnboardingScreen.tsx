
import React, { useState } from 'react';
import { UserSubjectSelection, IBLevel, Subject } from '../../../types';
import { IB_SUBJECTS } from '../../../constants';
import { LogoIcon } from '../../IconComponents';

interface OnboardingScreenProps {
  onStart: (subjects: UserSubjectSelection[]) => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onStart }) => {
  const [selections, setSelections] = useState<UserSubjectSelection[]>([]);
  const MAX_HL = 3;
  const MAX_SL = 3;

  const handleSelect = (subject: Subject, level: IBLevel) => {
    const existingIndex = selections.findIndex(s => s.subject.id === subject.id);
    const hlCount = selections.filter(s => s.level === IBLevel.HL).length;
    const slCount = selections.filter(s => s.level === IBLevel.SL).length;

    if (existingIndex !== -1) {
      const existingSelection = selections[existingIndex];
      if (existingSelection.level === level) {
        // Deselect
        setSelections(selections.filter((_, i) => i !== existingIndex));
      } else {
        // Change level
        if (level === IBLevel.HL && hlCount >= MAX_HL) return;
        if (level === IBLevel.SL && slCount >= MAX_SL) return;
        const newSelections = [...selections];
        newSelections[existingIndex].level = level;
        setSelections(newSelections);
      }
    } else {
      // Add new
      if (level === IBLevel.HL && hlCount >= MAX_HL) return;
      if (level === IBLevel.SL && slCount >= MAX_SL) return;
      setSelections([...selections, { subject, level }]);
    }
  };

  const canStart = selections.filter(s => s.level === IBLevel.HL).length === MAX_HL &&
                   selections.filter(s => s.level === IBLevel.SL).length === MAX_SL;

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800">
        <div className="p-4 text-center border-b">
            <LogoIcon className="h-10 w-10 mx-auto text-indigo-600 mb-2"/>
            <h1 className="font-bold text-lg">Welcome to IB Mastery Hub</h1>
            <p className="text-sm text-slate-500">Select your 3 HL and 3 SL subjects.</p>
        </div>
      
      <div className="flex-grow overflow-y-auto p-4 space-y-3">
        {IB_SUBJECTS.map(subject => (
          <div key={subject.id} className="bg-white p-3 rounded-lg shadow-sm">
            <p className="font-semibold text-sm">{subject.name}</p>
            <p className="text-xs text-slate-400 mb-2">{subject.group}</p>
            <div className="flex space-x-2">
              <button
                onClick={() => handleSelect(subject, IBLevel.HL)}
                className={`flex-1 text-xs py-1 rounded ${selections.find(s => s.subject.id === subject.id && s.level === IBLevel.HL) ? 'bg-indigo-600 text-white' : 'bg-slate-200'}`}
              >
                HL
              </button>
              <button
                onClick={() => handleSelect(subject, IBLevel.SL)}
                className={`flex-1 text-xs py-1 rounded ${selections.find(s => s.subject.id === subject.id && s.level === IBLevel.SL) ? 'bg-indigo-500 text-white' : 'bg-slate-200'}`}
              >
                SL
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t bg-white">
        <div className="text-center text-sm mb-2">
            <span className={selections.filter(s => s.level === IBLevel.HL).length === MAX_HL ? 'text-green-600' : ''}>
                HL: {selections.filter(s => s.level === IBLevel.HL).length}/{MAX_HL}
            </span>
            <span className="mx-2">|</span>
            <span className={selections.filter(s => s.level === IBLevel.SL).length === MAX_SL ? 'text-green-600' : ''}>
                SL: {selections.filter(s => s.level === IBLevel.SL).length}/{MAX_SL}
            </span>
        </div>
        <button
          onClick={() => onStart(selections)}
          disabled={!canStart}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold disabled:bg-slate-300 transition-colors"
        >
          Personalize My Path
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;
