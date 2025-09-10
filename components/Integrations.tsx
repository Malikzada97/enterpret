import React from 'react';
import { PlayIcon } from './icons/Icons';
import {
  XLogo,
  IntercomLogo,
  DelightedLogo,
  PlayStoreLogo,
  ZendeskLogo,
  GainsightLogo,
  AppStoreLogo,
  SlackLogo,
  SalesforceLogo,
  G2Logo,
  AmplitudeLogo,
  SurveyMonkeyLogo,
  EnterpretGradientEIcon,
  InMomentLogo,
  ChatBubbleLogo,
} from './icons/Logos';


const IconWrapper: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`absolute flex items-center justify-center bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl shadow-lg ${className}`}>
        <div className="h-1/2 w-1/2 text-gray-300">
            {children}
        </div>
    </div>
);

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
          <div className="relative h-[26rem] w-full max-w-lg mx-auto">
             <IconWrapper className="w-24 h-24 top-[5%] left-[5%]"><XLogo /></IconWrapper>
             <IconWrapper className="w-24 h-24 top-0 left-[35%]"><IntercomLogo /></IconWrapper>
             <IconWrapper className="w-16 h-16 top-[10%] left-[65%]"><DelightedLogo /></IconWrapper>
             <IconWrapper className="w-24 h-24 top-0 left-[80%]"><PlayStoreLogo /></IconWrapper>
             <IconWrapper className="w-16 h-16 top-[25%] left-[95%]"><XLogo /></IconWrapper>
             
             <IconWrapper className="w-16 h-16 top-[35%] left-[-5%]"><SurveyMonkeyLogo /></IconWrapper>
             <IconWrapper className="w-24 h-24 top-[50%] left-[10%]"><GainsightLogo /></IconWrapper>
             
             <IconWrapper className="w-28 h-28 bottom-[5%] left-0"><AppStoreLogo /></IconWrapper>
             <IconWrapper className="w-28 h-28 bottom-0 left-[28%]"><SlackLogo /></IconWrapper>
             
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-3xl shadow-lg p-6">
                <EnterpretGradientEIcon />
             </div>

             <IconWrapper className="w-24 h-24 bottom-[10%] left-[60%]"><SalesforceLogo /></IconWrapper>
             <IconWrapper className="w-20 h-20 bottom-0 left-[85%]"><G2Logo /></IconWrapper>
             <IconWrapper className="w-20 h-20 bottom-[25%] left-[88%]"><AmplitudeLogo /></IconWrapper>
             <IconWrapper className="w-24 h-24 top-[35%] left-[70%]"><ZendeskLogo /></IconWrapper>
             <IconWrapper className="w-20 h-20 top-[60%] left-[85%]"><InMomentLogo /></IconWrapper>
             <IconWrapper className="w-20 h-20 bottom-[55%] left-[50%]"><ChatBubbleLogo /></IconWrapper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
