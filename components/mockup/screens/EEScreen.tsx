
import React, { useState } from 'react';

interface EEScreenProps {
    onBack: () => void;
}

const EEScreen: React.FC<EEScreenProps> = ({ onBack }) => {
    const [feedback, setFeedback] = useState<string | null>(null);

    const handleCritique = () => {
        setFeedback("Correct! The argument relies on a 'post hoc ergo propter hoc' fallacy, assuming correlation implies causation. Your EE should always question such assumptions.");
    };

    return (
        <div className="flex flex-col h-full bg-slate-50">
            <header className="p-4 bg-white border-b flex items-center">
                <button onClick={onBack} className="mr-2">&larr;</button>
                <h1 className="font-bold text-md text-purple-700">EE: Criterion C Practice</h1>
            </header>

            <div className="flex-grow p-4 overflow-y-auto">
                <h2 className="font-semibold text-sm mb-2">Analysis Arena</h2>
                <p className="text-xs text-slate-500 mb-4">Critique the following argument to earn XP for your Critical Thinking skill.</p>
                
                <div className="bg-white p-3 rounded-lg shadow-sm mb-4">
                    <p className="text-sm font-semibold mb-1">Argument:</p>
                    <p className="text-sm text-slate-600 italic">"Since the rise of social media in the early 2010s, rates of teenage anxiety have skyrocketed. Therefore, social media is the direct cause of this mental health crisis."</p>
                </div>

                <div className="space-y-2">
                    <p className="font-semibold text-sm">Identify the primary logical flaw:</p>
                    <button onClick={handleCritique} className="w-full text-left p-3 bg-white rounded-lg shadow-sm hover:bg-slate-100">
                        Correlation vs. Causation
                    </button>
                     <button className="w-full text-left p-3 bg-white rounded-lg shadow-sm hover:bg-slate-100">
                        Ad Hominem Attack
                    </button>
                     <button className="w-full text-left p-3 bg-white rounded-lg shadow-sm hover:bg-slate-100">
                        Strawman Argument
                    </button>
                </div>

                {feedback && (
                    <div className="mt-4 p-3 rounded-lg bg-indigo-100 text-indigo-800">
                        <h3 className="font-bold text-sm">Criterion Feedback Engine:</h3>
                        <p className="text-xs mt-1">{feedback}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EEScreen;
