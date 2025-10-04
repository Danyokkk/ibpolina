
import React, { useState } from 'react';
import { CAS_LEARNING_OUTCOMES } from '../../../constants';
import { CheckCircleIcon } from '../../IconComponents';

interface CASScreenProps {
    onBack: () => void;
}

const CASScreen: React.FC<CASScreenProps> = ({ onBack }) => {
    const [completedQuests, setCompletedQuests] = useState<string[]>([]);
    
    const toggleQuest = (id: string) => {
        if (completedQuests.includes(id)) {
            setCompletedQuests(completedQuests.filter(q => q !== id));
        } else {
            setCompletedQuests([...completedQuests, id]);
        }
    }

    return (
        <div className="flex flex-col h-full bg-slate-50">
            <header className="p-4 bg-white border-b flex items-center">
                <button onClick={onBack} className="mr-2">&larr;</button>
                <h1 className="font-bold text-md text-amber-700">CAS Learning Outcomes</h1>
            </header>

            <div className="flex-grow p-4 overflow-y-auto">
                <h2 className="font-semibold text-sm mb-2">Your 7 Quests</h2>
                <p className="text-xs text-slate-500 mb-4">Complete reflections for each learning outcome to earn badges and XP.</p>

                <div className="space-y-2">
                    {CAS_LEARNING_OUTCOMES.map(lo => (
                        <div key={lo.id} className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
                            <p className="text-xs font-medium text-slate-700 flex-1 mr-2">{lo.name}</p>
                            <button onClick={() => toggleQuest(lo.id)}>
                                <CheckCircleIcon className={`h-8 w-8 transition-colors ${completedQuests.includes(lo.id) ? 'text-green-500' : 'text-slate-300'}`} />
                            </button>
                        </div>
                    ))}
                </div>
                 {completedQuests.length > 0 && (
                     <div className="mt-4 p-3 text-center rounded-lg bg-amber-100 text-amber-800">
                         <p className="text-sm font-bold">Badge Unlocked: Reflective Thinker!</p>
                     </div>
                 )}
            </div>
        </div>
    );
};

export default CASScreen;
