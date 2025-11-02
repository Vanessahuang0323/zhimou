'use client';

import { useState, useEffect } from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '@/types';

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // TODO: 從 API 取得商品資料
    // 目前使用模擬資料
    setLoading(true);
    
    // 模擬 API 呼叫
    setTimeout(() => {
      setProducts([
        {
          id: '1',
          title: '太魯閣・織光杯套',
          slug: 'taroko-cup-sleeve',
          description: '手工織紋靈感取自太魯閣族傳統菱形紋，象徵部落團結與生生不息。',
          culturalStory: '太魯閣族的菱形紋(Dmahun)代表著「祖靈的眼睛」，守護著族人平安。',
          price: 380,
          stock: 50,
          images: ['/images/products/cup-sleeve-1.jpg'],
          category: '文化生活用品',
          tags: ['太魯閣族', '杯套', '手工'],
          materials: ['防潑水帆布', '彈性鬆緊帶'],
          tribe: '太魯閣族',
          pattern: '菱形紋',
          patternMeaning: '祖靈的眼睛',
          profitSharePercent: 15,
          donationPercent: 15,
          isActive: true,
          isFeatured: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="aspect-square bg-neutral-200 rounded-lg mb-4" />
            <div className="h-4 bg-neutral-200 rounded mb-2" />
            <div className="h-4 bg-neutral-200 rounded w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="card text-center py-12">
        <p className="text-error mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="btn-primary"
        >
          重新載入
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-neutral-600 mb-4">目前沒有商品</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

