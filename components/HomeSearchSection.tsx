import React from 'react';
import SearchBar from './SearchBar';
import LocationBar from './LocationBar';
import type { SearchMode } from '../types';

interface HomeSearchSectionProps {
  onNavigateToSearch: (mode: SearchMode, query?: string) => void;
}

const HomeSearchSection: React.FC<HomeSearchSectionProps> = ({ onNavigateToSearch }) => {
    return (
        <div className="px-4 pt-4 pb-2 bg-gray-100 sticky top-0 z-10">
            <SearchBar 
                onNameSearchClick={() => onNavigateToSearch('name')}
                onImageSearchClick={() => onNavigateToSearch('image')}
                onVoiceSearchClick={() => onNavigateToSearch('voice')}
                onScanClick={() => alert('QR Scan feature coming soon!')}
            />
            <LocationBar />
        </div>
    );
};

export default HomeSearchSection;
