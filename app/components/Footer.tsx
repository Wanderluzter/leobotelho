'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Year / Copyright */}
          <div className="text-gray-500 text-sm">
            © 2026 Wanderlust. All rights reserved.
          </div>

          {/* Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-400 hover:text-white transition-colors p-2"
            aria-label="Toggle footer"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            )}
          </button>
        </div>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="pb-4 pt-2 border-t border-gray-800">
            <div>
              <h3 className="text-white font-semibold mb-3">Connect</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Twitter
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  GitHub
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  LinkedIn
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  YouTube
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
