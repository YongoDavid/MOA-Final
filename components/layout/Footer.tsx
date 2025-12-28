import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Linkedin } from 'lucide-react';
import { siteContent } from '../data/content';

export default function Footer() {
  const { organization } = siteContent;

  return (
    <footer className="bg-[#0a0e12] text-white border-t border-[#d4a574]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">MM</span>
              </div>
              <div>
                <div className="font-bold text-lg">Moses Mentoring</div>
                <div className="text-xs text-gray-400">Foundation</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {organization.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#d4a574]">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Programs', 'Get Involved', 'Contact'].map((link) => (
                <li key={link}>
                  <Link
                    href={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-400 hover:text-[#d4a574] transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#d4a574]">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  {organization.address.street}, {organization.address.city}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#d4a574] flex-shrink-0" />
                <a href={`mailto:${organization.contact.email}`} className="text-gray-400 hover:text-[#d4a574] transition-colors">
                  {organization.contact.email}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#d4a574] flex-shrink-0" />
                <span className="text-gray-400">{organization.contact.phone}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#d4a574]">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href={`https://instagram.com/${organization.social.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#1a1f26] rounded-full flex items-center justify-center hover:bg-[#d4a574] transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`https://linkedin.com/company/${organization.social.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#1a1f26] rounded-full flex items-center justify-center hover:bg-[#d4a574] transition-all"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#d4a574]/10 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} {organization.shortName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}