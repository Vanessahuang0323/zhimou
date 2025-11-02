'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/lib/stores/cart-store';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group card card-hover overflow-hidden"
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-neutral-200 mb-4 rounded-lg overflow-hidden">
        {product.thumbnail ? (
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600" />
        )}
        {product.isFeatured && (
          <div className="absolute top-2 right-2 bg-cta text-white text-xs px-2 py-1 rounded-full font-medium">
            精選
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        {product.tribe && (
          <div className="text-xs text-primary-500 font-medium">
            {product.tribe}
          </div>
        )}
        <h3 className="text-h4 font-display font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors line-clamp-2">
          {product.title}
        </h3>
        <p className="text-small text-neutral-600 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-primary-500">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className={cn(
              'p-2 rounded-full transition-colors',
              'bg-primary-100 text-primary-500',
              'hover:bg-primary-500 hover:text-white'
            )}
            aria-label="加入購物車"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Link>
  );
}

