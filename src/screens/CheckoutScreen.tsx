import React, { useMemo, useState } from 'react';
import { MENU_CATALOG } from '../data/cafeData';
import { CartItem, OrderRecord, ScreenId } from '../types';

interface CheckoutScreenProps {
  cart: CartItem[];
  selectedTable: string;
  onTableChange: (table: string) => void;
  onUpdateCartQty: (uid: string, delta: number) => void;
  onNavigate: (screen: ScreenId) => void;
  onSubmitOrder: (order: Omit<OrderRecord, 'id' | 'pickupCode' | 'createdAtLabel' | 'dateLabel' | 'completed'>) => void;
}

type PaymentMethod = 'linepay' | 'applepay' | 'counter';
type CouponChoice = 'none' | 'weekday88' | 'points30';

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  cart,
  selectedTable,
  onTableChange,
  onUpdateCartQty,
  onNavigate,
  onSubmitOrder,
}) => {
  const [diningMode, setDiningMode] = useState<'dine' | 'takeout'>(
    selectedTable === '外帶自取' ? 'takeout' : 'dine',
  );
  const [couponChoice, setCouponChoice] = useState<CouponChoice>('weekday88');
  const [orderNote, setOrderNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('linepay');
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [lpSource, setLpSource] = useState('中信 LINE Pay 卡 •••• 7712');
  const [useLpPoints, setUseLpPoints] = useState(false);

  const handleModeClick = (mode: 'dine' | 'takeout') => {
    setDiningMode(mode);
    if (mode === 'takeout' && selectedTable !== '外帶自取') {
      onTableChange('外帶自取');
    } else if (mode === 'dine' && selectedTable === '外帶自取') {
      onTableChange('A1 窗邊桌');
    }
  };

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const addons = item.selectedAddons.reduce((a, ad) => a + ad.price, 0);
        return sum + (item.unitBasePrice + addons) * item.qty;
      }, 0),
    [cart],
  );

  // Calculate drink-only subtotal for weekday 88% discount (12% off drinks)
  const drinkSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const meta = MENU_CATALOG.find((m) => m.id === item.itemId);
        if (meta && (meta.category === 'hot' || meta.category === 'cold')) {
          return sum + item.unitBasePrice * item.qty;
        }
        return sum;
      }, 0),
    [cart],
  );

  const couponInfo = useMemo(() => {
    if (subtotal === 0 || couponChoice === 'none') {
      return { discount: 0, label: '未使用優惠券' };
    }
    if (couponChoice === 'weekday88') {
      const targetBase = drinkSubtotal > 0 ? drinkSubtotal : subtotal;
      const d = Math.round(targetBase * 0.12);
      return { discount: d, label: '平日飲品 88 折優惠券' };
    }
    return { discount: Math.min(30, subtotal), label: '貓掌點數折抵' };
  }, [couponChoice, subtotal, drinkSubtotal]);

  const checkoutTotal = Math.max(0, subtotal - couponInfo.discount);
  const lpPointsDiscount =
    paymentMethod === 'linepay' && useLpPoints ? Math.min(20, checkoutTotal) : 0;
  const totalDiscount = couponInfo.discount + lpPointsDiscount;
  const finalPayTotal = Math.max(0, subtotal - totalDiscount);

  const payMeta = {
    linepay: {
      header: 'LINE Pay 安全付款系統',
      badge: 'LINE Pay',
      icon: 'verified_user',
      title: 'LINE Pay 會員付款授權',
      desc: '已切換至您的 LINE Pay 系統，請選擇扣款帳戶與點數折抵後完成授權付款。',
      qrLabel: 'LINE Pay 交易憑證 QR Code',
      qrCode: 'LP-2026-0821-4829',
      refLabel: '扣款帳戶',
      refVal: lpSource,
      ctaIcon: 'lock',
      ctaText: `授權 LINE Pay 付款 NT$ ${finalPayTotal}`,
    },
    applepay: {
      header: 'Apple Pay 結帳',
      badge: 'Apple Pay',
      icon: 'contactless',
      title: 'Apple Pay 感應付款',
      desc: '請確認折抵明細並使用 Face ID 驗證，或出示下方電子憑證 QR Code。',
      qrLabel: 'Apple Pay 電子付款憑證 QR Code',
      qrCode: 'AP-2026-0821-9014',
      refLabel: '付款卡片',
      refVal: 'Visa •••• 4829',
      ctaIcon: 'face',
      ctaText: `透過 Face ID 確認付款 NT$ ${finalPayTotal}`,
    },
    counter: {
      header: '櫃檯現金結帳',
      badge: '待櫃檯付款',
      icon: 'storefront',
      title: '請至櫃檯結帳 · 單號 #A-082',
      desc: '請將此單號與 QR Code 出示給櫃檯店員掃描核對金額，付款後即可查看取餐進度。',
      qrLabel: '櫃檯收銀掃描 QR Code',
      qrCode: 'POS-A082-2026',
      refLabel: '櫃檯結帳單號',
      refVal: '#A-082（現金付款）',
      ctaIcon: 'receipt_long',
      ctaText: '已完成櫃檯結帳 · 查看取餐進度',
    },
  }[paymentMethod];

  const handleConfirmPayment = () => {
    setIsPayModalOpen(false);
    onSubmitOrder({
      table: diningMode === 'takeout' ? '外帶自取' : selectedTable,
      diningMode,
      items: cart,
      subtotal,
      discountLabel:
        lpPointsDiscount > 0
          ? couponInfo.discount > 0
            ? `${couponInfo.label} + LINE POINTS`
            : 'LINE POINTS 折抵'
          : couponInfo.label,
      discountAmount: totalDiscount,
      finalTotal: finalPayTotal,
      paymentMethod,
      note: orderNote.trim(),
    });
  };

  if (cart.length === 0) {
    return (
      <main className="max-w-3xl mx-auto w-full px-gutter-lg py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md flex-1">
        <div className="w-20 h-20 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
          <span className="material-symbols-outlined text-[36px]" aria-hidden="true">
            shopping_bag
          </span>
        </div>
        <h1 className="font-headline text-[22px] font-semibold text-light-on-surface">
          目前購物袋是空的
        </h1>
        <p className="font-body text-[14px] text-light-on-surface-variant max-w-sm">
          先挑選喜歡的手沖咖啡、手作甜點或貓咪互動零食，再回來結帳吧。
        </p>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="min-h-[46px] px-gutter-lg py-2.5 rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium hover:brightness-95 transition-all cursor-pointer"
        >
          回到線上點餐菜單
        </button>
      </main>
    );
  }

  return (
    <>
      <main className="max-w-4xl mx-auto w-full px-gutter-lg py-gutter-md flex flex-col gap-gutter-md pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
          {/* Left Column: Dining Mode & Order Items */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            {/* Dining Mode */}
            <section
              aria-labelledby="mode-title"
              className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
            >
              <h1 id="mode-title" className="font-headline text-[16px] font-medium text-light-on-surface">
                用餐方式
              </h1>
              <div className="grid grid-cols-2 gap-gutter-xs sm:gap-gutter-sm">
                <button
                  type="button"
                  aria-pressed={diningMode === 'dine'}
                  onClick={() => handleModeClick('dine')}
                  className={`min-h-[42px] px-3 py-1.5 rounded-full font-body text-[13px] font-medium transition-colors cursor-pointer border truncate ${
                    diningMode === 'dine'
                      ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                  }`}
                >
                  內用 · {selectedTable === '外帶自取' ? 'A1 窗邊桌' : selectedTable}
                </button>
                <button
                  type="button"
                  aria-pressed={diningMode === 'takeout'}
                  onClick={() => handleModeClick('takeout')}
                  className={`min-h-[42px] px-3 py-1.5 rounded-full font-body text-[13px] font-medium transition-colors cursor-pointer border ${
                    diningMode === 'takeout'
                      ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                  }`}
                >
                  外帶自取
                </button>
              </div>
            </section>

            {/* Order Items Summary */}
            <section
              aria-labelledby="summary-title"
              className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center justify-between">
                <h2 id="summary-title" className="font-headline text-[16px] font-medium text-light-on-surface">
                  餐點明細
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="font-body text-[13px] text-light-primary hover:underline cursor-pointer"
                >
                  繼續加點
                </button>
              </div>

              <ul className="flex flex-col gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                {cart.map((item) => {
                  const unitPrice =
                    item.unitBasePrice +
                    item.selectedAddons.reduce((a, ad) => a + ad.price, 0);
                  const customSummary = [
                    item.option1,
                    item.option2,
                    ...item.selectedAddons.map((a) => a.name),
                  ]
                    .filter(Boolean)
                    .join(' · ');

                  return (
                    <li key={item.uid} className="flex items-center justify-between gap-gutter-sm">
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="font-body text-[14px] font-medium text-light-on-surface truncate">
                          {item.name}
                        </span>
                        {customSummary && (
                          <span className="font-body text-[12px] text-light-on-surface-variant">
                            {customSummary}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-gutter-xs shrink-0">
                        <button
                          type="button"
                          aria-label={`減少${item.name}數量`}
                          onClick={() => onUpdateCartQty(item.uid, -1)}
                          className="w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant font-mono text-[14px] flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-mono text-[13px] tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`增加${item.name}數量`}
                          onClick={() => onUpdateCartQty(item.uid, 1)}
                          className="w-8 h-8 rounded-full bg-pill-gold border border-light-on-surface font-mono text-[14px] flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-[14px] font-semibold text-light-on-surface tabular-nums w-20 text-right shrink-0">
                        NT$ {unitPrice * item.qty}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Coupon Selector */}
              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
                <label
                  htmlFor="checkout-coupon-select"
                  className="font-body text-[12px] text-light-on-surface-variant"
                >
                  優惠券 / 折抵（選填）
                </label>
                <select
                  id="checkout-coupon-select"
                  value={couponChoice}
                  onChange={(e) => setCouponChoice(e.target.value as CouponChoice)}
                  className="w-full min-h-[42px] rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-1.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:ring-light-primary cursor-pointer"
                >
                  <option value="none">不使用優惠券</option>
                  <option value="weekday88">
                    平日飲品 88 折優惠券（折抵 NT${' '}
                    {Math.round((drinkSubtotal > 0 ? drinkSubtotal : subtotal) * 0.12)}）
                  </option>
                  <option value="points30">貓掌點數折抵（折抵 NT$ 30）</option>
                </select>
              </div>

              {/* Pricing Breakdown */}
              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    餐點小計
                  </span>
                  <span className="font-mono text-[14px] text-light-on-surface tabular-nums">
                    NT$ {subtotal}
                  </span>
                </div>
                {couponInfo.discount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="font-body text-[13px] text-light-primary">
                      {couponInfo.label}
                    </span>
                    <span className="font-mono text-[14px] text-light-primary tabular-nums">
                      -NT$ {couponInfo.discount}
                    </span>
                  </div>
                )}
              </div>

              {/* Order Note */}
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="order-note"
                  className="font-body text-[12px] text-light-on-surface-variant"
                >
                  備註給店員（選填）
                </label>
                <input
                  id="order-note"
                  type="text"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="例如：甜點請與飲品同時送上"
                  className="w-full min-h-[42px] rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-1.5 font-body text-[14px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-light-primary"
                />
              </div>
            </section>
          </div>

          {/* Right Column: Payment Method */}
          <section
            aria-labelledby="pay-title"
            className="lg:col-span-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
          >
            <h2 id="pay-title" className="font-headline text-[16px] font-medium text-light-on-surface">
              付款方式
            </h2>
            <div className="flex flex-col gap-gutter-xs">
              {[
                { id: 'linepay' as const, label: 'LINE Pay 行動支付', icon: 'qr_code_2' },
                { id: 'applepay' as const, label: 'Apple Pay', icon: 'contactless' },
                { id: 'counter' as const, label: '櫃檯現金結帳', icon: 'payments' },
              ].map((opt) => {
                const checked = paymentMethod === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`min-h-[52px] flex items-center justify-between p-gutter-sm rounded-xl bg-light-surface border cursor-pointer transition-colors ${
                      checked ? 'border-light-on-surface' : 'border-light-outline-variant'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <input
                        type="radio"
                        name="pay"
                        value={opt.id}
                        checked={checked}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="w-4 h-4 text-light-primary focus:ring-light-primary cursor-pointer"
                      />
                      <span className="font-body text-[14px] text-light-on-surface">
                        {opt.label}
                      </span>
                    </span>
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        checked ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {opt.icon}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        {/* Bottom Pay Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-light-surface/95 backdrop-blur-sm border-t border-light-outline-variant p-gutter-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col">
              <span className="font-body text-[12px] text-light-on-surface-variant">應付金額</span>
              <span className="font-mono text-[20px] font-semibold text-light-on-surface tabular-nums">
                NT$ {checkoutTotal}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsPayModalOpen(true)}
              className="flex-1 max-w-md min-h-[48px] inline-flex items-center justify-center gap-gutter-xs py-2.5 px-gutter-lg rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>確認送出付款</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </main>

      {/* Payment Gateway / Counter Checkout Overlay */}
      {isPayModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pm-title"
          className="fixed inset-0 z-40 bg-light-surface overflow-y-auto"
        >
          <div className="min-h-screen max-w-md mx-auto bg-light-surface flex flex-col justify-between pb-gutter-xl">
            <header className="px-gutter-lg pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant">
              <button
                type="button"
                onClick={() => setIsPayModalOpen(false)}
                aria-label="返回結帳"
                className="min-h-[44px] inline-flex items-center gap-gutter-xs text-light-on-surface hover:text-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_back
                </span>
                <span className="font-headline text-[16px] font-medium">{payMeta.header}</span>
              </button>
              <span className="px-gutter-md py-1 rounded-full bg-pill-gold text-on-pill-gold border border-light-outline font-body text-[12px] font-medium whitespace-nowrap">
                {payMeta.badge}
              </span>
            </header>

            <div className="px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md flex-1">
              <section className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-light-primary"
                  style={{ fontSize: '40px' }}
                  aria-hidden="true"
                >
                  {payMeta.icon}
                </span>
                <h2 id="pm-title" className="font-headline text-[22px] font-semibold text-light-on-surface">
                  {payMeta.title}
                </h2>
                <p className="font-body text-[14px] text-light-on-surface-variant text-pretty">
                  {payMeta.desc}
                </p>

                {/* Customer LINE Pay System Wallet */}
                {paymentMethod === 'linepay' && (
                  <div className="w-full rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm mt-1 text-left">
                    <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
                      <span className="inline-flex items-center gap-gutter-xs font-body text-[12px] text-light-on-surface">
                        <span
                          className="material-symbols-outlined text-[16px] text-light-primary"
                          aria-hidden="true"
                        >
                          verified_user
                        </span>
                        <span>已跳轉至您的 LINE Pay 系統</span>
                      </span>
                      <span className="font-body text-[12px] font-medium text-light-primary">
                        安全連線
                      </span>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-[12px] text-light-on-surface-variant">
                        選擇扣款帳戶
                      </span>
                      {[
                        '中信 LINE Pay 卡 •••• 7712',
                        'iPASS MONEY 餘額（NT$ 1,280）',
                      ].map((source) => (
                        <label
                          key={source}
                          className="min-h-[42px] flex items-center gap-gutter-xs p-gutter-xs rounded-lg bg-light-surface-container-low border border-light-outline-variant cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="lp-source"
                            value={source}
                            checked={lpSource === source}
                            onChange={() => setLpSource(source)}
                            className="text-light-primary focus:ring-light-primary"
                          />
                          <span className="font-body text-[13px] text-light-on-surface">
                            {source}
                          </span>
                        </label>
                      ))}
                    </div>

                    <label className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant cursor-pointer">
                      <span className="flex flex-col">
                        <span className="font-body text-[14px] text-light-on-surface">
                          使用 LINE POINTS 折抵
                        </span>
                        <span className="font-body text-[12px] text-light-on-surface-variant">
                          現有 45 點 · 本次可折抵 20 點 (NT$ 20)
                        </span>
                      </span>
                      <input
                        type="checkbox"
                        checked={useLpPoints}
                        onChange={(e) => setUseLpPoints(e.target.checked)}
                        className="w-5 h-5 rounded text-light-primary focus:ring-light-primary cursor-pointer"
                      />
                    </label>
                  </div>
                )}

                {/* Scannable Payment QR Code Box */}
                <div className="w-full rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md flex flex-col items-center gap-gutter-xs mt-1">
                  <span
                    className="material-symbols-outlined text-light-on-surface"
                    style={{ fontSize: '112px' }}
                    aria-hidden="true"
                  >
                    qr_code_2
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant">
                    {payMeta.qrLabel}
                  </span>
                  <span className="font-mono text-[14px] text-light-on-surface tracking-widest tabular-nums">
                    {payMeta.qrCode}
                  </span>
                </div>

                {/* Summary Details */}
                <div className="w-full rounded-xl bg-light-surface border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs mt-1 text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-[12px] text-light-on-surface-variant">
                      商店名稱
                    </span>
                    <span className="font-body text-[14px] text-light-on-surface">
                      Mimi Tsai Cafe
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-[12px] text-light-on-surface-variant shrink-0">
                      {payMeta.refLabel}
                    </span>
                    <span className="font-mono text-[13px] text-light-on-surface tabular-nums truncate">
                      {payMeta.refVal}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-[12px] text-light-on-surface-variant">
                      餐點小計
                    </span>
                    <span className="font-mono text-[14px] text-light-on-surface tabular-nums">
                      NT$ {subtotal}
                    </span>
                  </div>
                  {totalDiscount > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="font-body text-[12px] text-light-primary">
                        {lpPointsDiscount > 0
                          ? couponInfo.discount > 0
                            ? `${couponInfo.label} + LINE POINTS`
                            : 'LINE POINTS 折抵'
                          : couponInfo.label}
                      </span>
                      <span className="font-mono text-[14px] text-light-primary tabular-nums">
                        -NT$ {totalDiscount}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t border-light-outline-variant pt-gutter-xs mt-gutter-xs">
                    <span className="font-body text-[13px] text-light-on-surface-variant">
                      應付總額
                    </span>
                    <span className="font-mono text-[20px] font-semibold text-light-on-surface tabular-nums">
                      NT$ {finalPayTotal}
                    </span>
                  </div>
                </div>
              </section>

              <button
                type="button"
                onClick={handleConfirmPayment}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm py-2.5 px-gutter-lg rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {payMeta.ctaIcon}
                </span>
                <span>{payMeta.ctaText}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
