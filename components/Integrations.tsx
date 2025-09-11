import React from 'react';
import { PlayIcon } from './icons/Icons';

const Integrations: React.FC = () => {
  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="text-center lg:text-left">
            <span className="text-sm font-bold text-purple-400 tracking-widest">INTEGRATIONS</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Integrate with all feedback channels
            </h2>
            <p className="max-w-md mx-auto lg:mx-0 text-lg text-gray-400 mb-12">
              Enterpret connects to your existing channels, and more with our CSV importer and API.
            </p>
            <div className="flex justify-center lg:justify-start">
               <button className="group relative inline-flex items-center gap-2 rounded-full px-7 py-3 text-white font-semibold">
                  <span className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-r from-[#8A5DDC] to-[#D45E95] opacity-80 group-hover:opacity-100 transition-opacity"></span>
                  <span className="absolute inset-px w-[calc(100%-2px)] h-[calc(100%-2px)] rounded-full bg-[#04040F]"></span>
                  <span className="relative z-10">Integrations</span>
                  <span className="relative z-10"><PlayIcon/></span>
                </button>
            </div>
          </div>
          {/* Right Column */}
          <div className="w-full max-w-lg mx-auto">
            <img 
              src="/images/sections/section5.webp" 
              alt="Integrations dashboard showing various feedback channels" 
              className="w-full h-auto rounded-lg shadow-2xl shadow-purple-900/30"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
