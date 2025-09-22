import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bars3Icon, XMarkIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Listings', href: '/listings' },
    { name: 'Communities', href: '/communities' },
    { name: 'About Josh', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Blog', href: '/blog' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <div className="text-2xl font-bold text-blue-800">
                Josh Settles
              </div>
              <div className="ml-2 text-sm text-gray-600">
                Hinge Realty Group
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-blue-800 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-800 hover:bg-blue-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Phone and Mobile menu button */}
          <div className="flex items-center">
            {/* Contact Info - Desktop */}
            <div className="hidden lg:flex items-center space-x-4 mr-6">
              <a
                href="mailto:josh@settlesrealty.com"
                className="flex items-center text-gray-600 hover:text-blue-800 text-sm transition-colors"
              >
                <EnvelopeIcon className="h-4 w-4 mr-1" />
                josh@settlesrealty.com
              </a>
              <div className="w-px h-4 bg-gray-300"></div>
              <a
                href="tel:+15025550123"
                className="flex items-center text-gray-600 hover:text-blue-800 text-sm font-medium transition-colors"
              >
                <PhoneIcon className="h-4 w-4 mr-1" />
                (502) 555-0123
              </a>
            </div>

            {/* Social Media Links - Desktop */}
            <div className="hidden md:flex items-center space-x-3 mr-4">
              <a
                href="https://www.facebook.com/joshsettlesrealty"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-800 transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/joshsettles"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-800 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/joshsettlesrealty"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-800 transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.987 11.988 11.987s11.987-5.366 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.297-.878-.807-1.297-1.958-1.297-3.256 0-1.297.49-2.448 1.297-3.326.807-.878 1.958-1.297 3.256-1.297s2.448.49 3.326 1.297c.878.807 1.297 1.958 1.297 3.256 0 1.297-.49 2.448-1.297 3.326-.807.878-1.958 1.297-3.256 1.297zm7.081 0c-1.297 0-2.448-.49-3.326-1.297-.878-.807-1.297-1.958-1.297-3.256 0-1.297.49-2.448 1.297-3.326.807-.878 1.958-1.297 3.256-1.297s2.448.49 3.326 1.297c.878.807 1.297 1.958 1.297 3.256 0 1.297-.49 2.448-1.297 3.326-.807.878-1.958 1.297-3.256 1.297z" clipRule="evenodd" />
                </svg>
              </a>
            </div>

            <a
              href="tel:+15025550123"
              className="sm:hidden flex items-center text-blue-800 hover:text-blue-900 font-medium mr-4"
            >
              <PhoneIcon className="h-4 w-4 mr-2" />
              (502) 555-0123
            </a>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-800 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                {isOpen ? (
                  <XMarkIcon className="block h-6 w-6" />
                ) : (
                  <Bars3Icon className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      isActive(item.href)
                        ? 'text-blue-800 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-800 hover:bg-blue-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Contact Info */}
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="px-3 py-2">
                    <div className="text-sm font-medium text-gray-900 mb-2">Contact Info</div>
                    <a
                      href="tel:+15025550123"
                      className="block px-3 py-2 rounded-md text-base text-blue-800 hover:bg-blue-50"
                    >
                      <PhoneIcon className="h-4 w-4 mr-2 inline" />
                      (502) 555-0123
                    </a>
                    <a
                      href="mailto:josh@settlesrealty.com"
                      className="block px-3 py-2 rounded-md text-base text-blue-800 hover:bg-blue-50"
                    >
                      <EnvelopeIcon className="h-4 w-4 mr-2 inline" />
                      josh@settlesrealty.com
                    </a>
                  </div>
                </div>

                {/* Mobile Social Media */}
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="px-3 py-2">
                    <div className="text-sm font-medium text-gray-900 mb-2">Follow Us</div>
                    <div className="flex space-x-4 px-3">
                      <a
                        href="https://www.facebook.com/joshsettlesrealty"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-blue-800 transition-colors"
                        aria-label="Facebook"
                      >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                        </svg>
                      </a>
                      <a
                        href="https://www.linkedin.com/in/joshsettles"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-blue-800 transition-colors"
                        aria-label="LinkedIn"
                      >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                      <a
                        href="https://www.instagram.com/joshsettlesrealty"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-blue-800 transition-colors"
                        aria-label="Instagram"
                      >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.987 11.988 11.987s11.987-5.366 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.297-.878-.807-1.297-1.958-1.297-3.256 0-1.297.49-2.448 1.297-3.326.807-.878 1.958-1.297 3.256-1.297s2.448.49 3.326 1.297c.878.807 1.297 1.958 1.297 3.256 0 1.297-.49 2.448-1.297 3.326-.807.878-1.958 1.297-3.256 1.297zm7.081 0c-1.297 0-2.448-.49-3.326-1.297-.878-.807-1.297-1.958-1.297-3.256 0-1.297.49-2.448 1.297-3.326.807-.878 1.958-1.297 3.256-1.297s2.448.49 3.326 1.297c.878.807 1.297 1.958 1.297 3.256 0 1.297-.49 2.448-1.297 3.326-.807.878-1.958 1.297-3.256 1.297z" clipRule="evenodd" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
                <a
                  href="tel:+15025550123"
                  className="hidden"
                >
                  <PhoneIcon className="h-4 w-4 mr-2 inline" />
                  (502) 555-0123
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;