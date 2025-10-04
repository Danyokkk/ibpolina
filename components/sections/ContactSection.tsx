
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900">Be the First to Know</h2>
        <p className="mt-4 text-lg text-slate-600">
          Sign up to get notified when IB Mastery Hub launches. Join our community of high-achieving IB students.
        </p>
        <form className="mt-8 sm:flex sm:justify-center">
          <div className="min-w-0 flex-1">
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              type="email"
              name="email"
              id="email"
              className="block w-full px-5 py-3 border border-gray-300 rounded-md placeholder-gray-500 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Enter your email"
            />
          </div>
          <div className="mt-3 sm:mt-0 sm:ml-3">
            <button
              type="submit"
              onClick={(e) => e.preventDefault()}
              className="block w-full py-3 px-5 rounded-md shadow bg-indigo-600 text-white font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Notify Me
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
