import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

// TODO: 從資料庫或 API 取得實際資料
const featuredProject = {
  id: 'weaving-heritage',
  title: '織脈傳承 — 太魯閣族文化的當代重生',
  subtitle: '與伊蔣藝術工作室合作',
  description: '透過品牌定位、商品設計與數位行銷，讓太魯閣族圖騰文化走進現代生活。',
  image: '/images/projects/weaving-heritage.jpg',
  slug: '/projects/weaving-heritage',
};

export function FeaturedProjects() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-h2 font-display font-bold text-neutral-900 mb-4">
              精選專案
            </h2>
            <p className="text-body text-neutral-600">
              探索我們與原民創作者的合作成果
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden md:flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium"
          >
            查看全部
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <Link
          href={featuredProject.slug}
          className="group block card card-hover overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative h-64 md:h-full min-h-[300px] bg-neutral-200 rounded-lg overflow-hidden">
              <Image
                src={featuredProject.image}
                alt={featuredProject.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="text-sm text-primary-500 font-medium">
                {featuredProject.subtitle}
              </div>
              <h3 className="text-h3 font-display font-bold text-neutral-900 group-hover:text-primary-500 transition-colors">
                {featuredProject.title}
              </h3>
              <p className="text-body text-neutral-600">
                {featuredProject.description}
              </p>
              <div className="flex items-center gap-2 text-primary-500 font-medium pt-2">
                了解更多
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}

