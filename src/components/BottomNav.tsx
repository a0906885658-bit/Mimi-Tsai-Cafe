import React from 'react';
import { ScreenId } from '../types';

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

const TABS: { id: ScreenId; label: string; icon: string }[] = [
  { id: 'home', label: '店內簡介', icon: 'storefront' },
  { id: 'cats', label: '貓咪由來', icon: 'pets' },
  { id: 'menu', label: '線上點餐', icon: 'local_cafe' },
  { id: 'rewards', label: '會員集點', icon: 'loyalty' },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  return (
    <nav
      aria-label="主要導覽"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface/95 backdrop-blur-sm border-t border-light-outline-variant"
    >
      <div className="max-w-md mx-auto grid grid-cols-4 py-1 px-gutter-sm">
        {TABS.map((tab) => {
          const isCurrent =
            activeScreen === tab.id ||
            (tab.id === 'menu' && activeScreen === 'order-status') ||
            (tab.id === 'rewards' && activeScreen === 'coupon-redeem');

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 py-1 transition-colors cursor-pointer ${
                isCurrent ? 'text-light-primary font-medium' : 'text-light-on-surface-variant'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isCurrent ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="font-body text-[12px] leading-4 whitespace-nowrap shrink-0">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
