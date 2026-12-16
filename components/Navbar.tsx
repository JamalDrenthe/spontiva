import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, LayoutDashboard, Sparkles } from 'lucide-react';
import { PageView } from '../types';
import { useAuth } from '../AuthContext';


interface NavbarProps {
  currentPage?: PageView;
  onNavigate: (page: PageView) => void;
  onSectionClick: (id: string) => void;
  onOpenAuth: (mode: 'login' | 'register' | 'demo') => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  currentPage = 'home',
  onNavigate, 
  onSectionClick, 
  onOpenAuth 
}) => {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentUser, logout, isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('#')) {
      onSectionClick(href.substring(1));
    }
  };

  const handleLogoClick = () => {
    setIsOpen(false);
    onNavigate('home');
  };

  const menuItems = [
    { label: 'Home', action: () => onNavigate('home'), active: currentPage === 'home' },
    { label: 'Diensten', action: () => handleNavClick('#diensten'), active: false },
    { label: 'Hoe het werkt', action: () => handleNavClick('#werkwijze'), active: false },
    { label: 'Kosten', action: () => handleNavClick('#kosten'), active: false },
    { label: 'Over ons', action: () => onNavigate('about'), active: currentPage === 'about' },
    { label: 'Contact', action: () => onNavigate('contact'), active: currentPage === 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/60 shadow-sm' 
        : 'bg-white/50 backdrop-blur-sm border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <button type="button" className="flex-shrink-0 flex items-center cursor-pointer group" onClick={handleLogoClick}>
            <img 
              src="/spontiva-full-logo.svg" 
              alt="Spontiva - TIME GAP CASHFLOW" 
              className="h-8 sm:h-10 w-auto transition-transform group-hover:scale-105"
            />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700 transition-colors"
            aria-label="Menu"
            aria-expanded={isOpen}
            aria-controls="spontiva-navigation"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="spontiva-navigation" className="bg-white border-b border-slate-100 absolute w-full shadow-xl max-h-[calc(100dvh-5rem)] overflow-y-auto md:right-8 md:w-80 md:border md:rounded-b-2xl">
          <div className="px-4 pt-2 pb-6 space-y-1.5">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setIsOpen(false);
                  item.action();
                }}
                className={`block w-full text-left px-3 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                  item.active 
                    ? 'text-teal-700 bg-teal-50 font-bold'
                    : 'text-slate-600 hover:text-teal-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-slate-100 space-y-2">
              {currentUser ? (
                <>
                  <button 
                    onClick={() => {
                      setIsOpen(false);
                      onNavigate('dashboard');
                    }}
                    className="w-full text-center bg-teal-600 text-white px-4 py-2.5 rounded-xl font-bold flex items-center justify-center space-x-2 shadow-md"
                  >
                    <LayoutDashboard size={16} />
                    <span>Naar Dashboard</span>
                    {isAdmin && <span className="rounded-full bg-purple-700 px-1.5 py-0.5 text-[10px] text-white">Admin</span>}
                  </button>
                  <button 
                    onClick={() => {
                      setIsOpen(false);
                      logout();
                    }}
                    className="w-full text-center text-rose-600 py-2 text-xs font-semibold"
                  >
                    Uitloggen
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenAuth('login');
                    }}
                    className="text-center py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                  >
                    Inloggen
                  </button>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenAuth('register');
                    }}
                    className="text-center py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold"
                  >
                    Registreren
                  </button>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenAuth('demo');
                    }}
                    className="col-span-2 text-center py-2 bg-teal-50 text-teal-800 border border-teal-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-1"
                  >
                    <Sparkles size={13} className="text-teal-600" />
                    <span>Demo Accounts voor normale gebruikers</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;