import React from 'react';
import { CanvaLogo, StravaLogo, PerplexityLogo, NotionLogo, HingeLogo, VimeoLogo, NextdoorLogo, BitsoLogo, AtlassianLogo, RobotLogo, WebflowLogo, QuizletLogo, MondayLogo, LinearLogo, FarmersDogLogo } from './icons/Logos';

const logos = [
  <CanvaLogo />, <StravaLogo />, <PerplexityLogo />, <NotionLogo />, <HingeLogo />,
  <VimeoLogo />, <NextdoorLogo />, <BitsoLogo />, <AtlassianLogo />, <RobotLogo />,
  <WebflowLogo />, <QuizletLogo />, <MondayLogo />, <LinearLogo />, <FarmersDogLogo />
];

const Logos: React.FC = () => {
  return (
    <div className="py-20 bg-gradient-to-r from-indigo-300 via-purple-400 to-rose-300">
      <div className="container mx-auto px-6 text-center">
        <p className="text-white/80 mb-12 text-lg">
          Redefining how the best companies build with feedback
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12 items-center justify-items-center">
          {logos.map((logo, index) => (
            <div key={index} className="h-7 text-white/90 flex justify-center items-center">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Logos;