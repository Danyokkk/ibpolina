
export enum IBLevel {
  SL = "SL",
  HL = "HL",
}

export enum SubjectGroup {
  Group1 = "Studies in Language and Literature",
  Group2 = "Language Acquisition",
  Group3 = "Individuals and Societies",
  Group4 = "Sciences",
  Group5 = "Mathematics",
  Group6 = "The Arts",
}

export interface Subject {
  id: string;
  name: string;
  group: SubjectGroup;
}

export interface MicroLesson {
  id: string;
  title: string;
  duration: number; // in minutes
  xp: number;
}

export interface Topic {
  id:string;
  name: string;
  lessons: MicroLesson[];
}

export interface UserSubjectSelection {
  subject: Subject;
  level: IBLevel;
}

export interface UserProgress {
  [subjectId: string]: {
    predictedScore: number;
    completion: number; // percentage
  };
}

export type MockupScreen = 
  | 'onboarding' 
  | 'dashboard' 
  | 'subject' 
  | 'lesson' 
  | 'core' 
  | 'ee' 
  | 'cas';
