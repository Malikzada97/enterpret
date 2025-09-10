import React from 'react';
import Hero from '../components/Hero';
import Logos from '../components/Logos';
import FeatureSection from '../components/FeatureSection';
import Integrations from '../components/Integrations';
import CtaBanner from '../components/CtaBanner';
import { featureSections, testimonials } from '../constants';
import TestimonialSlider from '../components/TestimonialSlider';
import HowItWorks from '../components/HowItWorks';
import CopilotSection from '../components/CopilotSection';

const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <Logos />
      <HowItWorks />
      <FeatureSection {...featureSections[0]} />
      <FeatureSection {...featureSections[1]} />
      <FeatureSection {...featureSections[2]} />
      <CopilotSection />
      <TestimonialSlider testimonials={testimonials} />
      <Integrations />
      <CtaBanner />
    </main>
  );
};

export default HomePage;
