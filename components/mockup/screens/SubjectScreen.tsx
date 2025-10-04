
import React from 'react';
import { UserSubjectSelection, Topic, MicroLesson } from '../../../types';
import { SUBJECT_TOPICS } from '../../../constants';
import { CheckCircleIcon } from '../../IconComponents';

interface SubjectScreenProps {
  subject: UserSubjectSelection;
  onStartLesson: (lesson: MicroLesson) => void;
  onBack: () => void;
  onViewTopic: (topic: Topic) => void;
  currentTopic: Topic | null;
}

const SubjectScreen: React.FC<SubjectScreenProps> = ({ subject, onStartLesson, onBack, onViewTopic, currentTopic }) => {
  const topics = SUBJECT_TOPICS[subject.subject.id] || [];

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <header className="p-4 bg-white border-b flex items-center">
        <button onClick={onBack} className="mr-2">&larr;</button>
        <div>
            <h1 className="font-bold text-md">{subject.subject.name}</h1>
            <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${subject.level === 'HL' ? 'bg-indigo-200 text-indigo-800' : 'bg-slate-200 text-slate-800'}`}>
                {subject.level}
            </span>
        </div>
      </header>

      <div className="flex-grow overflow-y-auto p-3 space-y-4">
        {topics.map((topic, index) => (
          <div key={topic.id} className="relative">
             {index > 0 && <div className="absolute left-5 -top-4 h-4 w-0.5 bg-slate-300"></div>}
            <div 
                className={`flex items-center p-3 rounded-lg cursor-pointer ${currentTopic?.id === topic.id ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-800'}`}
                onClick={() => onViewTopic(topic)}
            >
                <div className="flex-shrink-0 w-10 h-10 bg-white text-indigo-600 rounded-full flex items-center justify-center font-bold text-lg mr-3 shadow">
                    {index + 1}
                </div>
                <div>
                    <h2 className="font-bold text-sm">{topic.name}</h2>
                </div>
            </div>

            {currentTopic?.id === topic.id && (
              <div className="ml-5 mt-2 pl-5 border-l-2 border-slate-300 space-y-2">
                {topic.lessons.map(lesson => (
                  <button 
                    key={lesson.id} 
                    onClick={() => onStartLesson(lesson)}
                    className="w-full text-left p-3 bg-white rounded-lg shadow-sm flex justify-between items-center hover:bg-slate-100 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-xs text-slate-700">{lesson.title}</p>
                      <p className="text-xs text-slate-500">{lesson.duration} min &bull; {lesson.xp} XP</p>
                    </div>
                    <CheckCircleIcon className="h-5 w-5 text-slate-300" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectScreen;
