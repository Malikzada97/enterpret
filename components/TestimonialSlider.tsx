import React, { useState, useEffect, useRef } from 'react';
import { Testimonial } from '../types';

interface TestimonialSliderProps {
    testimonials: Testimonial[];
}

const arrowBtnClass =
    'w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#7B61FF] to-[#5A4FFF] text-white text-2xl shadow-lg hover:scale-105 transition-transform duration-150';

const AUTO_SCROLL_INTERVAL = 3500; // ms

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
        const [current, setCurrent] = useState(0);
        const timeoutRef = useRef<NodeJS.Timeout | null>(null);
        if (!testimonials || testimonials.length === 0) return null;

        // Auto-scroll effect
        useEffect(() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
            }, AUTO_SCROLL_INTERVAL);
            return () => timeoutRef.current && clearTimeout(timeoutRef.current);
        }, [current, testimonials.length]);

        const prev = () => setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
        const next = () => setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
        const t = testimonials[current];

        // Make all testimonials the same length (height) by setting minHeight
        const minTestimonialHeight = 'min-h-[220px] md:min-h-[160px] lg:min-h-[140px]';

        return (
            <section className="py-20 sm:py-32 bg-[#0B0A12]">
                <div className="max-w-7xl mx-auto px-2 md:px-8">
                    <div className="relative flex flex-col items-center justify-center text-center border-t border-b border-[#26243A] py-16">
                        {/* Arrows */}
                        <button
                            aria-label="Previous testimonial"
                            onClick={prev}
                            className={arrowBtnClass + ' absolute left-0 top-1/2 -translate-y-1/2'}
                            style={{ zIndex: 2 }}
                        >
                            <span>&lt;</span>
                        </button>
                        <button
                            aria-label="Next testimonial"
                            onClick={next}
                            className={arrowBtnClass + ' absolute right-0 top-1/2 -translate-y-1/2'}
                            style={{ zIndex: 2 }}
                        >
                            <span>&gt;</span>
                        </button>

                        {/* Logo - larger size */}
                        <div className="flex flex-col items-center mb-6">
                            <div className="h-16 flex items-center justify-center">
                                {React.isValidElement(t.logo)
                                    ? React.cloneElement(t.logo as React.ReactElement, {
                                            className: 'h-16 w-auto mx-auto mb-2',
                                        })
                                    : t.logo}
                            </div>
                        </div>

                        {/* Quote */}
                        <div className={`relative mx-auto w-full max-w-4xl ${minTestimonialHeight}`}>
                            <svg
                                width="120"
                                height="90"
                                viewBox="0 0 120 90"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 opacity-60"
                            >
                                <path
                                    d="M40 80C40 60 20 60 20 40C20 20 40 20 40 0"
                                    stroke="#7B61FF"
                                    strokeWidth="12"
                                    strokeLinecap="round"
                                    opacity="0.15"
                                />
                                <path
                                    d="M100 80C100 60 80 60 80 40C80 20 100 20 100 0"
                                    stroke="#7B61FF"
                                    strokeWidth="12"
                                    strokeLinecap="round"
                                    opacity="0.15"
                                />
                            </svg>
                            <p className="text-2xl md:text-3xl font-medium text-gray-200 leading-relaxed z-10 relative px-2 md:px-8">
                                {t.quote}
                            </p>
                        </div>

                        {/* Author */}
                        <div className="mt-10 flex flex-col items-center">
                            <img
                                src={t.author.avatar}
                                alt={t.author.name}
                                className="w-16 h-16 rounded-full object-cover border-4 border-[#23213A] mb-3"
                            />
                            <p className="font-semibold text-lg text-white">{t.author.name}</p>
                            <p className="text-gray-400 text-base">{t.author.title}</p>
                        </div>
                    </div>
                </div>
            </section>
        );
};

export default TestimonialSlider;