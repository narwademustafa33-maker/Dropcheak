import React from 'react';

const Logo = () => (
  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center font-bold text-white text-sm">
    DCI
  </div>
);

interface HeaderProps {
    onBack?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBack }) => {
  return (
    <header className="p-4 bg-white/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-200">
      <div className="flex items-center space-x-3">
        {onBack && (
            <button onClick={onBack} className="p-1 rounded-full hover:bg-gray-200 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
        )}
        <Logo />
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">DropCheck India</h1>
      </div>
    </header>
  );
};

export default Header;