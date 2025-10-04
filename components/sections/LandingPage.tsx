
import React from 'react';
import InteractiveMockup from '../mockup/InteractiveMockup';
import { GamifyIcon, CoverageIcon, TrackingIcon, SkillIcon } from '../IconComponents';

const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
}> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-4">
    <div className="flex-shrink-0 mb-4">
      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
        {icon}
      </div>
    </div>
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    <p className="mt-1 text-slate-500">{description}</p>
  </div>
);

const LandingPage: React.FC = () => {
  return (
    <div>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
                Master the <span className="text-indigo-600">IB</span>, One Day at a Time.
              </h1>
              <p className="mt-4 text-lg md:text-xl text-slate-600 max-w-xl mx-auto md:mx-0">
                The smart, gamified platform that helps you conquer your subjects, ace your exams, and complete your core requirements without the burnout.
              </p>
              <div className="mt-8 flex justify-center md:justify-start">
                <a href="#interactive-demo" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
                  Try the Interactive Demo
                </a>
              </div>
            </div>
            <div className="flex justify-center" id="interactive-demo">
              <InteractiveMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <FeatureCard
              icon={<GamifyIcon className="w-6 h-6" />}
              title="Gamified Learning"
              description="Stay motivated with streaks, XP points, and challenges."
            />
            <FeatureCard
              icon={<CoverageIcon className="w-6 h-6" />}
              title="Comprehensive Coverage"
              description="All six subject groups plus the DP Core (EE, TOK, CAS)."
            />
            <FeatureCard
              icon={<TrackingIcon className="w-6 h-6" />}
              title="Smart Tracking"
              description="A real-time Diploma Status Tracker keeps you on course."
            />
            <FeatureCard
              icon={<SkillIcon className="w-6 h-6" />}
              title="Skill Development"
              description="Integrated Approaches to Learning (ATL) skill-building."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
