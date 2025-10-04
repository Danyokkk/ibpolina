
import React from 'react';
import { TrackingIcon, SkillIcon, CheckCircleIcon, GamifyIcon, CoverageIcon } from '../IconComponents';

const FeatureDetail: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
}> = ({ icon, title, description }) => (
  <div className="relative p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
    <div className="flex items-start">
      <div className="flex-shrink-0">
        <div className="flex items-center justify-center h-10 w-10 rounded-md bg-indigo-500 text-white">
            {icon}
        </div>
      </div>
      <div className="ml-4">
        <h3 className="text-lg leading-6 font-semibold text-gray-900">{title}</h3>
        <p className="mt-2 text-base text-gray-500">{description}</p>
      </div>
    </div>
  </div>
);

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900">A Smarter Way to Prepare</h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Every feature is designed based on proven pedagogy to address the unique challenges of the IB Diploma.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <FeatureDetail
            icon={<TrackingIcon className="h-6 w-6"/>}
            title="IB Diploma Status Tracker"
            description="Get a real-time projection of your subject scores and 'green/red' light indicators for TOK, EE, & CAS completion, addressing the asymmetric risk of the Core."
          />
          <FeatureDetail
            icon={<CheckCircleIcon className="h-6 w-6"/>}
            title="Criterion Feedback Engine (CFE)"
            description="Receive instant, rule-based feedback on qualitative work like the EE and IAs. We translate complex rubrics into actionable insights for you."
          />
          <FeatureDetail
            icon={<SkillIcon className="h-6 w-6"/>}
            title="ATL Skill Tracker"
            description="Our unique dashboard measures your proficiency across the 5 Approaches to Learning (ATL) categories, helping you build foundational skills for lifelong success."
          />
          <FeatureDetail
            icon={<GamifyIcon className="h-6 w-6"/>}
            title="Gamified Exam Practice"
            description="Use the 'GDC/No-GDC Toggle' for realistic math/science practice. Earn more XP for tackling complex, Section B-style questions to focus your efforts."
          />
          <FeatureDetail
            icon={<CoverageIcon className="h-6 w-6"/>}
            title="Themed Progression Loops"
            description="All content is structured around the official IB syllabus. Visually track your completion of topics within each subject and stay on top of your curriculum."
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
