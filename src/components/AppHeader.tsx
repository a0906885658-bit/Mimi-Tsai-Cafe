import React from 'react';
import { TABLE_OPTIONS } from '../data/cafeData';
import { ScreenId } from '../types';

interface AppHeaderProps {
  activeScreen: ScreenId;
  selectedTable: string;
  onTableChange: (table: string) => void;
  onNavigate: (screen: ScreenId) => void;
  backTarget?: ScreenId;
  backLabel?: string;
  rightBadgeText?: string;
}

const PRIMARY_NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'home', label: '店內簡介' },
  { id: 'cats', label: '貓咪由來' },
  { id: 'menu', label: '線上點餐' },
  { id: 'rewards', label: '會員集點' },
];

export const AppHeader: React.FC<AppHeaderProps> = ({
  activeScreen,
  selectedTable,
  onTableChange,
  onNavigate,
  backTarget,
  backLabel,
  rightBadgeText,
}) => {
  const isContextual = Boolean(backTarget && backLabel);

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-gutter-lg py-gutter-md">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Brand or Contextual Back */}
        {isContextual && backTarget ? (
          <button
            type="button"
            onClick={() => onNavigate(backTarget)}
            aria-label={`返回${backLabel}`}
            className="inline-flex items-center gap-gutter-xs text-light-on-surface hover:text-light-primary transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-headline text-[16px] font-medium leading-6">{backLabel}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('welcome')}
            className="font-headline text-[18px] font-semibold tracking-tight text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center cursor-pointer"
          >
            Mimi Tsai Cafe
          </button>
        )}

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav aria-label="桌面版導覽" className="hidden md:flex items-center gap-6">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              activeScreen === item.id ||
              (item.id === 'menu' &&
                (activeScreen === 'item-detail' ||
                  activeScreen === 'checkout' ||
                  activeScreen === 'order-status')) ||
              (item.id === 'rewards' && activeScreen === 'coupon-redeem') ||
              (item.id === 'home' && activeScreen === 'booking');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-2 transition-colors cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface hover:border-light-outline-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Right Table Selector or Contextual Action */}
        <div className="flex items-center shrink-0">
          {rightBadgeText ? (
            <span className="px-gutter-md py-gutter-xs rounded-full bg-pill-gold text-on-pill-gold border border-light-outline font-body text-[12px] font-medium whitespace-nowrap shrink-0">
              {rightBadgeText}
            </span>
          ) : (
            <select
              aria-label="選擇座位桌號"
              value={selectedTable}
              onChange={(e) => onTableChange(e.target.value)}
              className="min-h-[40px] px-gutter-md py-gutter-xs rounded-full bg-pill-gold text-on-pill-gold border border-light-outline font-body text-[12px] font-medium pr-gutter-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              {TABLE_OPTIONS.map((table) => (
                <option key={table} value={table}>
                  {table}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    </header>
  );
};
