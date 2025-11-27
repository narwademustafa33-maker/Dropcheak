import React, { useState, useCallback, useEffect } from 'react';
import { getProductInsights, getUserEngagementData } from '../services/dataService';
import type { ProductInsight, UserEngagementData } from '../types';
import ProductInsightsCard from './ProductInsightsCard';

type SearchType = 'name' | 'url' | 'image';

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

const ProductFinder: React.FC = () => {
  const [query, setQuery] = useState('');
  const [url, setUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [searchType, setSearchType] = useState<SearchType>('name');
  
  const [insight, setInsight] = useState<ProductInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [engagementData, setEngagementData] = useState<UserEngagementData | null>(null);
  const [isEngagementLoading, setIsEngagementLoading] = useState(true);

  useEffect(() => {
    const fetchEngagementData = async () => {
      setIsEngagementLoading(true);
      try {
        const data = await getUserEngagementData();
        setEngagementData(data);
      } catch (err) {
        console.error("Failed to load user engagement data", err);
      } finally {
        setIsEngagementLoading(false);
      }
    };
    fetchEngagementData();
  }, []);

  const clearSearch = () => {
      setQuery('');
      setUrl('');
      setImageFile(null);
      setImagePreview(null);
      setInsight(null);
      setError(null);
  }

  const handleSearch = useCallback(async (searchQuery?: string) => {
    const currentQuery = searchQuery || query;
    let isValid = false;
    if (searchType === 'name' && currentQuery.trim()) isValid = true;
    if (searchType === 'url' && url.trim()) isValid = true;
    if (searchType === 'image' && imageFile) isValid = true;

    if (!isValid) {
      setError(`Please provide a product ${searchType}.`);
      return;
    }

    setIsLoading(true);
    setError(null);
    setInsight(null);

    try {
      const result = await getProductInsights(currentQuery || url || 'image search');
      setInsight(result);
      if(searchQuery) setQuery(searchQuery);
    } catch (err) {
      setError('Failed to fetch product insights. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [query, url, imageFile, searchType]);
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setImageFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    }
  };
  
  const handleRemoveImage = () => {
      setImageFile(null);
      setImagePreview(null);
      setInsight(null);
  }

  useEffect(() => {
      if (searchType === 'name' && query === '') setInsight(null);
      if (searchType === 'url' && url === '') setInsight(null);
  }, [query, url, searchType]);


  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-around mb-4 rounded-xl bg-gray-100 p-1 border">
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
            placeholder="e.g., Wireless Earbuds"
            className="w-full p-4 rounded-xl bg-white text-gray-800 placeholder-gray-400 border-2 border-gray-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
          />
        )}
        {searchType === 'url' && (
           <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/product/..."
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
        onClick={() => handleSearch()}
        disabled={isLoading}
        className="w-full px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 active:scale-[.98] transition-all disabled:opacity-50 disabled:hover:bg-indigo-600"
      >
        {isLoading ? 'Analyzing...' : 'Get Insights'}
      </button>

      {error && <p className="text-red-500 text-center">{error}</p>}

      {isLoading && (
        <div className="flex justify-center items-center pt-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      )}
      
      {insight && (
        <div className="animate-fade-in">
            <ProductInsightsCard insight={insight} />
        </div>
      )}

      {!insight && !isLoading && (
        <div className="pt-8 animate-fade-in space-y-4">
            {isEngagementLoading ? (
                 <div className="flex justify-center items-center pt-10">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400"></div>
                </div>
            ) : engagementData && engagementData.frequentlySearched.length > 0 ? (
                 <div>
                    <h3 className="text-lg font-semibold mb-3 text-gray-800">Your Frequent Searches</h3>
                    <div className="flex flex-wrap gap-2">
                    {engagementData.frequentlySearched.map(searchTerm => (
                        <button 
                            key={searchTerm} 
                            onClick={() => { setSearchType('name'); handleSearch(searchTerm); }}
                            className="bg-gray-200 text-gray-700 text-sm font-medium px-3 py-1 rounded-full hover:bg-gray-300 transition-colors"
                        >
                          {searchTerm}
                        </button>
                    ))}
                    </div>
                </div>
            ) : (
                <div className="text-center text-gray-500 pt-16">
                    <p className="text-lg font-medium">Find your next winning product.</p>
                    <p className="text-sm">Select a search method and enter a product to start.</p>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default ProductFinder;