import React from 'react';

// Fix: Added a global type definition for the 'dotlottie-player' custom element to 'JSX.IntrinsicElements' to allow its use in JSX without TypeScript errors.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'dotlottie-player': React.HTMLAttributes<HTMLElement> & {
        src?: string;
        background?: string;
        autoplay?: boolean;
        loop?: boolean;
        mode?: string;
      };
    }
  }
}

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 md:py-40">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-10 md:mb-16">
          How Enterpret connects customers to builders
        </h2>
        <div className="max-w-7xl mx-auto">
          <dotlottie-player
            src="https://cdn.prod.website-files.com/65030bfd09557ada51fe30e2/6523f62b062f504545a79ef6_lnivztg5.lottie"
            background="transparent"
            autoplay
            loop
            mode="normal"
            style={{ width: '100%', height: 'auto' }}
          >
          </dotlottie-player>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;