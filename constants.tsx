import React from 'react';
import { FeatureSectionProps, Testimonial } from './types';
import { CanvaLogo, NotionLogo, ApolloLogo, FeeldLogo } from './components/icons/Logos';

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
        avatar: 'https://assets-global.website-files.com/64552562479e43697a85a4f1/654923c8e44a4286134b2933_jesse-walker-head-of-insights-and-user-advocacy-at-canva.webp',
      },
      logo: <CanvaLogo />,
      cta: 'How Canva delights 200M users',
    },
    image: 'https://assets-global.website-files.com/64552562479e43697a85a4f1/660c638367a73a3f5108f51c_Group%201000007129%20(1).webp',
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
        avatar: 'https://assets-global.website-files.com/64552562479e43697a85a4f1/65492383f587d853e20e1837_emma-auscher-global-vp-of-customer-experience-at-notion.webp',
      },
      logo: <NotionLogo />,
      cta: 'How Notion gets insights 70% faster',
    },
    image: 'https://assets-global.website-files.com/64552562479e43697a85a4f1/660c639e449c20516104f901_Group%201000007130%20(1).webp',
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
        avatar: 'https://assets-global.website-files.com/64552562479e43697a85a4f1/654923363e72124581f016d9_abishek-viswanathan-cpo-at-apollo.io.webp',
      },
      logo: <ApolloLogo />,
      cta: 'How Apollo grew 9x using feedback',
    },
    image: 'https://assets-global.website-files.com/64552562479e43697a85a4f1/660c63bd93284e3a479c4a4e_Frame%201000007116.webp',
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
        logo: <FeeldLogo />
    }
];