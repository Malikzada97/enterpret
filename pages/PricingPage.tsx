import React from 'react';
import { Link } from 'react-router-dom';

const PricingPage: React.FC = () => {
  return (
    <main className="pt-24 pb-16 md:pt-32 md:pb-24 min-h-screen">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Pricing tailored for your team
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-10">
          Enterpret is designed for teams that want to move fast. Contact us for a demo and a custom quote.
        </p>
        <div className="max-w-md mx-auto bg-gray-900/50 p-8 rounded-lg border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">Enterprise</h2>
            <p className="text-gray-400 mb-6">A custom plan with features and support for your entire organization.</p>
            <Link to="/book-a-demo" className="block w-full px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-shadow text-white">
                Book a Demo
            </Link>
        </div>
      </div>
    </main>
  );
};

export default PricingPage;