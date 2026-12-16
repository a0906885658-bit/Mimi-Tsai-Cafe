import React from 'react';
import { COUPONS } from '../data/cafeData';
import { OrderRecord } from '../types';

interface MemberRewardsScreenProps {
  pawPoints: number;
  redeemedCoupons: Record<'churu' | 'discount', boolean>;
  orderHistory: OrderRecord[];
  onOpenCoupon: (key: 'churu' | 'discount') => void;
  onClaimFullCard: () => void;
}

export const MemberRewardsScreen: React.FC<MemberRewardsScreenProps> = ({
  pawPoints,
  redeemedCoupons,
  orderHistory,
  onOpenCoupon,
  onClaimFullCard,
}) => {
  const clampedPoints = Math.min(10, pawPoints);
  const remaining = Math.max(0, 10 - clampedPoints);

  return (
    <main className="max-w-5xl mx-auto w-full px-gutter-lg py-gutter-md flex flex-col gap-gutter-md pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Card 1: 10-Paw Stamp Card */}
        <section
          aria-labelledby="stamp-title"
          className="lg:col-span-6 rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between">
            <h1 id="stamp-title" className="font-headline text-[18px] font-medium text-light-on-surface">
              貓掌集點卡
            </h1>
            <span className="font-mono text-[14px] font-semibold text-light-primary tabular-nums">
              {clampedPoints} / 10 點
            </span>
          </div>

          <div className="grid grid-cols-5 gap-gutter-sm py-gutter-xs">
            {Array.from({ length: 10 }).map((_, idx) => {
              const earned = idx < clampedPoints;
              return (
                <span
                  key={idx}
                  aria-label={earned ? `第 ${idx + 1} 點已集到` : `第 ${idx + 1} 點未集到`}
                  className={`w-11 h-11 mx-auto rounded-full border flex items-center justify-center transition-colors ${
                    earned
                      ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                      : 'bg-light-surface text-light-outline border-light-outline-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    pets
                  </span>
                </span>
              );
            })}
          </div>

          {remaining > 0 ? (
            <p className="font-body text-[14px] text-light-on-surface-variant">
              再集 {remaining} 點即可免費兌換手作甜點一份
            </p>
          ) : (
            <div className="flex items-center justify-between gap-2 pt-1">
              <p className="font-body text-[14px] font-medium text-light-primary">
                已集滿 10 點！可免費兌換手作甜點一份
              </p>
              <button
                type="button"
                onClick={onClaimFullCard}
                className="min-h-[38px] px-gutter-md py-1 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[13px] font-medium whitespace-nowrap cursor-pointer"
              >
                兌換並開啟新卡
              </button>
            </div>
          )}
        </section>

        {/* Card 2: Cat Interaction Coupons */}
        <section aria-labelledby="coupon-title" className="lg:col-span-6 flex flex-col gap-gutter-sm">
          <h2 id="coupon-title" className="font-headline text-[18px] font-medium text-light-on-surface">
            我的貓咪互動券
          </h2>

          {(['churu', 'discount'] as const).map((key) => {
            const coupon = COUPONS[key];
            const isRedeemed = redeemedCoupons[key];
            return (
              <article
                key={coupon.key}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-headline text-[15px] font-medium text-light-on-surface">
                    {coupon.title}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                    {coupon.summarySub}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCoupon(coupon.key)}
                  className={`min-h-[40px] shrink-0 px-gutter-md py-1.5 rounded-full font-body text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                    isRedeemed
                      ? 'bg-light-surface text-light-on-surface-variant border-light-outline-variant'
                      : 'bg-pill-gold text-on-pill-gold border-light-on-surface hover:brightness-95'
                  }`}
                >
                  {isRedeemed ? '已核銷' : '立即使用'}
                </button>
              </article>
            );
          })}
        </section>
      </div>

      {/* Card 3: Order History */}
      <section
        aria-labelledby="history-title"
        className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
      >
        <h2 id="history-title" className="font-headline text-[16px] font-medium text-light-on-surface">
          最近消費紀錄
        </h2>
        <ul className="flex flex-col gap-gutter-xs">
          {orderHistory.map((order, idx) => {
            const itemsSummary = order.items
              .map((i) => (i.qty > 1 ? `${i.name}×${i.qty}` : i.name))
              .join(' ＋ ');
            const modeDesc =
              order.diningMode === 'takeout' ? '外帶自取' : `內用 ${order.table}`;
            return (
              <li
                key={order.id}
                className={`flex items-center justify-between gap-gutter-sm py-gutter-xs ${
                  idx < orderHistory.length - 1 ? 'border-b border-light-outline-variant' : ''
                }`}
              >
                <div className="flex flex-col min-w-0">
                  <span className="font-body text-[14px] text-light-on-surface truncate">
                    {itemsSummary}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                    {order.dateLabel} · {modeDesc}
                  </span>
                </div>
                <span className="font-mono text-[14px] font-semibold text-light-on-surface tabular-nums shrink-0">
                  NT$ {order.finalTotal}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
};
