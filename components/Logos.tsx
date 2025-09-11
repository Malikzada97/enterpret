import React from 'react';

const logos = [
  { name: 'Canva', src: '/images/logos/canva.svg', alt: 'Canva' },
  { name: 'Strava', src: '/images/logos/starva.svg', alt: 'Strava' },
  { name: 'Perplexity', src: '/images/logos/perplexity.svg', alt: 'Perplexity' },
  { name: 'Notion', src: '/images/logos/notion.svg', alt: 'Notion' },
  { name: 'Hinge', src: '/images/logos/hinge.svg', alt: 'Hinge' },
  { name: 'Vimeo', src: '/images/logos/vimeo.svg', alt: 'Vimeo' },
  { name: 'Nextdoor', src: '/images/logos/nextdoor.svg', alt: 'Nextdoor' },
  { name: 'Atlassian', src: '/images/logos/atlassian.svg', alt: 'Atlassian' },
  { name: 'Webflow', src: '/images/logos/webflow.svg', alt: 'Webflow' },
  { name: 'Quizlet', src: '/images/logos/quizlet.svg', alt: 'Quizlet' },
  { name: 'Monday', src: '/images/logos/monday.svg', alt: 'Monday.com' },
  { name: 'Linear', src: '/images/logos/linear.svg', alt: 'Linear' },
  { name: 'Apollo', src: '/images/logos/appoloai.svg', alt: 'Apollo' },
  { name: 'Descript', src: '/images/logos/descript.svg', alt: 'Descript' },
  { name: 'The Farmer\'s Dog', src: '/images/logos/thefarmer.svg', alt: 'The Farmer\'s Dog' }
];

const Logos: React.FC = () => {
  return (
    <div className="py-8 bg-gradient-to-r from-indigo-300 via-purple-400 to-rose-300">
      <div className="container mx-auto px-6 text-center">
        <p className="text-white/80 mb-6 text-lg">
          Redefining how the best companies build with feedback
        </p>
        <div className="grid grid-cols-5 gap-x-6 gap-y-8 items-center justify-items-center">
          {logos.map((logo, index) => (
            <div key={index} className="h-16 flex justify-center items-center opacity-90 hover:opacity-100 transition-opacity">
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className="h-16 w-auto max-w-[160px] object-contain filter brightness-0 invert drop-shadow-lg"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Logos;