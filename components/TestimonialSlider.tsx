import React from 'react';
import { Testimonial } from '../types';

interface TestimonialSliderProps {
    testimonials: Testimonial[];
}

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
    
    if (!testimonials || testimonials.length === 0) {
        return null;
    }

    const currentTestimonial = testimonials[0];

    return (
        <section className="py-20 sm:py-32 bg-[#0B0A12]">
            <div className="container mx-auto px-6 text-center">
                <div className="h-8 text-gray-400 mb-6 flex justify-center items-center">
                    {currentTestimonial.logo}
                </div>
                <div className="relative max-w-4xl mx-auto">
                    <div className="min-h-[250px]">
                        <p className="text-xl md:text-3xl font-medium text-gray-300 leading-relaxed relative">
                            <span className="text-7xl text-purple-500/50 absolute -left-4 -top-4">“</span>
                            {currentTestimonial.quote}
                        </p>
                        <div className="mt-8 flex justify-center items-center gap-4">
                            <img src={currentTestimonial.author.avatar} alt={currentTestimonial.author.name} className="w-14 h-14 rounded-full" />
                            <div>
                                <p className="font-semibold text-lg">{currentTestimonial.author.name}</p>
                                <p className="text-gray-400">{currentTestimonial.author.title}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TestimonialSlider;