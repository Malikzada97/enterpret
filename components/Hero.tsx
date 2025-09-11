
import React from 'react';
import { Link } from 'react-router-dom';
import { PlayIcon } from './icons/Icons';

const Hero: React.FC = () => {
  return (
    <section className="text-center pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Customer Feedback is Everywhere
          <br />
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Customer Intelligence is here.
          </span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-10">
          The leading AI platform that unifies all feedback with business context—turning intelligence into customer love.
        </p>
        <div className="flex justify-center items-center gap-4">
          <Link to="/book-a-demo" className="px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors">
            Book a Demo
          </Link>
          <button className="flex items-center gap-2 px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors">
            Take Product Tour <PlayIcon />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;