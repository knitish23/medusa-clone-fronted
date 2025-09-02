import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">MEDUSA STORE</h3>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-medium text-gray-800 mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-800 transition-colors">Clothing</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Hoodies</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Audio</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Furniture</a></li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-medium text-gray-800 mb-4">Collections</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-800 transition-colors">Latest Drops</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Weekly Picks</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Sale</a></li>
            </ul>
          </div>

          {/* Medusa */}
          <div>
            <h4 className="font-medium text-gray-800 mb-4">Medusa</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-800 transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Source code</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            © 2025 Medusa Store. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Powered by</span>
            <div className="flex items-center gap-2">
              {/* Medusa Icon */}
              <div className="w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">M</span>
              </div>
              <span>&</span>
              {/* Next.js Icon */}
              <div className="w-5 h-5 bg-black rounded flex items-center justify-center">
                <span className="text-xs text-white font-bold">N</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;