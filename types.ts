
import React from 'react';

export interface Testimonial {
    quote: string;
    author: {
        name: string;
        title: string;
        avatar: string;
    };
    logo?: React.ReactNode;
    cta?: string;
}

export interface FeatureSectionProps {
    tag: string;
    title: string;
    description: string;
    testimonial: Testimonial;
    image: string;
    align: 'left' | 'right';
}
