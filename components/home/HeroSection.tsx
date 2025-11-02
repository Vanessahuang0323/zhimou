'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
        }} />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-hero font-display font-bold text-balance animate-fade-in">
          織脈傳承，共創文化新生
        </h1>
        <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto text-balance animate-slide-up">
          我們是文化與市場之間的橋樑，
          <br />
          讓每一個故事都能被看見、被理解、被喜愛
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-scale-in">
          <Link
            href="/projects"
            className="btn-cta inline-flex items-center gap-2 group"
          >
            探索我們的理念
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/shop"
            className="bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-button font-medium hover:bg-white/20 transition-colors inline-flex items-center gap-2"
          >
            查看合作專案
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/60"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

