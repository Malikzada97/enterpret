import React from 'react';
import { FeatureSectionProps, Testimonial } from './types';
// Logo components are now handled as images in the components

export const featureSections: FeatureSectionProps[] = [
  {
    tag: 'AGGREGATE',
    title: 'Every voice, heard',
    description: 'Consolidate and organize customer feedback across all channels - fast.',
    testimonial: {
      quote: "Enterpret connected millions of feedback records immediately for teams across Canva to see what users were asking for.",
      author: {
        name: 'Jesse Walker',
        title: 'Head of Insights and User Advocacy',
        avatar: '/images/people/jessewalker.webp',
      },
      logo: <img src="/images/logos/canva.svg" alt="Canva" className="h-6 w-auto" />,
      cta: 'How Canva delights 200M users',
    },
    image: '/images/sections/section1.webp',
    align: 'left',
  },
  {
    tag: 'ANALYZE',
    title: "Know, don't guess",
    description: 'Uncover key insights at the speed of thought.',
    testimonial: {
      quote: "Enterpret helps us have a holistic view. We can actually understand: 'What are the broader sentiments? What are our users saying?'",
      author: {
        name: 'Emma Auscher',
        title: 'Global VP of Customer Experience',
        avatar: '/images/people/emmaauscher.webp',
      },
      logo: <img src="/images/logos/notion.svg" alt="Notion" className="h-6 w-auto" />,
      cta: 'How Notion gets insights 70% faster',
    },
    image: '/images/sections/section2.webp',
    align: 'right',
  },
  {
    tag: 'ACT',
    title: 'Drive action with confidence',
    description: 'Bridge the gap between product, engineering and GTM teams to prioritize what to build next.',
    testimonial: {
      quote: "Enterpret helps us focus on the 20% that causes the impact. Otherwise, it's like finding the needle in a haystack, especially when you have issues coming from all over the place.",
      author: {
        name: 'Abishek Viswanthan',
        title: 'Chief Product Officer',
        avatar: '/images/people/abhishek.webp',
      },
      logo: <img src="/images/logos/appoloai.svg" alt="Apollo" className="h-6 w-auto" />,
      cta: 'How Apollo grew 9x using feedback',
    },
    image: '/images/sections/section3.webp',
    align: 'left',
  },
];

export const testimonials: Testimonial[] = [
    {
        quote: "Enterpret is one of the most powerful tools in our toolkit. It's very Member-friendly. We've been able to share how other teams can modify and self-serve in Enterpret. It's bridged a gap to getting access to Member feedback, and I see all our teams finding ways to use Enterpret to answer Member-related questions.",
        author: {
            name: "Dina Mohammad-Laity",
            title: "VP of Data",
            avatar: "https://assets-global.website-files.com/64552562479e43697a85a4f1/6549241f3e72124581f13b63_dina-mohammad-laity-vp-of-data-at-feeld.webp"
        },
        logo: <div className="h-6 w-16 bg-gray-600 rounded flex items-center justify-center text-xs text-gray-300">Feeld</div>
    }
];