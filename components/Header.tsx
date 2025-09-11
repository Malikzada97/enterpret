import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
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
  RightArrowIcon,
  UnifiedFeedbackIcon,
  KnowledgeGraphIcon,
  InsightsIcon,
  SyncedUsersIcon,
  WisdomIcon,
  CloseLoopIcon,
  QualityMonitorIcon
} from './icons/Icons';

const navLinks = [
  {
    name: 'Product',
    href: '/product',
    dropdown: {
      sections: [
        {
          items: [
            { title: 'Unified Feedback Repository', description: 'Eliminate data silos to get a unified source of truth', href: '#', icon: <UnifiedFeedbackIcon /> },
            { title: 'Customer Knowledge Graph', description: 'Custom Taxonomy for deeper insights', href: '#', icon: <KnowledgeGraphIcon /> },
            { title: 'Insights', description: 'Get credible and and actionable insights quickly', href: '#', icon: <InsightsIcon /> },
            { title: 'Synced Users and Accounts', description: 'Connect feedback to revenue', href: '#', icon: <SyncedUsersIcon /> },
            { title: 'Integrations', description: 'Connect to any app containing customer feedback', href: '#', icon: <IntegrationsIcon /> },
            { title: 'Wisdom', description: 'The copilot for instant customer insights', href: '#', icon: <WisdomIcon /> },
            { title: 'Close the Loop', description: 'Take action to drive product outcomes', href: '#', icon: <CloseLoopIcon /> },
            { title: 'Quality Monitor Agent', description: 'Catch issues early—avoid crises entirely', href: '#', icon: <QualityMonitorIcon /> },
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
  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
    {dropdown.sections.map((section: any, index: number) => (
      <div key={index} className="contents">
        {section.items.map((item: any) => (
          <a key={item.title} href={item.href} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group">
            {item.icon && (
              <div className="mt-1 w-6 h-6 flex-shrink-0">{item.icon}</div>
            )}
            <div className="flex-grow">
              <p className="font-semibold text-white text-sm group-hover:text-white transition-colors">{item.title}</p>
              {item.description && (
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.description}</p>
              )}
            </div>
          </a>
        ))}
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
      <div className="sticky top-0 z-50 text-center p-2 bg-gradient-to-r from-purple-600 to-pink-500 text-sm font-medium">
        New: Our first AI agent that detects, analyzes and alerts you on emerging issues - 24/7. <a href="#" className="underline">Learn more! →</a>
      </div>
      <header className={`sticky top-12 z-40 w-full transition-all duration-300 ${isScrolled ? 'bg-[#04040F]/90 backdrop-blur-md border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-6 flex justify-between items-center">
          
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center">
              <img src="/images/logos/logo.webp" alt="Enterpret" className="h-8 w-auto" />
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
                      className="absolute top-full left-0 mt-2 w-max max-w-4xl origin-top transition-all duration-200 ease-out"
                      style={{ opacity: 1, transform: 'scale(1)' }}
                    >
                      {/* Up Arrow - positioned under the menu item */}
                      <div className="flex justify-start ml-6 mb-0">
                        <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-[#1a1a2e]"></div>
                      </div>
                      <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg shadow-2xl p-6">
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