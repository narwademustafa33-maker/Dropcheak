import React from 'react';
import type { Category } from '../../types';

interface HomePageProps {
    onSelectCategory: (category: Category) => void;
}

const categories: Category[] = [
    { name: 'Electronics', image: 'https://i.ibb.co/L8N2b2j/electronics.png' },
    { name: 'Mobile Accessories', image: 'https://i.ibb.co/PNqj27C/mobile.png' },
    { name: 'Fashion', image: 'https://i.ibb.co/51SAyPs/fashion.png' },
    { name: 'Beauty', image: 'https://i.ibb.co/GHYyGZ2/beauty.png' },
    { name: 'Home & Kitchen', image: 'https://i.ibb.co/BfL3Yg6/kitchen.png' },
    { name: 'Fitness', image: 'https://i.ibb.co/rwsd2g8/fitness.png' },
    { name: 'Trending Products', image: 'https://i.ibb.co/3zd5vj2/trending.png' },
    { name: 'Gadgets under ₹500', image: 'https://i.ibb.co/4Z5fLzZ/gadgets.png' },
    { name: 'Best Sellers', image: 'https://i.ibb.co/bF9M6B3/bestsellers.png' },
    { name: 'Toys', image: 'https://i.ibb.co/YyY1QWq/toys.png' },
    { name: 'Smart Home', image: 'https://i.ibb.co/k80p6yG/smarthome.png' },
    { name: 'Laptop Accessories', image: 'https://i.ibb.co/k2hGqG6/laptop.png' },
];

const CategoryCard: React.FC<{ category: Category; onClick: () => void; }> = ({ category, onClick }) => (
    <div 
        onClick={onClick}
        className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300 active:scale-95"
    >
        <img src={category.image} alt={category.name} className="w-full h-32 object-cover" />
        <div className="p-3 text-center">
            <h3 className="font-semibold text-gray-800">{category.name}</h3>
        </div>
    </div>
);

const HomePage: React.FC<HomePageProps> = ({ onSelectCategory }) => {
    return (
        <div className="p-4 space-y-4">
            <h1 className="text-2xl font-bold text-gray-800 px-2">Choose a Category</h1>
            <div className="grid grid-cols-2 gap-4">
                {categories.map(category => (
                    <CategoryCard 
                        key={category.name} 
                        category={category}
                        onClick={() => onSelectCategory(category)}
                    />
                ))}
            </div>
        </div>
    );
};

export default HomePage;
