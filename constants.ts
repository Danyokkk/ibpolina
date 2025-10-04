
import { Subject, SubjectGroup, Topic } from './types';

export const IB_SUBJECTS: Subject[] = [
  { id: 'en_a', name: 'English A: Literature', group: SubjectGroup.Group1 },
  { id: 'es_b', name: 'Spanish B', group: SubjectGroup.Group2 },
  { id: 'history', name: 'History', group: SubjectGroup.Group3 },
  { id: 'biology', name: 'Biology', group: SubjectGroup.Group4 },
  { id: 'math_aa', name: 'Mathematics: AA', group: SubjectGroup.Group5 },
  { id: 'visual_arts', name: 'Visual Arts', group: SubjectGroup.Group6 },
  { id: 'physics', name: 'Physics', group: SubjectGroup.Group4 },
  { id: 'chemistry', name: 'Chemistry', group: SubjectGroup.Group4 },
  { id: 'econ', name: 'Economics', group: SubjectGroup.Group3 },
];

export const SUBJECT_TOPICS: { [key: string]: Topic[] } = {
  'math_aa': [
    {
      id: 'topic1',
      name: 'Topic 1: Number & Algebra',
      lessons: [
        { id: 'l1_1', title: 'Arithmetic Sequences', duration: 8, xp: 15 },
        { id: 'l1_2', title: 'Geometric Sequences & Series', duration: 11, xp: 20 },
        { id: 'l1_3', title: 'Binomial Theorem', duration: 10, xp: 20 },
      ],
    },
    {
      id: 'topic2',
      name: 'Topic 2: Functions',
      lessons: [
        { id: 'l2_1', title: 'Linear Functions', duration: 5, xp: 10 },
        { id: 'l2_2', title: 'Quadratics', duration: 12, xp: 25 },
      ],
    },
    {
      id: 'topic5',
      name: 'Topic 5: Calculus',
      lessons: [
        { id: 'l5_1', title: 'Differentiation', duration: 15, xp: 30 },
        { id: 'l5_2', title: 'Integration', duration: 15, xp: 30 },
      ],
    },
  ],
  'biology': [
      {
          id: 'topic1',
          name: 'Topic 1: Cell Biology',
          lessons: [
              { id: 'b1_1', title: 'Introduction to Cells', duration: 10, xp: 15 },
              { id: 'b1_2', title: 'Ultrastructure of Cells', duration: 12, xp: 20 },
          ]
      },
      {
          id: 'topic2',
          name: 'Topic 2: Molecular Biology',
          lessons: [
              { id: 'b2_1', title: 'Molecules to Metabolism', duration: 15, xp: 25 },
              { id: 'b2_2', title: 'DNA and RNA', duration: 15, xp: 25 },
          ]
      }
  ],
  'history': [
      {
          id: 'topic1',
          name: 'Authoritarian States (20th Century)',
          lessons: [
              { id: 'h1_1', title: 'Causes and Emergence', duration: 15, xp: 20 },
              { id: 'h1_2', title: 'Consolidation of Power', duration: 15, xp: 20 },
          ]
      }
  ]
};

export const CAS_LEARNING_OUTCOMES = [
  { id: 'lo1', name: 'Identify own strengths and develop areas for growth' },
  { id: 'lo2', name: 'Demonstrate that challenges have been undertaken, developing new skills' },
  { id: 'lo3', name: 'Demonstrate how to initiate and plan a CAS experience' },
  { id: 'lo4', name: 'Show commitment to and perseverance in CAS experiences' },
  { id: 'lo5', name: 'Demonstrate the skills and recognize the benefits of working collaboratively' },
  { id: 'lo6', name: 'Demonstrate engagement with issues of global significance' },
  { id: 'lo7', name: 'Recognize and consider the ethics of choices and actions' },
];
