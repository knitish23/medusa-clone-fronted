"use client";
import Link from 'next/link';
import React, { useState } from 'react';

interface HeaderProps {
  cartItemCount?: number;
}

const Header = ({ cartItemCount = 0 }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex justify-between items-center">
          <button 
            onClick={toggleMenu}
            className="text-gray-700 hover:text-blue-600 transition-colors p-2"
          >
            Menu
          </button>
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800 tracking-wide">
            MEDUSA STORE
          </h1>
          <div className="flex items-center gap-4 md:gap-6">
            <button className="text-gray-700 hover:text-blue-600 transition-colors p-2">
              Search
            </button>
            <button className="text-gray-700 hover:text-blue-600 transition-colors p-2">
              Account
            </button>
            <button className="text-gray-700 hover:text-blue-600 transition-colors p-2">
              Cart ({cartItemCount})
            </button>
          </div>
        </div>
      </header>

      {/* Menu overlay and sidebar */}
      {isMenuOpen && (
        <>
          {/* Background overlay */}
          <div 
            className="fixed inset-0 z-40  bg-opacity-50"
            onClick={closeMenu}
          ></div>
          
          {/* Sliding menu */}
          <div className="fixed top-0 left-0 z-50 h-full w-sm bg-gray-100 shadow-xl transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Menu header */}
              <div className="border-b border-gray-200 py-3">
                <div className="px-6 flex justify-between items-center">
                  <button 
                    onClick={closeMenu}
                    className="text-gray-700 hover:text-blue-600 transition-colors p-2 text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              {/* Menu items */}
              <nav className="flex-1 py-8">
                <div className="px-6">
                  <ul className="space-y-6">
                    <li>
                      <button 
                        onClick={closeMenu}
                        className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors w-full text-left py-2"
                      >
                         <Link href="/" className=" hover:text-blue-800">Home</Link>
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={closeMenu}
                        className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors w-full text-left py-2"
                      >
                          <Link href="/store" className=" hover:text-blue-800">Store</Link>
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={closeMenu}
                        className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors w-full text-left py-2"
                      >
                        Search
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={closeMenu}
                        className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors w-full text-left py-2"
                      >
                        Account
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={closeMenu}
                        className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors w-full text-left py-2"
                      >
                        Cart ({cartItemCount})
                      </button>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;