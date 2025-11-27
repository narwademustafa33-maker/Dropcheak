import React from 'react';
import type { AppView } from '../types';

interface FooterProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
}

const NavItem: React.FC<{
  view: AppView;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  icon: React.ReactNode;
  label: string;
}> = ({ view, activeView, setActiveView, icon, label }) => {
  const isActive = activeView === view;
  return (
    <button
      onClick={() => setActiveView(view)}
      className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${isActive ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-800'}`}
    >
      {icon}
      <span className="text-xs mt-1 font-medium">{label}</span>
    </button>
  );
};

const Footer: React.FC<FooterProps> = ({ activeView, setActiveView }) => {
  const iconClass = "w-6 h-6";
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-gray-200 w-full max-w-md mx-auto">
      <div className="flex justify-around items-center h-16">
        <NavItem
          view="home"
          activeView={activeView}
          setActiveView={setActiveView}
          label="Home"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>}
        />
        <NavItem
          view="search"
          activeView={activeView}
          setActiveView={setActiveView}
          label="Search"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>}
        />
        <NavItem
          view="aiBot"
          activeView={activeView}
          setActiveView={setActiveView}
          label="AI Bot"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 12l-2.293-2.293a1 1 0 010-1.414L10 6m5 11l2.293 2.293a1 1 0 010 1.414L10 22l-2.293-2.293a1 1 0 010-1.414L10 16m-5-5l2.293 2.293a1 1 0 010 1.414L2 16l2.293-2.293a1 1 0 010-1.414L2 10z" /></svg>}
        />
        <NavItem
          view="profile"
          activeView={activeView}
          setActiveView={setActiveView}
          label="Profile"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
        />
      </div>
    </footer>
  );
};

export default Footer;