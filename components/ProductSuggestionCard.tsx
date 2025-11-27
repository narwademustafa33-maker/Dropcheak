import React from 'react';
import type { Product } from '../types';

interface ProductSuggestionCardProps {
    product: Product;
}

const ProductSuggestionCard: React.FC<ProductSuggestionCardProps> = ({ product }) => {
    return (
        <div className="flex-shrink-0 w-36 bg-white rounded-xl border border-gray-200 p-2 text-center space-y-1 shadow-sm">
            <img src={product.image} alt={product.name} className="w-full h-24 object-contain rounded-lg" />
            <p className="text-xs font-semibold text-gray-700 line-clamp-2 h-8">{product.name}</p>
            <div className="flex items-baseline justify-center space-x-1">
                <p className="text-sm font-bold text-gray-800">{product.price}</p>
            </div>
        </div>
    );
};

export default ProductSuggestionCard;