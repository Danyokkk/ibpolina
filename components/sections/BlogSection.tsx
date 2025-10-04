
import React from 'react';

const BlogPostCard: React.FC<{ title: string; excerpt: string; imageUrl: string }> = ({ title, excerpt, imageUrl }) => (
  <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
    <div className="flex-shrink-0">
      <img className="h-48 w-full object-cover" src={imageUrl} alt="" />
    </div>
    <div className="flex-1 bg-white p-6 flex flex-col justify-between">
      <div className="flex-1">
        <p className="text-xl font-semibold text-gray-900">{title}</p>
        <p className="mt-3 text-base text-gray-500">{excerpt}</p>
      </div>
      <div className="mt-6">
        <a href="#" className="text-base font-semibold text-indigo-600 hover:text-indigo-500">
          Read full story
        </a>
      </div>
    </div>
  </div>
);

const BlogSection: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900">From the Blog</h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Expert advice and strategies to help you excel in the IB Diploma Programme.
          </p>
        </div>
        <div className="mt-12 max-w-lg mx-auto grid gap-8 lg:grid-cols-3 lg:max-w-none">
          <BlogPostCard
            title="How to Write a 7-Scoring Extended Essay"
            excerpt="Unlock the secrets to acing your EE with our step-by-step guide, focusing on Criterion C: Critical Thinking."
            imageUrl="https://picsum.photos/seed/blog1/600/400"
          />
          <BlogPostCard
            title="Mastering Time Management in the IB"
            excerpt="Feeling overwhelmed? Learn proven techniques to balance your subjects, core requirements, and personal life."
            imageUrl="https://picsum.photos/seed/blog2/600/400"
          />
          <BlogPostCard
            title="Demystifying TOK: A Student's Guide"
            excerpt="Theory of Knowledge doesn't have to be confusing. We break down the key concepts and assessment tasks."
            imageUrl="https://picsum.photos/seed/blog3/600/400"
          />
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
