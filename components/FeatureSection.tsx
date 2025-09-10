
import React from 'react';
import { FeatureSectionProps } from '../types';

const FeatureSection: React.FC<FeatureSectionProps> = ({
  tag,
  title,
  description,
  testimonial,
  image,
  align,
}) => {
  const alignmentClass = align === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row';

  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto px-6">
        <div className={`flex flex-col ${alignmentClass} items-center gap-12 lg:gap-24`}>
          <div className="lg:w-1/2 text-center lg:text-left">
            <span className="text-sm font-bold text-purple-400 tracking-widest">{tag}</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">{title}</h2>
            <p className="text-lg text-gray-400 mb-8">{description}</p>
            {testimonial && (
              <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                <blockquote className="text-gray-300 mb-4">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <img src={testimonial.author.avatar} alt={testimonial.author.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-semibold">{testimonial.author.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.author.title}</p>
                  </div>
                  <div className="ml-auto">{testimonial.logo}</div>
                </div>
              </div>
            )}
            <div className="mt-8 flex justify-center lg:justify-start">
              <button className="px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors bg-gradient-to-r from-purple-600/20 to-pink-600/20">
                {testimonial.cta}
              </button>
            </div>
          </div>
          <div className="lg:w-1/2">
            <img src={image} alt={`${title} feature screenshot`} className="rounded-lg shadow-2xl shadow-purple-900/30" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
