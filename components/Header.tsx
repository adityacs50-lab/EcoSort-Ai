import React from 'react';
import { Leaf } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: 'how-it-works', label: 'How it Works' },
    { id: 'categories', label: 'Categories' },
    { id: 'about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)]">
      <div className="container mx-auto h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 group cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <div className="bg-emerald-500 p-1.5 rounded-lg text-white shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform">
            <Leaf size={20} fill="currentColor" />
          </div>
          <h1 className="text-xl font-heading font-bold text-slate-800 tracking-tight">
            EcoSort<span className="text-emerald-600">Vision</span>
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden tablet-l:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm font-medium transition-colors ${
                currentPage === item.id 
                  ? 'text-emerald-600 font-semibold' 
                  : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button (Simple Placeholder) */}
        <button 
          className="tablet-l:hidden p-2 text-slate-600 hover:text-emerald-600"
          onClick={() => onNavigate('home')} // Default to home on mobile click for now
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
        </button>
      </div>
    </header>
  );
};