import Link from 'next/link';
import { Target, Smartphone, Users, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: Target,
    title: '品牌定位',
    description: '協助建立清晰的品牌識別與價值主張，讓文化故事更有力量。',
  },
  {
    icon: Smartphone,
    title: '數位行銷',
    description: '社群經營、內容行銷、SEO 優化，全方位數位曝光策略。',
  },
  {
    icon: Users,
    title: '社群經營',
    description: 'Instagram、Threads 等平台內容規劃與互動策略。',
  },
  {
    icon: Lightbulb,
    title: '專案企劃',
    description: '從概念發想到執行，完整的專案管理與企劃服務。',
  },
];

export function ServiceOverview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-display font-bold text-neutral-900 mb-4">
            我們的服務
          </h2>
          <p className="text-body text-neutral-600 max-w-2xl mx-auto">
            提供全方位的文化行銷解決方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="card card-hover space-y-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent-100 text-accent-500">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-h4 font-display font-semibold text-neutral-900">
                  {service.title}
                </h3>
                <p className="text-small text-neutral-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/about"
            className="btn-primary inline-flex items-center gap-2"
          >
            了解更多
          </Link>
        </div>
      </div>
    </section>
  );
}

