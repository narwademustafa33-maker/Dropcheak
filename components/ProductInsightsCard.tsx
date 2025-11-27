import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { ProductInsight } from '../types';

interface ProductInsightsCardProps {
  insight: ProductInsight;
}

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon key={star} filled={star <= rating} />
        ))}
    </div>
);

const ProductInsightsCard: React.FC<ProductInsightsCardProps> = ({ insight }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden text-gray-800">
      <div className="p-5 space-y-5">
        
        <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center font-bold text-white text-sm">DCI</div>
            <span className="font-semibold text-gray-800">DropCheck India</span>
        </div>

        <div>
            <p className="text-sm text-gray-500">Active Ads in India</p>
            <p className="text-4xl font-bold text-gray-900">{insight.activeAds.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-2">Estimated Sales Volume</p>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zM17 14h.01M17 10h5a2 2 0 012 2v5a2 2 0 01-2 2h-5a2 2 0 01-2-2v-5a2 2 0 012-2z"/></svg>
                    <span className="font-semibold">{insight.estimatedSalesVolumeRange}</span>
                </div>
                <span className="font-bold text-lg">{insight.estimatedSalesVolumeValue}</span>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
                <p className="text-gray-500">Selling Price Range</p>
                <div className="flex items-center space-x-2 mt-1">
                    <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 20h5v-5M20 4h-5v5"/></svg>
                    <p className="text-green-600 font-bold text-lg">{insight.sellingPriceRangePercentage}</p>
                </div>
            </div>
            <div>
                <p className="text-gray-500">Competition Score</p>
                 <div className="flex items-center space-x-2 mt-1">
                    <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    <p className="font-bold text-lg">{insight.competitionLevel} ({insight.competitionScore}/10)</p>
                </div>
            </div>
             <div>
                <p className="text-gray-500">Product Rating</p>
                <div className="mt-1">
                    <StarRating rating={insight.rating} />
                </div>
            </div>
        </div>

        <div>
          <h3 className="text-md font-semibold mb-2 text-gray-800">Google Trends</h3>
          <div className="bg-gray-50 p-2 rounded-xl h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={insight.trendsData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis hide={true} domain={['dataMin - 500', 'dataMax + 500']}/>
                <Tooltip
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }}
                  labelStyle={{ color: '#1F2937', fontWeight: 'bold' }}
                  itemStyle={{ color: '#3B82F6' }}
                />
                <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div>
          <h3 className="text-md font-semibold mb-2 text-gray-800">Similar Trending Products</h3>
          <div className="grid grid-cols-2 gap-3">
            {insight.similarProducts.map((product) => (
              <div key={product.name} className="bg-gray-50 rounded-xl p-3 text-center">
                 <div className="relative">
                    <img src={product.image} alt={product.name} className="w-full h-20 object-contain rounded-lg mx-auto" />
                    <div className="absolute top-1 right-1 bg-white/50 backdrop-blur-sm p-1 rounded-full">
                        <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                 </div>
                <p className="text-sm font-semibold text-gray-800 mt-2">{product.name}</p>
                <p className="text-xs text-gray-500">{product.category}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductInsightsCard;