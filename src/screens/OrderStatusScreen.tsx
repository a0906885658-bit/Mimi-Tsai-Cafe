import React from 'react';
import { OrderRecord, ScreenId } from '../types';

interface OrderStatusScreenProps {
  order: OrderRecord | null;
  onToggleComplete: (orderId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const OrderStatusScreen: React.FC<OrderStatusScreenProps> = ({
  order,
  onToggleComplete,
  onNavigate,
}) => {
  if (!order) {
    return (
      <main className="max-w-3xl mx-auto w-full px-gutter-lg py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md flex-1">
        <h1 className="font-headline text-[22px] font-semibold text-light-on-surface">
          目前尚無進行中的訂單
        </h1>
        <p className="font-body text-[14px] text-light-on-surface-variant">
          前往線上點餐選擇喜歡的飲品與甜點，送出後即可追蹤製作進度。
        </p>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="min-h-[46px] px-gutter-lg py-2.5 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium cursor-pointer"
        >
          前往線上點餐
        </button>
      </main>
    );
  }

  const done = order.completed;
  const tableLabel = order.diningMode === 'takeout' ? '外帶自取' : order.table;

  return (
    <main className="max-w-3xl mx-auto w-full px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md pb-24">
      {/* Card 1: Pickup Number & ETA */}
      <section
        aria-label="取餐號碼"
        className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-xs"
      >
        <span className="font-body text-[13px] font-medium text-light-primary">
          {done ? '餐點已送達' : '訂單已確認'} · {tableLabel}
        </span>
        <h1 className="font-mono text-[32px] font-semibold text-light-on-surface tabular-nums pt-1">
          取餐號 {order.pickupCode}
        </h1>
        <p className="font-body text-[14px] text-light-on-surface-variant tabular-nums">
          {done
            ? '餐點已完成 · 請享用美味下午茶'
            : order.diningMode === 'takeout'
              ? '預計 8–10 分鐘完成 · 櫃檯叫號取餐'
              : '預計 8–10 分鐘完成 · 由服務員送上桌'}
        </p>
      </section>

      {/* Card 2: Preparation Progress */}
      <section
        aria-labelledby="progress-heading"
        className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 id="progress-heading" className="font-headline text-[16px] font-medium text-light-on-surface">
            餐點製作進度
          </h2>
          <button
            type="button"
            onClick={() => onToggleComplete(order.id)}
            className="min-h-[38px] px-gutter-md py-1 rounded-full bg-light-surface border border-light-outline font-body text-[12px] font-medium text-light-on-surface hover:bg-pill-gold transition-colors cursor-pointer whitespace-nowrap"
          >
            {done ? '重設為製作中' : '更新進度'}
          </button>
        </div>

        <ol className="flex flex-col gap-gutter-sm">
          <li className="flex items-center gap-gutter-md">
            <span className="w-8 h-8 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                check
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-[14px] font-medium text-light-on-surface">
                已收到您的點餐訂單
              </span>
              <span className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                {order.createdAtLabel} · 櫃檯已確認
              </span>
            </div>
          </li>

          <li className="flex items-center gap-gutter-md">
            <span className="w-8 h-8 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {done ? 'check' : 'local_cafe'}
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-[14px] font-medium text-light-on-surface">
                手沖咖啡與餐點製作中
              </span>
              <span className="font-body text-[12px] text-light-on-surface-variant">
                {done ? '已完成製作' : '進行中 · 貓咪店長監督中'}
              </span>
            </div>
          </li>

          <li className="flex items-center gap-gutter-md">
            <span
              className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                done
                  ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                  : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {done ? 'check' : 'room_service'}
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-[14px] font-medium text-light-on-surface">
                餐點完成，準備送上桌
              </span>
              <span className="font-body text-[12px] text-light-on-surface-variant">
                {done ? `已送達 ${tableLabel}` : `即將為您送達 ${tableLabel}`}
              </span>
            </div>
          </li>
        </ol>
      </section>

      {/* Card 3: Order Summary */}
      <section
        aria-labelledby="items-heading"
        className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
      >
        <h2 id="items-heading" className="font-headline text-[16px] font-medium text-light-on-surface">
          訂單明細
        </h2>

        <ul className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
          {order.items.map((item) => {
            const linePrice =
              (item.unitBasePrice +
                item.selectedAddons.reduce((a, ad) => a + ad.price, 0)) *
              item.qty;
            return (
              <li key={item.uid} className="flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="font-body text-[14px] text-light-on-surface">
                    {item.name} × {item.qty}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant">
                    {[item.option1, item.option2, ...item.selectedAddons.map((a) => a.name)]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </div>
                <span className="font-mono text-[14px] font-semibold text-light-on-surface tabular-nums">
                  NT$ {linePrice}
                </span>
              </li>
            );
          })}
        </ul>

        {order.discountAmount > 0 && (
          <div className="flex items-center justify-between text-[13px] text-light-primary">
            <span>{order.discountLabel}</span>
            <span className="font-mono tabular-nums">-NT$ {order.discountAmount}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <span className="font-headline text-[16px] font-medium text-light-on-surface">
            訂單總金額
          </span>
          <span className="font-mono text-[20px] font-semibold text-light-on-surface tabular-nums">
            NT$ {order.finalTotal}
          </span>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('cats')}
          className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-sm py-2.5 px-gutter-lg rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium hover:brightness-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            pets
          </span>
          <span>候餐同時看看貓咪由來</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('rewards')}
          className="sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-sm py-2.5 px-gutter-lg rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-body text-[15px] font-medium hover:border-light-on-surface transition-colors cursor-pointer"
        >
          <span>查看會員集點</span>
        </button>
      </div>
    </main>
  );
};
