import React from 'react';

interface SearchBarProps {
  onNameSearchClick: () => void;
  onImageSearchClick: () => void;
  onVoiceSearchClick: () => void;
  onScanClick: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onNameSearchClick, onImageSearchClick, onVoiceSearchClick, onScanClick }) => {
  // Use stopPropagation on icon clicks to prevent triggering the parent div's onNameSearchClick
  const handleIconClick = (e: React.MouseEvent, callback: () => void) => {
    e.stopPropagation();
    callback();
  };

  return (
    <div 
      onClick={onNameSearchClick}
      className="flex items-center bg-white rounded-full shadow-md border border-gray-200 cursor-text"
    >
      <div className="pl-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <span className="text-gray-500 ml-3 py-3 flex-grow">Search or ask a…</span>
      <div className="flex items-center space-x-1 pr-2">
        <button onClick={(e) => handleIconClick(e, onImageSearchClick)} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
        <button onClick={(e) => handleIconClick(e, onVoiceSearchClick)} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 10v2a7 7 0 01-14 0v-2"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19v2"></path>
          </svg>
        </button>
        <button onClick={(e) => handleIconClick(e, onScanClick)} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 1v4m0 0h-4m4 0l-5-5" /></svg>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
