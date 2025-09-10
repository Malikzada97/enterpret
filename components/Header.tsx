import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  EnterpretLogo, 
  ChevronDown, 
  PlatformIcon,
  AggregateIcon,
  AnalyzeIcon,
  CopilotIcon,
  ActIcon,
  IntegrationsIcon,
  ChangelogIcon,
  ProductTeamIcon,
  SupportTeamIcon,
  ResearchTeamIcon,
  VoCTeamIcon,
  BlogIcon,
  TemplatesIcon,
  RightArrowIcon
} from './icons/Icons';

const navLinks = [
  {
    name: 'Product',
    href: '/product',
    dropdown: {
      sections: [
        {
          heading: 'PRODUCT FEATURES',
          items: [
            { title: 'Platform Overview', description: 'One unified view of your customers', href: '#', icon: <PlatformIcon /> },
            { title: 'Aggregate', description: 'Every voice, heard', href: '#', icon: <AggregateIcon /> },
            { title: 'Analyze', description: 'Know, don’t guess', href: '#', icon: <AnalyzeIcon /> },
            { title: 'Copilot', description: 'Chat your way to instant insights', href: '#', icon: <CopilotIcon /> },
            { title: 'Act', description: 'Drive action with confidence', href: '#', icon: <ActIcon /> },
          ],
        },
        {
          heading: 'MORE',
          items: [
            { title: 'Integrations', description: 'Connect to all your feedback channels', href: '#', icon: <IntegrationsIcon /> },
            { title: 'Changelog', description: 'See what’s new in Enterpret', href: '#', icon: <ChangelogIcon /> },
          ],
        }
      ]
    }
  },
  {
    name: 'Customers',
    href: '/customers',
    dropdown: {
      sections: [
        {
          items: [
            { title: 'Canva', href: '#' },
            { title: 'Notion', href: '#' },
            { title: 'Apollo', href: '#' },
            { title: 'Figma', href: '#' },
            { title: 'The Browser Company', href: '#' },
            { title: 'All Customer Stories', href: '#', hasArrow: true, isFooterLink: true },
          ],
        }
      ]
    }
  },
  {
    name: 'Solutions',
    href: '/solutions',
    dropdown: {
      sections: [
        {
          heading: 'BY ROLE',
          items: [
            { title: 'Product', description: 'Build products people love', href: '#', icon: <ProductTeamIcon /> },
            { title: 'Support', description: 'Improve customer satisfaction', href: '#', icon: <SupportTeamIcon /> },
            { title: 'Research & Insights', description: 'Democratize access to insights', href: '#', icon: <ResearchTeamIcon /> },
            { title: 'Voice of Customer', description: 'Run a best-in-class VoC program', href: '#', icon: <VoCTeamIcon /> },
          ],
        }
      ]
    }
  },
  {
    name: 'Resources',
    href: '/resources',
    dropdown: {
      sections: [
        {
          items: [
            { title: 'Blog', description: 'The latest news from Enterpret', href: '#', icon: <BlogIcon /> },
            { title: 'Templates', description: 'Best practices for product, support & more', href: '#', icon: <TemplatesIcon /> },
          ],
        }
      ]
    }
  },
];

const DropdownContent: React.FC<{ dropdown: any }> = ({ dropdown }) => (
  <div className={`grid ${dropdown.sections.length > 1 ? 'grid-cols-2 gap-x-12' : 'grid-cols-1'} `}>
    {dropdown.sections.map((section: any, index: number) => (
      <div key={index} className="flex flex-col">
        {section.heading && <h3 className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-4">{section.heading}</h3>}
        <ul className="flex flex-col gap-1">
          {section.items.map((item: any) => (
            <li key={item.title} className={item.isFooterLink ? 'mt-2 pt-2 border-t border-gray-800' : ''}>
              <a href={item.href} className={`flex ${item.description ? 'items-start' : 'items-center'} gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors`}>
                {item.icon && (
                  <div className="text-purple-400 mt-1 w-5 h-5 flex-shrink-0">{item.icon}</div>
                )}
                <div className="flex-grow">
                  <p className="font-semibold text-white">{item.title}</p>
                  {item.description && (
                    <p className="text-sm text-gray-400">{item.description}</p>
                  )}
                </div>
                {item.hasArrow && <div className="text-gray-400"><RightArrowIcon /></div>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="text-center p-2 bg-gradient-to-r from-purple-600 to-pink-500 text-sm font-medium">
        New: Our first AI agent that detects, analyzes and alerts you on emerging issues - 24/7. <a href="#" className="underline">Learn more! →</a>
      </div>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#04040F]/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-6 flex justify-between items-center">
          
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
              <EnterpretLogo />
              <span className="font-semibold">Enterpret</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex flex-1 justify-center" onMouseLeave={() => setActiveDropdown(null)}>
            <ul className="flex items-center gap-12 text-base">
              {navLinks.map((link) => (
                <li
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.name)}
                >
                  <Link to={link.href} className="flex items-center gap-1 text-white hover:text-gray-300 transition-colors py-2">
                    {link.name}
                    {link.dropdown && <ChevronDown />}
                  </Link>
                  {activeDropdown === link.name && link.dropdown && (
                    <div 
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-max max-w-2xl origin-top transition-all duration-200 ease-out"
                      style={{ opacity: 1, transform: 'scale(1)' }}
                    >
                      <div className="bg-[#0B0A12]/90 backdrop-blur-lg border border-gray-800 rounded-xl shadow-2xl p-6">
                        <DropdownContent dropdown={link.dropdown} />
                      </div>
                    </div>
                  )}
                </li>
              ))}
               <li>
                <Link to="/pricing" className="flex items-center gap-1 text-white hover:text-gray-300 transition-colors py-2">
                    Pricing
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex-1 flex justify-end">
            <div className="flex items-center gap-4 text-base">
              <Link to="/signin" className="text-white hover:text-gray-300 transition-colors">Sign In</Link>
              <Link to="/book-a-demo" className="p-px rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-shadow">
                <span className="block px-5 py-2 rounded-full bg-[#04040F] hover:bg-transparent transition-colors duration-200">
                  Book a Demo
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;