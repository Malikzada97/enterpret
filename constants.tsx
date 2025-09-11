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
    quote:
      "Enterpret helps us have a holistic view from our social media coverage, to our support tickets, to every single interaction that we're plugging into it. Beyond just keywords, we can actually understand: what are the broader sentiments? What are our users saying?",
    author: {
      name: "Emma Auscher",
      title: "Global VP of Customer Experience, Notion",
      avatar: "/images/people/emmaauscher.webp",
    },
    logo: <img src="/images/logos/notion.svg" alt="Notion" className="h-8 w-auto mx-auto mb-2" />,
  },
  {
    quote:
      "Enterpret enables us to quickly identify and act on user feedback, making our product better every day.",
    author: {
      name: "Andrew Mason",
      title: "CEO, Descript",
      avatar: "/images/people/jillmck.webp",
    },
    logo: <img src="/images/logos/descript.svg" alt="Descript" className="h-8 w-auto mx-auto mb-2" />,
  },
  {
    quote:
      "With Enterpret, we can finally connect the dots between what our customers are saying and what we build next.",
    author: {
      name: "Scott Tannen",
      title: "Founder & CEO, Boll & Branch",
      avatar: "/images/people/jessewalker.webp",
    },
    logo: <img src="/images/logos/bitvavo.svg" alt="Boll & Branch" className="h-8 w-auto mx-auto mb-2" />,
  },
  {
    quote:
      "Enterpret is one of the most powerful tools in our toolkit. It's very Member-friendly. We've been able to share how other teams can modify and self-serve in Enterpret. It's bridged a gap to getting access to Member feedback, and I see all our teams finding ways to use Enterpret to answer Member-related questions.",
    author: {
      name: "Dina Mohammad-Laity",
      title: "VP of Data, Feeld",
      avatar: "https://assets-global.website-files.com/64552562479e43697a85a4f1/6549241f3e72124581f13b63_dina-mohammad-laity-vp-of-data-at-feeld.webp",
    },
    logo: <img src="/images/logos/hinge.svg" alt="Feeld" className="h-8 w-auto mx-auto mb-2" />,
  },
  {
    quote:
      "Enterpret helps us focus on the 20% that causes the impact. Otherwise, it's like finding the needle in a haystack, especially when you have issues coming from all over the place.",
    author: {
      name: "Abishek Viswanthan",
      title: "Chief Product Officer, Appolo",
      avatar: "/images/people/abhishek.webp",
    },
    logo: <img src="/images/logos/appoloai.svg" alt="Appolo" className="h-8 w-auto mx-auto mb-2" />,
  },
  {
    quote:
      "Enterpret gives us the clarity to act on food trends and user needs at scale, faster than ever before.",
    author: {
      name: "Harry Tormey",
      title: "CTO, Samsung Food",
      avatar: "/images/people/jessewalker.webp",
    },
    logo: <img src="/images/logos/starva.svg" alt="Samsung Food" className="h-8 w-auto mx-auto mb-2" />,
  },
];