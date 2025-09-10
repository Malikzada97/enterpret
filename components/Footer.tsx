import React from 'react';
import { Link } from 'react-router-dom';
import { EnterpretLogo, LinkedInIcon, TwitterIcon, YouTubeIcon } from './icons/Icons';
import { G2Logo } from './icons/Logos';

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <li>
    <a href={href} className="text-gray-400 hover:text-white transition-colors">{children}</a>
  </li>
);

const Footer: React.FC = () => {
  return (
    <footer className="py-16 bg-[#0B0A12]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold mb-4">
              <EnterpretLogo />
              <span className="font-semibold">Enterpret</span>
            </Link>
            <p className="text-gray-400 mb-6">Bridging the gap between customers and builders.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white"><LinkedInIcon /></a>
              <a href="#" className="text-gray-400 hover:text-white"><TwitterIcon /></a>
              <a href="#" className="text-gray-400 hover:text-white"><YouTubeIcon /></a>
              <a href="#" className="text-gray-400 hover:text-white"><G2Logo /></a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Press</FooterLink>
              <FooterLink href="#">Contact Us</FooterLink>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link to="/product" className="text-gray-400 hover:text-white transition-colors">Changelog</Link></li>
              <li><Link to="/product" className="text-gray-400 hover:text-white transition-colors">Integrations</Link></li>
              <li><Link to="/product" className="text-gray-400 hover:text-white transition-colors">Product Tour</Link></li>
              <FooterLink href="#">Status Page</FooterLink>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><Link to="/resources" className="text-gray-400 hover:text-white transition-colors">Templates</Link></li>
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Security</FooterLink>
              <FooterLink href="#">Commitment to Privacy</FooterLink>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Enterpret Inc.
        </div>
      </div>
    </footer>
  );
};

export default Footer;