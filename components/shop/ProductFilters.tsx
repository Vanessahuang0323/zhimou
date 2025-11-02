'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'all', name: '全部商品' },
  { id: 'life-goods', name: '文化生活用品' },
  { id: 'gift-boxes', name: '節慶禮盒' },
  { id: 'custom', name: '客製化服務' },
];

const tribes = [
  { id: 'all', name: '全部部落' },
  { id: 'taroko', name: '太魯閣族' },
  { id: 'amis', name: '阿美族' },
  { id: 'bunun', name: '布農族' },
  { id: 'paiwan', name: '排灣族' },
];

const sortOptions = [
  { id: 'newest', name: '最新上架' },
  { id: 'popular', name: '最受歡迎' },
  { id: 'price-asc', name: '價格：低到高' },
  { id: 'price-desc', name: '價格：高到低' },
];

export function ProductFilters() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTribe, setSelectedTribe] = useState('all');
  const [selectedSort, setSelectedSort] = useState('newest');
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isTribeOpen, setIsTribeOpen] = useState(true);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-display font-semibold text-neutral-900">
        篩選商品
      </h2>

      {/* Sort */}
      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          排序方式
        </label>
        <select
          value={selectedSort}
          onChange={(e) => setSelectedSort(e.target.value)}
          className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {sortOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <button
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className="flex items-center justify-between w-full text-sm font-medium text-neutral-700 mb-2"
        >
          商品分類
          <ChevronDown
            className={cn(
              'w-4 h-4 transition-transform',
              isCategoryOpen && 'transform rotate-180'
            )}
          />
        </button>
        {isCategoryOpen && (
          <div className="space-y-2">
            {categories.map((category) => (
              <label
                key={category.id}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="category"
                  value={category.id}
                  checked={selectedCategory === category.id}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-4 h-4 text-primary-500 focus:ring-primary-500"
                />
                <span className="text-sm text-neutral-600">{category.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Tribe Filter */}
      <div>
        <button
          onClick={() => setIsTribeOpen(!isTribeOpen)}
          className="flex items-center justify-between w-full text-sm font-medium text-neutral-700 mb-2"
        >
          部落
          <ChevronDown
            className={cn(
              'w-4 h-4 transition-transform',
              isTribeOpen && 'transform rotate-180'
            )}
          />
        </button>
        {isTribeOpen && (
          <div className="space-y-2">
            {tribes.map((tribe) => (
              <label
                key={tribe.id}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="tribe"
                  value={tribe.id}
                  checked={selectedTribe === tribe.id}
                  onChange={(e) => setSelectedTribe(e.target.value)}
                  className="w-4 h-4 text-primary-500 focus:ring-primary-500"
                />
                <span className="text-sm text-neutral-600">{tribe.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          價格範圍
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="最低"
            className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="number"
            placeholder="最高"
            className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          setSelectedCategory('all');
          setSelectedTribe('all');
          setSelectedSort('newest');
        }}
        className="w-full text-sm text-primary-500 hover:text-primary-600 font-medium"
      >
        清除篩選
      </button>
    </div>
  );
}

