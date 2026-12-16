import React, { useEffect, useState } from 'react';
import { MENU_CATALOG } from '../data/cafeData';
import { AddonOption, MenuItem } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface ItemDetailScreenProps {
  selectedItemId: string;
  onSelectItemId: (id: string) => void;
  onAddToCart: (
    item: MenuItem,
    qty: number,
    option1: string,
    option2: string,
    selectedAddons: AddonOption[],
  ) => void;
}

export const ItemDetailScreen: React.FC<ItemDetailScreenProps> = ({
  selectedItemId,
  onSelectItemId,
  onAddToCart,
}) => {
  const item =
    MENU_CATALOG.find((entry) => entry.id === selectedItemId) || MENU_CATALOG[0];

  const [opt1, setOpt1] = useState<string>(item.g1Options[0]);
  const [opt2, setOpt2] = useState<string>(item.g2Options[0]);
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [qty, setQty] = useState<number>(1);

  useEffect(() => {
    setOpt1(item.g1Options[0]);
    setOpt2(item.g2Options[0]);
    setSelectedAddons([]);
    setQty(1);
  }, [item]);

  const toggleAddon = (addon: AddonOption) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.name === addon.name);
      if (exists) return prev.filter((a) => a.name !== addon.name);
      return [...prev, addon];
    });
  };

  const addonTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const lineTotal = (item.price + addonTotal) * qty;

  return (
    <main className="max-w-3xl mx-auto w-full px-gutter-lg py-gutter-md flex flex-col gap-gutter-md pb-28">
      {/* Quick Item Switcher */}
      <div className="flex items-center justify-between gap-gutter-sm">
        <label
          htmlFor="item-switcher"
          className="font-body text-[13px] font-medium text-light-on-surface-variant shrink-0"
        >
          切換品項
        </label>
        <select
          id="item-switcher"
          value={item.id}
          onChange={(e) => onSelectItemId(e.target.value)}
          className="flex-1 min-h-[42px] rounded-full bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-1.5 font-body text-[13px] text-light-on-surface cursor-pointer"
        >
          {MENU_CATALOG.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {entry.name} (NT$ {entry.price})
            </option>
          ))}
        </select>
      </div>

      {/* Product Overview Card */}
      <section
        aria-label="餐點介紹"
        className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col items-center text-center gap-gutter-xs"
      >
        <ResilientImage
          src={item.img}
          menuIllustrationId={item.id}
          alt={item.name}
          fallbackIcon={item.category === 'cats' ? 'pets' : 'local_cafe'}
          className="w-36 h-36 rounded-xl object-cover bg-light-surface-container-lowest/70"
        />
        <h1 className="font-headline text-[24px] font-semibold text-light-on-surface pt-1">
          {item.name}
        </h1>
        <p className="font-body text-[14px] text-light-on-surface-variant text-pretty max-w-md">
          {item.fullDesc}
        </p>
        <span className="font-mono text-[16px] font-semibold text-light-on-surface tabular-nums pt-1">
          單價 NT$ {item.price}
        </span>
      </section>

      {/* Customization Option Group 1 */}
      <section
        aria-labelledby="opt-g1-title"
        className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
      >
        <h2 id="opt-g1-title" className="font-headline text-[16px] font-medium text-light-on-surface">
          {item.g1Title}
        </h2>
        <div className="grid grid-cols-3 gap-gutter-xs sm:gap-gutter-sm">
          {item.g1Options.map((choice) => {
            const active = opt1 === choice;
            return (
              <button
                key={choice}
                type="button"
                aria-pressed={active}
                onClick={() => setOpt1(choice)}
                className={`min-h-[42px] px-2 py-1.5 rounded-full font-body text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                  active
                    ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                    : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-outline'
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>
      </section>

      {/* Customization Option Group 2 */}
      <section
        aria-labelledby="opt-g2-title"
        className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
      >
        <h2 id="opt-g2-title" className="font-headline text-[16px] font-medium text-light-on-surface">
          {item.g2Title}
        </h2>
        <div className="grid grid-cols-3 gap-gutter-xs sm:gap-gutter-sm">
          {item.g2Options.map((choice) => {
            const active = opt2 === choice;
            return (
              <button
                key={choice}
                type="button"
                aria-pressed={active}
                onClick={() => setOpt2(choice)}
                className={`min-h-[42px] px-2 py-1.5 rounded-full font-body text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                  active
                    ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                    : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-outline'
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>
      </section>

      {/* Add-ons */}
      <section
        aria-labelledby="addon-title"
        className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
      >
        <h2 id="addon-title" className="font-headline text-[16px] font-medium text-light-on-surface">
          加購項目
        </h2>
        {item.addons.map((addon) => {
          const checked = selectedAddons.some((a) => a.name === addon.name);
          return (
            <label
              key={addon.name}
              className="min-h-[44px] flex items-center justify-between gap-gutter-sm cursor-pointer"
            >
              <span className="flex items-center gap-gutter-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAddon(addon)}
                  className="w-5 h-5 rounded text-light-primary border-light-outline focus:ring-light-primary cursor-pointer"
                />
                <span className="font-body text-[14px] text-light-on-surface">{addon.name}</span>
              </span>
              <span className="font-mono text-[14px] text-light-on-surface-variant tabular-nums">
                +NT$ {addon.price}
              </span>
            </label>
          );
        })}
      </section>

      {/* Bottom Sticky Add Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-light-surface/95 backdrop-blur-sm border-t border-light-outline-variant p-gutter-md">
        <div className="max-w-3xl mx-auto flex items-center gap-gutter-md">
          <div className="flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant">
            <button
              type="button"
              aria-label="減少數量"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-9 h-9 rounded-full bg-light-surface border border-light-outline font-mono text-[16px] flex items-center justify-center cursor-pointer"
            >
              -
            </button>
            <span className="w-7 text-center font-mono text-[14px] tabular-nums">{qty}</span>
            <button
              type="button"
              aria-label="增加數量"
              onClick={() => setQty((q) => q + 1)}
              className="w-9 h-9 rounded-full bg-pill-gold border border-light-on-surface font-mono text-[16px] flex items-center justify-center cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(item, qty, opt1, opt2, selectedAddons)}
            className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-xs py-2.5 px-gutter-md rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium hover:brightness-95 active:scale-[0.98] transition-all tabular-nums cursor-pointer"
          >
            <span>加入訂單 · NT$ {lineTotal}</span>
          </button>
        </div>
      </div>
    </main>
  );
};
