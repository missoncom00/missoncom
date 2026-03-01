import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { state } = useAppContext();
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: '홈', path: '/' },
    { name: '선교회 소개', path: '/about' },
    { name: '사역 안내', path: '/ministries' },
    { name: '활동내역', path: '/activities' },
    { name: '후원 안내', path: '/donation' },
    { name: '함께하는 업체 및 총회', path: '/partners' },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              {state.siteInfo.logo ? (
                <img className="h-8 w-auto" src={state.siteInfo.logo} alt={state.siteInfo.name} referrerPolicy="no-referrer" />
              ) : (
                <span className="font-bold text-xl" style={{ color: state.theme.primaryColor }}>
                  {state.siteInfo.name}
                </span>
              )}
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                style={{ '--tw-hover-text': state.theme.primaryColor } as React.CSSProperties}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
