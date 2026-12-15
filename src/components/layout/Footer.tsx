import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-slate-900">[YOUR AGENCY NAME]</span>
            </div>
            <p className="text-sm text-slate-600">
              Business systems that run themselves — so your business runs better.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/homepage#services" className="hover:text-slate-900">Business Process Automation</Link></li>
              <li><Link to="/homepage#services" className="hover:text-slate-900">Business Intelligence</Link></li>
              <li><Link to="/homepage#services" className="hover:text-slate-900">Digital Measurement</Link></li>
              <li><Link to="/homepage#services" className="hover:text-slate-900">Websites & Infrastructure</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/aboutme" className="hover:text-slate-900">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900">Contact</Link></li>
              <li><Link to="/progress" className="hover:text-slate-900">Our Work</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Get Started</h3>
            <p className="text-sm text-slate-600 mb-4">
              Ready to systematize your business operations?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Book a systems review
            </Link>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} [YOUR AGENCY NAME]. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link to="/homepage" className="hover:text-slate-900">Privacy Policy</Link>
            <Link to="/homepage" className="hover:text-slate-900">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};