
import React from 'react';
import { CheckCircleIcon } from '../IconComponents';

const WhyUsSection: React.FC = () => {
    return (
        <section id="why-us" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                    <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Competitive Differentiation</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Filling the Gap in IB EdTech
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                        While others focus on content quantity, we specialize in the quality of feedback for the most challenging parts of the IB: coursework and core skills.
                    </p>
                </div>

                <div className="mt-12 overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 border border-gray-200 shadow-md rounded-lg">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Feature</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Revision Village</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Kognity</th>
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <span className="font-bold text-indigo-600">IB Mastery Hub</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Exam Question Bank</td>
                                <td className="px-6 py-4 text-center text-green-500">&#10003;</td>
                                <td className="px-6 py-4 text-center text-green-500">&#10003;</td>
                                <td className="px-6 py-4 text-center font-bold text-green-500">&#10003;</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Interactive Content</td>
                                <td className="px-6 py-4 text-center text-red-500">&#10007;</td>
                                <td className="px-6 py-4 text-center text-green-500">&#10003;</td>
                                <td className="px-6 py-4 text-center font-bold text-green-500">&#10003;</td>
                            </tr>
                             <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Coursework (IA/EE/TOK) Support</td>
                                <td className="px-6 py-4 text-center text-sm text-gray-500">Minimal</td>
                                <td className="px-6 py-4 text-center text-sm text-gray-500">Limited</td>
                                <td className="px-6 py-4 text-center font-bold text-sm text-indigo-600">Core Feature</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Qualitative Feedback Engine</td>
                                <td className="px-6 py-4 text-center text-red-500">&#10007;</td>
                                <td className="px-6 py-4 text-center text-red-500">&#10007;</td>
                                <td className="px-6 py-4 text-center font-bold text-green-500">&#10003;</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">ATL Skill Tracking & Gamification</td>
                                <td className="px-6 py-4 text-center text-red-500">&#10007;</td>
                                <td className="px-6 py-4 text-center text-red-500">&#10007;</td>
                               <td className="px-6 py-4 text-center font-bold text-green-500">&#10003;</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                 <div className="mt-10 text-center">
                    <p className="text-lg text-gray-600">We don't just help you learn; we help you learn <span className="font-semibold text-indigo-600">how to learn</span>.</p>
                </div>
            </div>
        </section>
    );
};

export default WhyUsSection;
