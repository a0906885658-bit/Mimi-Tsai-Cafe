import React from 'react';
import { CAT_PROFILES } from '../data/cafeData';
import { ScreenId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface CatStoriesScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const CatStoriesScreen: React.FC<CatStoriesScreenProps> = ({ onNavigate }) => {
  return (
    <main className="max-w-5xl mx-auto w-full px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-[24px] md:text-[28px] font-semibold text-light-on-surface text-balance">
            貓咪的由來與故事
          </h1>
          <p className="font-body text-[14px] md:text-[15px] text-light-on-surface-variant max-w-2xl">
            店裡的每位貓咪主子都有屬於自己的相遇故事，現在這裡是牠們最溫暖的家。
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('booking')}
          className="self-start sm:self-auto min-h-[40px] inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[13px] font-medium hover:brightness-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            event_available
          </span>
          <span>查看值班表與訂位</span>
        </button>
      </div>

      {/* Cat Story Cards */}
      <section aria-label="店貓由來卡片" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {CAT_PROFILES.map((cat) => (
          <article
            key={cat.id}
            className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-start gap-gutter-md"
          >
            <ResilientImage
              src={cat.img}
              catIllustrationId={cat.id}
              alt={`${cat.breed} ${cat.name}`}
              fallbackIcon="pets"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border border-light-outline shrink-0"
            />
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-headline text-[16px] md:text-[18px] font-medium text-light-on-surface">
                {cat.name} · {cat.breed}
              </h2>
              <p className="font-body text-[12px] font-medium text-light-primary">
                {cat.role} · {cat.dutyDaysLabel}
              </p>
              <p className="font-body text-[14px] leading-relaxed text-light-on-surface-variant text-pretty">
                {cat.story}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};
