import React from 'react';
import ProductInsightsCard from './ProductInsightsCard';
import type { ProductInsight } from '../types';

interface ProductInsightsPageProps {
  insight: ProductInsight;
}

const ProductInsightsPage: React.FC<ProductInsightsPageProps> = ({ insight }) => {
  return (
    <div className="p-4 animate-fade-in">
        <ProductInsightsCard insight={insight} />
    </div>
  );
};

export default ProductInsightsPage;