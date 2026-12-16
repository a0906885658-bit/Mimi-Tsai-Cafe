import React from 'react';
import { BRAND_IMAGES } from '../data/cafeData';
import { ScreenId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface WelcomeScreenProps {
  onEnter: (target?: ScreenId) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter }) => {
  return (
    <main className="min-h-screen bg-light-surface px-gutter-lg py-section flex flex-col items-center justify-between text-center">
      {/* Top Opening Hours Notice */}
      <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs text-light-on-surface-variant">
        <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
          schedule
        </span>
        <span className="font-body text-[13px] font-medium tabular-nums">
          今日營業中 · 11:00 – 20:30
        </span>
      </div>

      {/* Center Cat Café Emblem & Brand */}
      <section aria-label="品牌標誌" className="flex flex-col items-center gap-gutter-lg my-auto max-w-xl w-full">
        <div className="w-56 h-56 md:w-64 md:h-64 rounded-full bg-light-surface-container-low border-2 border-pill-gold p-gutter-md flex items-center justify-center overflow-hidden shadow-sm">
          <ResilientImage
            src={BRAND_IMAGES.logo}
            alt="Mimi Tsai Cafe 插畫標誌"
            fallbackIcon="pets"
            className="w-full h-full object-contain rounded-full"
          />
        </div>

        <div className="flex flex-col items-center gap-gutter-sm">
          <h1 className="font-headline text-[32px] md:text-[44px] font-semibold leading-tight text-light-on-surface text-balance">
            Mimi Tsai Cafe
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-relaxed text-light-on-surface-variant max-w-md text-balance">
            陽光、手沖咖啡與貓咪的慢活角落
          </p>
        </div>

        {/* Desktop Quick Access Shortcuts */}
        <div className="hidden md:flex items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onEnter('menu')}
            className="px-6 py-3 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium inline-flex items-center gap-2 hover:brightness-95 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>立即線上點餐</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
          <button
            type="button"
            onClick={() => onEnter('home')}
            className="px-6 py-3 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-body text-[15px] font-medium inline-flex items-center gap-2 hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>瀏覽店內簡介</span>
          </button>
          <button
            type="button"
            onClick={() => onEnter('booking')}
            className="px-6 py-3 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-body text-[15px] font-medium inline-flex items-center gap-2 hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>查看店貓值班</span>
          </button>
        </div>
      </section>

      {/* Bottom Enter CTA (Mobile Primary + Footer Note) */}
      <div className="w-full max-w-md flex flex-col items-center gap-gutter-sm">
        <button
          type="button"
          onClick={() => onEnter('home')}
          className="md:hidden w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm py-3 px-gutter-lg rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium transition-transform active:scale-95 cursor-pointer"
        >
          <span>進入點餐</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
        <span className="font-body text-[12px] text-light-on-surface-variant">
          內用掃碼點餐 · 外帶自取 · 台北市大安區暖陽巷 18 號
        </span>
      </div>
    </main>
  );
};
