
import React, { useState, useCallback } from 'react';
import { UserSubjectSelection, MockupScreen, Topic, MicroLesson } from '../../types';
import OnboardingScreen from './screens/OnboardingScreen';
import DashboardScreen from './screens/DashboardScreen';
import SubjectScreen from './screens/SubjectScreen';
import LessonScreen from './screens/LessonScreen';
import CoreHubScreen from './screens/CoreHubScreen';
import EEScreen from './screens/EEScreen';
import CASScreen from './screens/CASScreen';

const InteractiveMockup: React.FC = () => {
  const [screen, setScreen] = useState<MockupScreen>('onboarding');
  const [userSubjects, setUserSubjects] = useState<UserSubjectSelection[]>([]);
  const [progress, setProgress] = useState<Record<string, { predictedScore: number; completion: number }>>({});
  const [xp, setXp] = useState(0);

  const [currentSubject, setCurrentSubject] = useState<UserSubjectSelection | null>(null);
  const [currentTopic, setCurrentTopic] = useState<Topic | null>(null);
  const [currentLesson, setCurrentLesson] = useState<MicroLesson | null>(null);
  
  const startApp = useCallback((subjects: UserSubjectSelection[]) => {
    setUserSubjects(subjects);
    const initialProgress = subjects.reduce((acc, s) => {
      acc[s.subject.id] = { predictedScore: 4, completion: 0 };
      return acc;
    }, {} as Record<string, { predictedScore: number; completion: number }>);
    setProgress(initialProgress);
    setScreen('dashboard');
  }, []);

  const viewSubject = (subject: UserSubjectSelection) => {
    setCurrentSubject(subject);
    setScreen('subject');
  };

  const viewTopic = (topic: Topic) => {
      setCurrentTopic(topic);
  }

  const startLesson = (lesson: MicroLesson) => {
    setCurrentLesson(lesson);
    setScreen('lesson');
  };

  const completeLesson = useCallback((lessonXp: number) => {
    setXp(prev => prev + lessonXp);
    if (currentSubject) {
      setProgress(prev => {
        const subjectProgress = prev[currentSubject.subject.id];
        const newCompletion = Math.min(subjectProgress.completion + 5, 100);
        const scoreIncrease = Math.random() > 0.7 ? 1 : 0;
        const newScore = Math.min(subjectProgress.predictedScore + scoreIncrease, 7);

        return {
          ...prev,
          [currentSubject.subject.id]: {
            predictedScore: newScore,
            completion: newCompletion,
          },
        };
      });
    }
    setScreen('subject');
  }, [currentSubject]);

  const navigateTo = (targetScreen: MockupScreen) => {
    setScreen(targetScreen);
  }

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding':
        return <OnboardingScreen onStart={startApp} />;
      case 'dashboard':
        return <DashboardScreen userSubjects={userSubjects} progress={progress} xp={xp} onViewSubject={viewSubject} onNavigate={navigateTo}/>;
      case 'subject':
        if (currentSubject) {
          return <SubjectScreen subject={currentSubject} onStartLesson={startLesson} onBack={() => setScreen('dashboard')} onViewTopic={viewTopic} currentTopic={currentTopic}/>;
        }
        return null;
      case 'lesson':
        if (currentLesson) {
          return <LessonScreen lesson={currentLesson} onComplete={completeLesson} />;
        }
        return null;
      case 'core':
        return <CoreHubScreen onNavigate={navigateTo} onBack={() => setScreen('dashboard')} />;
      case 'ee':
        return <EEScreen onBack={() => setScreen('core')} />;
      case 'cas':
        return <CASScreen onBack={() => setScreen('core')} />;
      default:
        return <div>Error</div>;
    }
  };

  return (
    <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[10px] rounded-[2.5rem] h-[680px] w-[340px] shadow-2xl">
      <div className="w-[140px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[13px] top-[72px] rounded-l-lg"></div>
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[13px] top-[124px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -right-[13px] top-[142px] rounded-r-lg"></div>
      <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white dark:bg-gray-800">
        {renderScreen()}
      </div>
    </div>
  );
};

export default InteractiveMockup;
