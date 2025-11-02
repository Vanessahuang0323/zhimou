import { Bridge, Handshake, Languages } from 'lucide-react';

const values = [
  {
    icon: Languages,
    title: '理解者',
    description: '深入理解原民文化的內涵與脈絡，確保每一則故事的真實性與尊重性。',
  },
  {
    icon: Handshake,
    title: '協作者',
    description: '與工藝師、創作者建立平等的合作關係，共同發想與執行專案。',
  },
  {
    icon: Bridge,
    title: '翻譯者',
    description: '將文化價值轉譯為市場語言，讓更多人看見並理解原民文化的魅力。',
  },
];

export function ValueProposition() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-display font-bold text-neutral-900 mb-4">
            我們的三個核心價值
          </h2>
          <p className="text-body text-neutral-600 max-w-2xl mx-auto">
            不只是行銷，更是文化的共創與傳承
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="card card-hover text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-500">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-h4 font-display font-semibold text-neutral-900">
                  {value.title}
                </h3>
                <p className="text-body text-neutral-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

