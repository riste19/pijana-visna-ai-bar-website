import React, { useState } from 'react';
import { Menu, X, Wine } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Дома', href: '#home' },
    { name: 'Вишновка', href: '#menu' },
    { name: 'Резервација', href: '#reservations' },
    { name: 'Пијана Мисла', href: '#toast' },
    { name: 'Легенда', href: '#atmosphere' },
    { name: 'Контакт', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-50 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={() => window.location.hash = '#home'}>
            <Wine className="h-8 w-8 text-cherry-bright group-hover:rotate-12 transition-transform duration-300" />
            <div className="flex flex-col">
              <span className="font-sc text-2xl font-bold tracking-widest text-white leading-none">
                ПИЈАНА
              </span>
              <span className="font-sc text-2xl font-bold tracking-widest text-cherry-bright leading-none">
                ВИШНА
              </span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-cherry-bright text-white px-1 py-2 text-sm font-bold font-sc tracking-[0.15em] transition-colors duration-300 uppercase border-b-2 border-transparent hover:border-cherry-bright"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-transparent inline-flex items-center justify-center p-2 rounded-none text-white hover:text-cherry-bright focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-8 w-8" /> : <Menu className="block h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cherry-black border-b border-cherry-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-cherry-bright hover:bg-cherry-900 block px-3 py-4 text-center font-sc text-lg tracking-widest uppercase border-b border-cherry-900/50"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;