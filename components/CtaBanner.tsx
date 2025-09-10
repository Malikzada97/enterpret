

import React from 'react';
import { Link } from 'react-router-dom';
import { EnterpretLogoAbstract } from './icons/Icons';

const CtaBanner: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="relative bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-12 md:p-16 text-center overflow-hidden">
          <div className="absolute -left-16 -bottom-16 opacity-20">
            <EnterpretLogoAbstract />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Ready to turn intelligence into intuition?
            </h2>
            <Link to="/book-a-demo" className="inline-block px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors">
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;