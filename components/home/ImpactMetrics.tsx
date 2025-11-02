'use client';

import { useEffect, useState } from 'react';

const metrics = [
  { value: 150000, label: '品牌觸及人數', suffix: '+' },
  { value: 4, label: '商品系列', suffix: ' 類' },
  { value: 1, label: '專案合作', suffix: ' 個' },
];

export function ImpactMetrics() {
  const [counts, setCounts] = useState(metrics.map(() => 0));
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          // 動畫計數效果
          metrics.forEach((metric, index) => {
            const duration = 2000; // 2秒
            const steps = 60;
            const increment = metric.value / steps;
            const interval = duration / steps;

            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= metric.value) {
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[index] = metric.value;
                  return newCounts;
                });
                clearInterval(timer);
              } else {
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[index] = Math.floor(current);
                  return newCounts;
                });
              }
            }, interval);
          });
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('impact-metrics');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      id="impact-metrics"
      className="section-padding bg-primary-500 text-white"
    >
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-display font-bold mb-4">
            我們的成果
          </h2>
          <p className="text-body text-primary-100">
            持續為文化傳承而努力
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                {counts[index].toLocaleString()}
                {metric.suffix}
              </div>
              <div className="text-lg text-primary-100">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* SDGs Badge */}
        <div className="mt-12 text-center">
          <p className="text-sm text-primary-200 mb-4">
            支持聯合國永續發展目標
          </p>
          <div className="flex justify-center items-center gap-4">
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
              SDG 8: 就業與經濟成長
            </span>
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
              SDG 11: 永續城市
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

