import React, { useState, useCallback, useEffect } from 'react';
import { getProductInsights } from '../../services/dataService';
import type { ProductInsight, Category } from '../../types';

type SearchType = 'name' | 'url' | 'image';

interface SearchPageProps {
  category: Category;
  onSearch: (insight: ProductInsight) => void;
}

const TabButton: React.FC<{ label: string; type: SearchType; activeType: SearchType; onClick: (type: SearchType) => void; }> = ({ label, type, activeType, onClick }) => {
    const isActive = type === activeType;
    return (
        <button
            onClick={() => onClick(type)}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all w-full ${
                isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'
            }`}
        >
            {label}
        </button>
    );
};

const SearchPage: React.FC<SearchPageProps> = ({ category, onSearch }) => {
  const [query, setQuery] = useState('');
  const [url, setUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [searchType, setSearchType] = useState<SearchType>('name');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async () => {
    let isValid = false;
    let searchQuery = '';
    
    if (searchType === 'name' && query.trim()) {
        isValid = true;
        searchQuery = query;
    } else if (searchType === 'url' && url.trim()) {
        isValid = true;
        searchQuery = url;
    } else if (searchType === 'image' && imageFile) {
        isValid = true;
        searchQuery = imageFile.name;
    }

    if (!isValid) {
      setError(`Please provide a product ${searchType}.`);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await getProductInsights(searchQuery);
      onSearch(result);
    } catch (err) {
      setError('Failed to fetch product insights. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [query, url, imageFile, searchType, onSearch]);
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setImageFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
        };
        // FIX: Corrected typo from readDataURL to readAsDataURL.
        reader.readAsDataURL(file);
    }
  };
  
  const handleRemoveImage = () => {
      setImageFile(null);
      setImagePreview(null);
  }

  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">Find a Product</h1>
        <p className="text-gray-500">Selected category: <span className="font-semibold">{category.name}</span></p>
      </div>

      <div className="flex justify-around rounded-xl bg-gray-100 p-1 border">
          <TabButton label="Name" type="name" activeType={searchType} onClick={setSearchType} />
          <TabButton label="URL" type="url" activeType={searchType} onClick={setSearchType} />
          <TabButton label="Image" type="image" activeType={searchType} onClick={setSearchType} />
      </div>

      <div>
        {searchType === 'name' && (
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, e.g. 'Smart Watch'"
            className="w-full p-4 rounded-xl bg-white text-gray-800 placeholder-gray-400 border-2 border-gray-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
          />
        )}
        {searchType === 'url' && (
           <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste product link here (Amazon, Flipkart...)"
            className="w-full p-4 rounded-xl bg-white text-gray-800 placeholder-gray-400 border-2 border-gray-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
          />
        )}
        {searchType === 'image' && (
          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-white border-2 border-gray-200">
            <input
                type="file"
                id="image-upload"
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
            />
            <label htmlFor="image-upload" className="cursor-pointer p-6 border-2 border-dashed border-gray-300 rounded-xl text-center hover:border-indigo-500 transition-colors w-full">
                {imagePreview ? (
                    <img src={imagePreview} alt="Product preview" className="w-32 h-32 object-cover rounded-lg mx-auto" />
                ) : (
                    <div className="flex flex-col items-center text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        <p className="mt-2 text-sm">Click to upload image</p>
                    </div>
                )}
            </label>
            {imagePreview && (
                <button onClick={handleRemoveImage} className="mt-3 text-sm text-red-600 hover:underline">Remove Image</button>
            )}
          </div>
        )}
      </div>

      <button
        onClick={handleSearch}
        disabled={isLoading}
        className="w-full px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 active:scale-[.98] transition-all disabled:opacity-50 disabled:hover:bg-indigo-600"
      >
        {isLoading ? 'Analyzing...' : 'Search'}
      </button>

      {error && <p className="text-red-500 text-center">{error}</p>}
      
      {isLoading && (
        <div className="flex justify-center items-center pt-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;