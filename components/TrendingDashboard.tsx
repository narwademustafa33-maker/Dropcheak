import React, { useState, useEffect } from 'react';
import { getTrendingProducts } from '../services/dataService';
import type { TrendingProduct } from '../types';

const CompetitionBadge: React.FC<{ level: 'Low' | 'Medium' | 'High' }> = ({ level }) => {
  const color = {
    Low: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-red-100 text-red-800',
  }[level];

  return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${color}`}>{level}</span>;
};


const TrendingProductCard: React.FC<{ product: TrendingProduct }> = ({ product }) => (
    <div className="bg-white rounded-xl p-4 flex items-center space-x-4 shadow-sm border border-gray-200">
        <div className="text-3xl font-bold text-gray-300 w-10 text-center">{product.rank}</div>
        <div className="flex-1">
            <h3 className="font-semibold text-gray-800">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.category}</p>
            <div className="flex items-center space-x-4 mt-2 text-xs">
                <div>
                    <span className="text-gray-500">Volume: </span>
                    <span className="text-gray-700 font-medium">{product.searchVolume}</span>
                </div>
                <div>
                    <span className="text-gray-500">Profit: </span>
                    <span className="text-gray-700 font-medium">{product.profitRange}</span>
                </div>
            </div>
        </div>
        <div>
            <CompetitionBadge level={product.competition} />
        </div>
    </div>
);


const TrendingDashboard: React.FC = () => {
  const [products, setProducts] = useState<TrendingProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      setIsLoading(true);
      const data = await getTrendingProducts();
      setProducts(data);
      setIsLoading(false);
    };
    fetchTrending();
  }, []);

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 px-2">Top Trending Products</h2>
      {isLoading ? (
        <div className="flex justify-center items-center pt-20">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      ) : (
        products.map(product => <TrendingProductCard key={product.rank} product={product} />)
      )}
    </div>
  );
};

export default TrendingDashboard;