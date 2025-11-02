import { ProductGrid } from '@/components/shop/ProductGrid';
import { ProductFilters } from '@/components/shop/ProductFilters';

export default function ShopPage() {
  return (
    <div className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-h1 font-display font-bold text-neutral-900 mb-4">
            商品展示
          </h1>
          <p className="text-body text-neutral-600">
            探索原民文化商品，每個商品背後都有一個故事
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <ProductFilters />
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <ProductGrid />
          </div>
        </div>
      </div>
    </div>
  );
}

