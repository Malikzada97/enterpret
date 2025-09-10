import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EnterpretLogo, PlayIcon, CheckCircleIcon, PlusCircleIcon, MinusCircleIcon } from '../components/icons/Icons';
import Logos from '../components/Logos';
import Footer from '../components/Footer';

const faqData = [
    {
        question: 'Which function at an organization gets the most value from Enterpret?',
        answer: (
            <>
                Enterpret helps product, leadership, voice of customer and customer experience teams. Learn more about our solutions for these teams:
                <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-400">
                    <li><a href="#" className="text-purple-400 underline hover:text-purple-300 break-all">https://www.enterpret.com/solutions/product</a></li>
                    <li><a href="#" className="text-purple-400 underline hover:text-purple-300 break-all">https://www.enterpret.com/solutions/voice-of-customer</a></li>
                    <li><a href="#" className="text-purple-400 underline hover:text-purple-300 break-all">https://www.enterpret.com/solutions/customer-experience</a></li>
                    <li><a href="#" className="text-purple-400 underline hover:text-purple-300 break-all">https://www.enterpret.com/solutions/leadership</a></li>
                </ol>
            </>
        ),
    },
    {
        question: 'How much monthly feedback should I have to get value from Enterpret?',
        answer: 'Enterpret is designed to scale with your feedback volume. While you can get value from a few hundred pieces of feedback a month, the platform truly shines when you have thousands or more, as it helps you see trends and patterns you would otherwise miss.',
    },
    {
        question: 'Does Enterpret work well for technical products?',
        answer: 'Yes, Enterpret is adept at handling feedback for technical products. Our AI can understand jargon, code snippets, and complex technical issues mentioned in feedback from sources like developer forums, GitHub, and technical support tickets.',
    },
    {
        question: 'What can I use Enterpret for?',
        answer: 'You can use Enterpret to unify feedback from all channels, identify top customer issues and requests, track trends in feedback over time, validate your product roadmap, and ultimately build a more customer-centric product.',
    },
];

const FormInput: React.FC<{id: string; label: string; type?: string; required?: boolean}> = ({ id, label, type="text", required=false}) => (
    <div>
        <label htmlFor={id} className="text-sm font-medium text-gray-300">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input type={type} id={id} name={id} required={required} className="mt-1.5 block w-full bg-transparent border border-gray-700 rounded-md py-2.5 px-4 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500" />
    </div>
);


const BookADemoPage: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="bg-[#04040F] text-gray-200 font-sans">
             <div className="text-center p-2 bg-gradient-to-r from-purple-600 to-pink-500 text-sm font-medium">
                New: Our first AI agent that detects, analyzes and alerts you on emerging issues - 24/7. <a href="#" className="underline">Learn more! →</a>
                <button className="float-right mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            
            <header className="container mx-auto px-6 py-8">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
                    <EnterpretLogo />
                    <span className="font-semibold">Enterpret</span>
                </Link>
            </header>
            
            <main className="container mx-auto px-6 py-12">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Column */}
                    <div className="space-y-10">
                        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">See Enterpret in action</h1>
                        <div className="relative">
                            <img src="https://assets-global.website-files.com/64552562479e43697a85a4f1/660c5a3b37a5146c85521b4a_Group%201000007128.webp" alt="Enterpret Product Tour" className="rounded-lg border border-gray-800" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button className="flex items-center gap-2 px-6 py-3 border border-gray-600 rounded-full bg-black/50 backdrop-blur-sm hover:bg-white hover:text-black transition-colors">
                                    Product Tour <PlayIcon />
                                </button>
                            </div>
                        </div>
                        <ul className="space-y-4 text-lg">
                            <li className="flex items-start gap-3"><span className="flex-shrink-0 pt-1"><CheckCircleIcon/></span>Unify feedback from all customer channels</li>
                            <li className="flex items-start gap-3"><span className="flex-shrink-0 pt-1"><CheckCircleIcon/></span>Customer-specific AI models for analyzing feedback</li>
                            <li className="flex items-start gap-3"><span className="flex-shrink-0 pt-1"><CheckCircleIcon/></span>Automatically categorized feedback, refreshed weekly</li>
                            <li className="flex items-start gap-3"><span className="flex-shrink-0 pt-1"><CheckCircleIcon/></span>Get alerts on emerging customer needs before it's too late</li>
                            <li className="flex items-start gap-3"><span className="flex-shrink-0 pt-1"><CheckCircleIcon/></span>Align on customer insights via dashboards and reporting</li>
                        </ul>
                    </div>
                    {/* Right Column */}
                    <div className="relative p-8 border border-gray-800 rounded-xl bg-[#0B0A12]/80">
                         <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-t-xl"></div>
                        <h2 className="text-3xl font-bold mb-8">Get started with Enterpret</h2>
                        <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                            <FormInput id="first-name" label="First Name" required />
                            <FormInput id="last-name" label="Last Name" required />
                            <FormInput id="work-email" label="Work Email" type="email" required />
                            <FormInput id="company-name" label="Company Name" required />
                            <div>
                                <label htmlFor="how-did-you-hear" className="text-sm font-medium text-gray-300">
                                    How did you hear about us? (optional)
                                </label>
                                <textarea id="how-did-you-hear" name="how-did-you-hear" rows={3} className="mt-1.5 block w-full bg-transparent border border-gray-700 rounded-md py-2.5 px-4 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500"></textarea>
                            </div>
                            <button type="submit" className="w-full text-center px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors font-semibold">
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <Logos />

            <section className="py-20">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Question</h2>
                    <div className="space-y-4">
                        {faqData.map((faq, index) => (
                            <div key={index} className="bg-[#0B0A12]/80 border border-gray-800 rounded-lg p-6">
                                <button onClick={() => toggleFaq(index)} className="w-full flex justify-between items-center text-left text-lg font-semibold">
                                    <span>{faq.question}</span>
                                    {openFaq === index ? <MinusCircleIcon /> : <PlusCircleIcon />}
                                </button>
                                {openFaq === index && (
                                    <div className="mt-4 text-gray-400">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            <Footer />
        </div>
    );
};

export default BookADemoPage;