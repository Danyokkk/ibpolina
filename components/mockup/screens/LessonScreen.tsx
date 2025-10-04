
import React, { useState } from 'react';
import { MicroLesson } from '../../../types';

interface LessonScreenProps {
  lesson: MicroLesson;
  onComplete: (xp: number) => void;
}

const LessonScreen: React.FC<LessonScreenProps> = ({ lesson, onComplete }) => {
    const [questionIndex, setQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const questions = [
        { question: `What is the common difference in the sequence 3, 7, 11, 15?`, options: ["3", "4", "5", "7"], answer: "4" },
        { question: `What is the next term in the geometric sequence 2, 6, 18?`, options: ["24", "36", "54", "60"], answer: "54" },
    ];
    
    const currentQuestion = questions[questionIndex];

    const handleAnswer = (option: string) => {
        setSelectedAnswer(option);
        setIsCorrect(option === currentQuestion.answer);
    }

    const handleNext = () => {
        setSelectedAnswer(null);
        setIsCorrect(null);
        if (questionIndex < questions.length - 1) {
            setQuestionIndex(q => q + 1);
        } else {
            onComplete(lesson.xp);
        }
    }

    return (
        <div className="flex flex-col h-full bg-slate-100 p-4 justify-between">
            <div>
                <h1 className="font-bold text-lg mb-1">{lesson.title}</h1>
                <div className="w-full bg-slate-300 rounded-full h-2.5">
                    <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}></div>
                </div>
                <div className="mt-8 text-center">
                    <p className="text-md font-semibold">{currentQuestion.question}</p>
                </div>
                <div className="mt-6 space-y-3">
                    {currentQuestion.options.map(option => (
                        <button 
                            key={option}
                            onClick={() => handleAnswer(option)}
                            disabled={selectedAnswer !== null}
                            className={`w-full p-3 text-left font-semibold rounded-lg border-2 ${
                                selectedAnswer === null 
                                ? 'bg-white border-slate-200 hover:bg-slate-50' 
                                : selectedAnswer === option && isCorrect
                                ? 'bg-green-100 border-green-400 text-green-800'
                                : selectedAnswer === option && !isCorrect
                                ? 'bg-red-100 border-red-400 text-red-800'
                                : 'bg-slate-100 border-slate-200 text-slate-500'
                            }`}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>

            {selectedAnswer !== null && (
                 <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    <p className="font-bold">{isCorrect ? 'Correct!' : 'Incorrect'}</p>
                    <button onClick={handleNext} className="mt-2 w-full py-2 rounded-lg font-bold text-white bg-indigo-600">
                        {questionIndex < questions.length - 1 ? 'Next' : 'Finish Lesson'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default LessonScreen;
