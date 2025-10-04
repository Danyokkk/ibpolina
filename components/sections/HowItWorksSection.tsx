
import React from 'react';

const Step: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
  <div className="flex">
    <div className="flex-shrink-0">
      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-600 text-white text-xl font-bold">
        {number}
      </div>
    </div>
    <div className="ml-4">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-500">{description}</p>
    </div>
  </div>
);

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900">How IB Mastery Hub Works</h2>
          <p className="mt-4 text-lg text-slate-600">
            A simple, powerful, and motivating approach to conquer the IB Diploma.
          </p>
        </div>
        <div className="mt-12 space-y-10 md:space-y-0 md:grid md:grid-cols-1 md:gap-x-8 md:gap-y-12">
           <div className="space-y-12">
             <Step 
                number="1"
                title="Personalize Your Path"
                description="Select your six subjects at Higher Level (HL) and Standard Level (SL) to create a curriculum perfectly tailored to your IB journey."
             />
             <Step 
                number="2"
                title="Learn with Micro-Lessons"
                description="Engage with short, focused lessons designed for maximum retention. Master complex topics like 'Radians in 4 minutes' or 'Authoritarian States in 15 minutes'."
             />
             <Step 
                number="3"
                title="Master with Gamified Practice"
                description="Reinforce your learning through interactive quizzes, challenges, and exam simulations that make studying effective and fun."
             />
             <Step 
                number="4"
                title="Track Everything That Matters"
                description="Monitor your progress on a central dashboard that shows subject mastery, Core compliance (TOK, EE, CAS), and ATL skill development in real-time."
             />
           </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
