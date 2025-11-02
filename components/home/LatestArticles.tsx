import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// TODO: 從資料庫或 API 取得實際資料
const articles = [
  {
    id: '1',
    title: '價值共創：當原民文化遇上現代行銷',
    excerpt: '在文化保存與商業發展之間，如何找到平衡點？',
    category: '文化觀察',
    slug: '/stories/value-co-creation',
    image: '/images/articles/value-co-creation.jpg',
  },
  {
    id: '2',
    title: '原民文創的數位轉型之路',
    excerpt: '探討原住民創作者如何透過數位平台拓展市場。',
    category: '產業趨勢',
    slug: '/stories/digital-transformation',
    image: '/images/articles/digital-transformation.jpg',
  },
  {
    id: '3',
    title: '織光者：高雪亮與伊蔣的故事',
    excerpt: '跟隨太魯閣族工藝師，走進20年手作堅持的背後。',
    category: '專案幕後',
    slug: '/stories/weaver-story',
    image: '/images/articles/weaver-story.jpg',
  },
];

export function LatestArticles() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-h2 font-display font-bold text-neutral-900 mb-4">
              最新文章
            </h2>
            <p className="text-body text-neutral-600">
              深入瞭解文化行銷的思考與實踐
            </p>
          </div>
          <Link
            href="/stories"
            className="hidden md:flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium"
          >
            查看更多
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={article.slug}
              className="group card card-hover overflow-hidden"
            >
              <div className="aspect-video bg-neutral-200 mb-4 rounded-lg overflow-hidden">
                {/* TODO: 使用 Next/Image */}
                <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600" />
              </div>
              <div className="text-sm text-primary-500 font-medium mb-2">
                {article.category}
              </div>
              <h3 className="text-h4 font-display font-semibold text-neutral-900 mb-2 group-hover:text-primary-500 transition-colors">
                {article.title}
              </h3>
              <p className="text-small text-neutral-600 line-clamp-2">
                {article.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

