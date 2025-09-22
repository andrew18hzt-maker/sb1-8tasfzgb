import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-2">Josh Settles</h3>
              <p className="text-gray-300">Hinge Realty Group</p>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Your trusted real estate partner in Shelbyville, KY and the greater Louisville area. 
              Specializing in luxury homes and providing exceptional service with local expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.987 11.988 11.987s11.987-5.366 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.297-.878-.807-1.297-1.958-1.297-3.256 0-1.297.49-2.448 1.297-3.326.807-.878 1.958-1.297 3.256-1.297s2.448.49 3.326 1.297c.878.807 1.297 1.958 1.297 3.256 0 1.297-.49 2.448-1.297 3.326-.807.878-1.958 1.297-3.256 1.297zm7.081 0c-1.297 0-2.448-.49-3.326-1.297-.878-.807-1.297-1.958-1.297-3.256 0-1.297.49-2.448 1.297-3.326.807-.878 1.958-1.297 3.256-1.297s2.448.49 3.326 1.297c.878.807 1.297 1.958 1.297 3.256 0 1.297-.49 2.448-1.297 3.326-.807.878-1.958 1.297-3.256 1.297z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/listings" className="text-gray-300 hover:text-white transition-colors">Homes for Sale</Link></li>
              <li><Link to="/communities" className="text-gray-300 hover:text-white transition-colors">Neighborhoods</Link></li>
              <li><Link to="/services/buyers" className="text-gray-300 hover:text-white transition-colors">Buyer Services</Link></li>
              <li><Link to="/services/sellers" className="text-gray-300 hover:text-white transition-colors">Seller Services</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Market Insights</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <PhoneIcon className="h-5 w-5 mr-2 text-gray-400" />
                <a href="tel:+15025550123" className="text-gray-300 hover:text-white transition-colors">
                  (502) 555-0123
                </a>
              </li>
              <li className="flex items-center">
                <EnvelopeIcon className="h-5 w-5 mr-2 text-gray-400" />
                <a href="mailto:josh@settlesrealty.com" className="text-gray-300 hover:text-white transition-colors">
                  josh@settlesrealty.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPinIcon className="h-5 w-5 mr-2 mt-1 text-gray-400" />
                <address className="text-gray-300 not-italic">
                  706 Main Street<br />
                  Shelbyville, KY 40065
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Josh Settles - Hinge Realty Group. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;