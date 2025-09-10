import React from 'react';
import { DescriptLogo } from './icons/Logos';

const CopilotSection: React.FC = () => {
    return (
        <section className="py-20 sm:py-24">
            <div className="container mx-auto px-6">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
                    <div className="lg:w-1/2">
                        <img src="https://assets-global.website-files.com/64552562479e43697a85a4f1/660c63e27606132034914c67_Group%201000007131.webp" alt="Copilot chat interface" className="rounded-lg shadow-2xl shadow-purple-900/30" />
                    </div>
                    <div className="lg:w-1/2 text-center lg:text-left">
                        <span className="text-sm font-bold text-purple-400 tracking-widest">COPILOT</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">Chat your way to instant insights</h2>
                        <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                            <blockquote className="text-gray-300 mb-4">
                                "Wisdom saves me hours every week. I can condense feedback with a single click, replacing the tedious process of reading through hundreds of tickets. It’s life-changing!"
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <img src="https://assets-global.website-files.com/64552562479e43697a85a4f1/654923e3ff5c138096f30a90_jill-mckinney-director-of-customer-support-at-descript.webp" alt="Jill McKinney" className="w-12 h-12 rounded-full" />
                                <div>
                                    <p className="font-semibold">Jill McKinney</p>
                                    <p className="text-sm text-gray-400">Director of Customer Support</p>
                                </div>
                                <div className="ml-auto h-6 text-gray-400"><DescriptLogo /></div>
                            </div>
                        </div>
                        <div className="mt-8 flex justify-center lg:justify-start">
                            <button className="px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors bg-gradient-to-r from-purple-600/20 to-pink-600/20">
                                How Descript connects quant & qual
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CopilotSection;