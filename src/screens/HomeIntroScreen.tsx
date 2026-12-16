import React from 'react';
import { BRAND_IMAGES } from '../data/cafeData';
import { ScreenId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface HomeIntroScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const HomeIntroScreen: React.FC<HomeIntroScreenProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-5xl mx-auto w-full px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Hero Card */}
        <section
          aria-label="店內空間"
          className="lg:col-span-7 rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col"
        >
          <div className="w-full h-52 sm:h-64 lg:h-72 overflow-hidden">
            <ResilientImage
              src={BRAND_IMAGES.heroGroup}
              alt="Mimi Tsai Cafe 六位貓咪主子合照"
              fallbackIcon="pets"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-center">
            <h1 className="font-headline text-[24px] md:text-[28px] font-semibold leading-8 text-light-on-surface text-balance">
              陽光、咖啡與貓咪的療癒角落
            </h1>
            <p className="font-body text-[14px] md:text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
              藏身於大安區靜謐巷弄的極簡木質空間，由六位曾經流浪或等待家的貓咪主子共同坐鎮。我們堅持每日手沖精品咖啡與手作甜點，邀請您在柔和日光中享受無壓力的慢活午後。
            </p>
          </div>
        </section>

        {/* Info & Quick Entry Column */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md justify-between">
          {/* Info Cards */}
          <section aria-label="營業資訊與公約" className="grid grid-cols-1 gap-gutter-sm">
            <article className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
              <div className="w-10 h-10 rounded-full bg-pill-gold text-on-pill-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  schedule
                </span>
              </div>
              <div className="flex flex-col">
                <h2 className="font-headline text-[16px] font-medium text-light-on-surface">
                  營業時間與地點
                </h2>
                <p className="font-body text-[14px] text-light-on-surface-variant tabular-nums">
                  每日 11:00 – 20:30 · 台北市大安區暖陽巷 18 號
                </p>
              </div>
            </article>

            <article className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
              <div className="w-10 h-10 rounded-full bg-pill-gold text-on-pill-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  local_cafe
                </span>
              </div>
              <div className="flex flex-col">
                <h2 className="font-headline text-[16px] font-medium text-light-on-surface">
                  內用規則與低消
                </h2>
                <p className="font-body text-[14px] text-light-on-surface-variant">
                  每人低消飲品一杯，客滿時用餐時間為 90 分鐘。
                </p>
              </div>
            </article>

            <article className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
              <div className="w-10 h-10 rounded-full bg-pill-gold text-on-pill-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  pets
                </span>
              </div>
              <div className="flex flex-col">
                <h2 className="font-headline text-[16px] font-medium text-light-on-surface">
                  貓咪互動公約
                </h2>
                <p className="font-body text-[14px] text-light-on-surface-variant">
                  請輕聲細語、勿開閃光燈、不強抱或餵食人類食物。
                </p>
              </div>
            </article>
          </section>

          {/* Quick Entry Cards: Booking & Rewards */}
          <section aria-label="快捷服務" className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="min-h-[64px] text-left rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-sm hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <span className="w-9 h-9 rounded-full bg-pill-gold text-on-pill-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  event_available
                </span>
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-[14px] font-medium text-light-on-surface whitespace-nowrap">
                  線上訂位
                </span>
                <span className="font-body text-[12px] text-light-on-surface-variant truncate">
                  查看店貓值班
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('rewards')}
              className="min-h-[64px] text-left rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-sm hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <span className="w-9 h-9 rounded-full bg-pill-gold text-on-pill-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  loyalty
                </span>
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-[14px] font-medium text-light-on-surface whitespace-nowrap">
                  會員集點
                </span>
                <span className="font-body text-[12px] text-light-on-surface-variant truncate">
                  貓咪互動券
                </span>
              </div>
            </button>
          </section>

          {/* Primary Action */}
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm py-2.5 px-gutter-lg rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              restaurant_menu
            </span>
            <span>前往線上點餐</span>
          </button>
        </div>
      </div>
    </main>
  );
};
