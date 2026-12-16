import React, { useState } from 'react';
import { MENU_CATALOG, MENU_CATEGORIES } from '../data/cafeData';
import { CartItem, MenuCategory, MenuItem, ScreenId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface OrderingMenuScreenProps {
  cart: CartItem[];
  onQuickAdd: (item: MenuItem) => void;
  onCustomizeItem: (itemId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const OrderingMenuScreen: React.FC<OrderingMenuScreenProps> = ({
  cart,
  onQuickAdd,
  onCustomizeItem,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('hot');

  const currentCatInfo =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];
  const filteredItems = MENU_CATALOG.filter((item) => item.category === activeCategory);

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce(
    (sum, item) =>
      sum +
      (item.unitBasePrice + item.selectedAddons.reduce((a, ad) => a + ad.price, 0)) *
        item.qty,
    0,
  );

  return (
    <main className="max-w-5xl mx-auto w-full px-gutter-lg py-gutter-md flex flex-col gap-gutter-md pb-36 md:pb-24">
      {/* Category Tabs */}
      <nav aria-label="餐點分類" className="grid grid-cols-4 gap-gutter-xs sm:gap-gutter-sm max-w-2xl">
        {MENU_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCategory(cat.id)}
              className={`min-h-[42px] px-2 py-2 rounded-full font-body text-[13px] sm:text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                active
                  ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                  : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </nav>

      {/* Active Category Panel */}
      <section aria-labelledby="menu-cat-title" className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h1
            id="menu-cat-title"
            className="font-headline text-[20px] md:text-[24px] font-semibold text-light-on-surface"
          >
            {currentCatInfo.title}
          </h1>
          <span className="font-body text-[13px] text-light-on-surface-variant tabular-nums">
            共 {filteredItems.length} 項
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
          {filteredItems.map((item) => {
            const inCartQty = cart
              .filter((c) => c.itemId === item.id)
              .reduce((sum, c) => sum + c.qty, 0);

            return (
              <article
                key={item.id}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-sm sm:p-gutter-md flex items-center gap-gutter-md"
              >
                <ResilientImage
                  src={item.img}
                  menuIllustrationId={item.id}
                  alt={item.name}
                  fallbackIcon={item.category === 'cats' ? 'pets' : 'local_cafe'}
                  className="w-20 h-20 rounded-lg object-cover bg-light-surface-container-lowest/60 shrink-0"
                />
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-[16px] font-medium text-light-on-surface truncate">
                      {item.name}
                    </h2>
                    {inCartQty > 0 && (
                      <span className="font-mono text-[12px] font-semibold text-light-primary tabular-nums shrink-0">
                        已選 {inCartQty}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-[13px] sm:text-[14px] text-light-on-surface-variant line-clamp-2">
                    {item.shortDesc}
                  </p>
                  <div className="flex items-center gap-gutter-xs pt-1">
                    <span className="mr-auto font-mono text-[14px] font-semibold text-light-on-surface tabular-nums">
                      NT$ {item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      aria-label={`加入${item.name}`}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface hover:brightness-95 active:scale-95 transition-all cursor-pointer shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        add
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onCustomizeItem(item.id)}
                      className="min-h-[40px] px-gutter-md py-1.5 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-[13px] font-medium hover:border-light-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      客製化
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Floating Order Summary Bar */}
      <div className="fixed bottom-16 md:bottom-5 left-0 right-0 z-20 px-gutter-lg pointer-events-none">
        <div className="max-w-md md:max-w-lg mx-auto rounded-full bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-2 flex items-center justify-between gap-gutter-sm shadow-lg pointer-events-auto">
          <div className="flex items-center gap-gutter-xs min-w-0">
            <span
              className="material-symbols-outlined text-[20px] text-light-primary-container shrink-0"
              aria-hidden="true"
            >
              shopping_bag
            </span>
            <span className="font-body text-[13px] sm:text-[14px] tabular-nums truncate">
              已選 {totalQty} 件 · NT$ {totalAmount}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('checkout')}
            className="min-h-[40px] px-gutter-md py-1.5 rounded-full bg-pill-gold text-on-pill-gold font-body text-[13px] font-medium hover:brightness-95 active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            前往結帳
          </button>
        </div>
      </div>
    </main>
  );
};
