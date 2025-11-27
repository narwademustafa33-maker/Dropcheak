import React, { useState, useEffect } from 'react';
import type { Category, Product, SearchMode } from '../types';
import { getHomepageSections } from '../services/dataService';
import HomeSearchSection from './HomeSearchSection';

interface HomePageProps {
    onNavigateToSearch: (mode: SearchMode, query?: string) => void;
}

const categories: Category[] = [
    { name: 'Electronics', image: 'https://i.ibb.co/L8N2b2j/electronics.png' },
    { name: 'Mobile Accessories', image: 'https://i.ibb.co/PNqj27C/mobile.png' },
    { name: 'Fashion', image: 'https://i.ibb.co/51SAyPs/fashion.png' },
    { name: 'Beauty', image: 'https://i.ibb.co/GHYyGZ2/beauty.png' },
    { name: 'Home & Kitchen', image: 'https://i.ibb.co/BfL3Yg6/kitchen.png' },
    { name: 'Fitness', image: 'https://i.ibb.co/rwsd2g8/fitness.png' },
    { name: 'Trending', image: 'https://i.ibb.co/3zd5vj2/trending.png' },
    { name: 'Gadgets', image: 'https://i.ibb.co/4Z5fLzZ/gadgets.png' },
];

const prices = ["Under ₹499", "₹500-₹999", "₹1000-₹1999", "Over ₹2000"];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="flex-shrink-0 w-36 bg-white rounded-xl border border-gray-200 p-2 text-center space-y-2">
        <img src={product.image} alt={product.name} className="w-full h-24 object-contain rounded-lg" />
        <p className="text-xs font-semibold text-gray-700 line-clamp-2 h-8">{product.name}</p>
        <div className="flex items-baseline justify-center space-x-1">
            <p className="text-sm font-bold text-gray-800">{product.price}</p>
            {product.oldPrice && <p className="text-xs text-gray-400 line-through">{product.oldPrice}</p>}
        </div>
        {product.deal && <p className="text-xs font-bold text-red-500">DEAL</p>}
    </div>
);

const ProductSection: React.FC<{ title: string; products: Product[] }> = ({ title, products }) => (
    <div className="space-y-3">
        <h2 className="text-xl font-bold text-gray-800 px-4">{title}</h2>
        <div className="flex space-x-3 overflow-x-auto px-4 pb-3 scrollbar-hide">
            {products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
    </div>
);


const HomePage: React.FC<HomePageProps> = ({ onNavigateToSearch }) => {
    const [sections, setSections] = useState<{ title: string; products: Product[] }[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await getHomepageSections();
            setSections(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div className="pb-4 space-y-4">
            {/* Search Bar Section */}
            <HomeSearchSection onNavigateToSearch={onNavigateToSearch} />

            {/* Category Grid */}
            <div className="grid grid-cols-4 gap-4 px-4">
                {categories.map(category => (
                    <div key={category.name} onClick={() => onNavigateToSearch('name', category.name)} className="text-center cursor-pointer group">
                        <div className="w-16 h-16 mx-auto rounded-xl bg-gray-100 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                           <img src={category.image} alt={category.name} className="w-10 h-10 object-contain" />
                        </div>
                        <p className="text-xs mt-2 font-medium text-gray-700">{category.name}</p>
                    </div>
                ))}
            </div>

            {/* Price-wise Distribution */}
            <div className="px-4 space-y-3">
                 <h2 className="text-xl font-bold text-gray-800">Price-wise Distribution</h2>
                 <div className="grid grid-cols-2 gap-3">
                    {prices.map(price => (
                        <div key={price} onClick={() => onNavigateToSearch('name', price)} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl text-center font-semibold text-indigo-800 cursor-pointer hover:shadow-lg transition-shadow">
                           {price}
                        </div>
                    ))}
                 </div>
            </div>
            
            {/* Horizontal Product Sections */}
            {isLoading ? (
                <div className="flex justify-center items-center pt-10">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
                </div>
            ) : (
                <div className="space-y-6">
                    {sections.map(section => <ProductSection key={section.title} title={section.title} products={section.products} />)}
                </div>
            )}
        </div>
    );
};

export default HomePage;