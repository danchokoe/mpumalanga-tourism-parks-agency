import React, { useState } from 'react';
import { ViewState } from '../types';
import { Menu, X, Sun, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Main Navigation (Big bar)
  const mainNavItems: { label: string; id: ViewState }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Uniquely Mpumalanga', id: 'about' },
    { label: 'Places to Go', id: 'reserves' },
    { label: 'Things to Do', id: 'activities' },
    { label: 'Plan Your Trip', id: 'guides' },
  ];

  // Top Utility Bar Navigation
  const utilityNavItems: { label: string; id: ViewState }[] = [
    { label: 'Our Provincial Parks', id: 'reserves' },
    { label: 'Corporate Information', id: 'corporate' },
    { label: 'Conventions Bureau', id: 'conventions' },
    { label: 'Get Listed', id: 'get-listed' },
    { label: 'Press & Media', id: 'media' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Tariffs', id: 'tariffs' },
    { label: 'Contact Us', id: 'contact' },
  ];

  const handleNavClick = (id: ViewState) => {
    onChangeView(id);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col sticky top-0 z-50 font-sans">
      {/* Top Utility Bar */}
      <div className="bg-brand-green text-white py-2 px-4 hidden lg:block border-b border-green-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[11px] font-medium tracking-wide">
          <div className="flex space-x-6">
            {utilityNavItems.map((item) => (
               <button 
                  key={item.label}
                  onClick={() => handleNavClick(item.id)}
                  className={`hover:text-brand-gold transition-colors uppercase ${currentView === item.id ? 'text-brand-gold font-bold' : 'text-gray-200'}`}
               >
                 {item.label}
               </button>
            ))}
          </div>
          <div className="flex space-x-3 opacity-80">
             <a href="#" className="hover:text-brand-gold transition-colors"><Facebook className="h-3.5 w-3.5" /></a>
             <a href="#" className="hover:text-brand-gold transition-colors"><Twitter className="h-3.5 w-3.5" /></a>
             <a href="#" className="hover:text-brand-gold transition-colors"><Instagram className="h-3.5 w-3.5" /></a>
             <a href="#" className="hover:text-brand-gold transition-colors"><Youtube className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo Area */}
            <div className="flex items-center cursor-pointer group" onClick={() => handleNavClick('home')}>
              <div className="flex-shrink-0 flex items-center gap-3">
                  <div className="bg-brand-gold p-2 rounded-full shadow-lg group-hover:bg-brand-green transition-colors duration-300">
                      <Sun className="h-6 w-6 text-white" />
                  </div>
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-2xl text-brand-green leading-none tracking-tight">Mpumalanga</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium mt-1">Tourism & Parks Agency</span>
                </div>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {mainNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-md text-sm font-bold uppercase tracking-wide transition-all duration-300 relative group ${
                    currentView === item.id
                      ? 'text-brand-green'
                      : 'text-gray-600 hover:text-brand-green'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-brand-gold transition-all duration-300 ${currentView === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></span>
                </button>
              ))}
              <div className="pl-4 ml-2">
                <button 
                    onClick={() => handleNavClick('reserves')}
                    className="bg-red-700 hover:bg-red-800 text-white px-6 py-2.5 rounded text-sm font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  Book Now
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-brand-green hover:bg-gray-100 focus:outline-none"
              >
                {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 max-h-[80vh] overflow-y-auto">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 pt-4 pb-2">Main Menu</div>
              {mainNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium ${
                    currentView === item.id
                      ? 'bg-green-50 text-brand-green border-l-4 border-brand-green'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="border-t border-gray-100 my-4"></div>
              
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 pt-2 pb-2">Quick Links</div>
              {utilityNavItems.map((item) => (
                <button
                  key={`util-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-2 text-sm text-gray-500 hover:text-brand-green hover:bg-gray-50`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 mt-4 border-t border-gray-100">
                <button 
                    onClick={() => handleNavClick('reserves')}
                    className="w-full text-center bg-red-700 text-white px-3 py-3 rounded-lg font-bold shadow-md uppercase tracking-wider">
                  Book Your Stay
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navigation;