import React from 'react';
import { CONTACT_DETAILS } from '../constants';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { ViewState } from '../types';

interface FooterProps {
  onChangeView: (view: ViewState) => void;
}

const Footer: React.FC<FooterProps> = ({ onChangeView }) => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div>
            <h2 className="text-2xl font-serif font-bold text-white mb-4">Mpumalanga</h2>
            <p className="text-gray-400 text-sm mb-6">
              The Mpumalanga Tourism and Parks Agency (MTPA) is entrusted with the mandate of fostering sustainable employment and inclusive economic growth through tourism.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-gold"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-gold"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-gold"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-brand-gold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><button onClick={() => onChangeView('about')} className="hover:text-white text-left">About MTPA</button></li>
              <li><button onClick={() => onChangeView('tenders')} className="hover:text-white text-left">Tenders & Vacancies</button></li>
              <li><button onClick={() => onChangeView('guides')} className="hover:text-white text-left">Tour Guide Registration</button></li>
              <li><button onClick={() => onChangeView('events')} className="hover:text-white text-left">Events Calendar</button></li>
              <li><button onClick={() => onChangeView('media')} className="hover:text-white text-left">Media Centre</button></li>
            </ul>
          </div>

          {/* Reserves */}
          <div>
            <h3 className="text-lg font-bold text-brand-gold mb-4">Popular Reserves</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><button onClick={() => onChangeView('reserves')} className="hover:text-white text-left">Blyde River Canyon</button></li>
              <li><button onClick={() => onChangeView('reserves')} className="hover:text-white text-left">Manyeleti</button></li>
              <li><button onClick={() => onChangeView('reserves')} className="hover:text-white text-left">Songimvelo</button></li>
              <li><button onClick={() => onChangeView('reserves')} className="hover:text-white text-left">Loskop Dam</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-brand-gold mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-brand-green flex-shrink-0" />
                <span>{CONTACT_DETAILS.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-brand-green flex-shrink-0" />
                <span>{CONTACT_DETAILS.phone}</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-brand-green flex-shrink-0" />
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="hover:text-white">{CONTACT_DETAILS.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Mpumalanga Tourism and Parks Agency. All rights reserved. 
            <span className="hidden sm:inline mx-2">|</span> 
            <span className="block sm:inline mt-1 sm:mt-0">Crafted by Afritechs Hub Pty Ltd</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;