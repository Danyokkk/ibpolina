
import React from 'react';
import { Page } from '../App';
import { LogoIcon } from './IconComponents';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavLink: React.FC<{
  page: Page;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  children: React.ReactNode;
}> = ({ page, currentPage, setCurrentPage, children }) => {
  const isActive = currentPage === page;
  return (
    <button
      onClick={() => setCurrentPage(page)}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'text-white bg-indigo-600'
          : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
      }`}
    >
      {children}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <LogoIcon className="h-8 w-8 text-indigo-600" />
            <span className="text-xl font-bold text-slate-800">IB Mastery Hub</span>
          </div>
          <nav className="hidden md:flex items-center space-x-2">
            <NavLink page="home" currentPage={currentPage} setCurrentPage={setCurrentPage}>Home</NavLink>
            <NavLink page="how" currentPage={currentPage} setCurrentPage={setCurrentPage}>How It Works</NavLink>
            <NavLink page="features" currentPage={currentPage} setCurrentPage={setCurrentPage}>Features</NavLink>
            <NavLink page="why" currentPage={currentPage} setCurrentPage={setCurrentPage}>Why Us?</NavLink>
            <NavLink page="blog" currentPage={currentPage} setCurrentPage={setCurrentPage}>Blog</NavLink>
            <NavLink page="contact" currentPage={currentPage} setCurrentPage={setCurrentPage}>Contact</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
