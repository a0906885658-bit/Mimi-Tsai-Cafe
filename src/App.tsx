import React, { useEffect, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import { INITIAL_ORDER_HISTORY, TABLE_OPTIONS } from './data/cafeData';
import { BookingRosterScreen } from './screens/BookingRosterScreen';
import { CatStoriesScreen } from './screens/CatStoriesScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { CouponRedeemScreen } from './screens/CouponRedeemScreen';
import { HomeIntroScreen } from './screens/HomeIntroScreen';
import { ItemDetailScreen } from './screens/ItemDetailScreen';
import { MemberRewardsScreen } from './screens/MemberRewardsScreen';
import { OrderingMenuScreen } from './screens/OrderingMenuScreen';
import { OrderStatusScreen } from './screens/OrderStatusScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import {
  AddonOption,
  BookingRecord,
  CartItem,
  MenuItem,
  OrderRecord,
  ScreenId,
} from './types';

const STORAGE_KEY = 'mimi_tsai_cafe_state_v1';

interface PersistedState {
  selectedTable: string;
  cart: CartItem[];
  pawPoints: number;
  redeemedCoupons: Record<'churu' | 'discount', boolean>;
  orderHistory: OrderRecord[];
  activeOrderId: string | null;
  lastBooking: BookingRecord | null;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        selectedTable: parsed.selectedTable || TABLE_OPTIONS[0],
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        pawPoints: typeof parsed.pawPoints === 'number' ? parsed.pawPoints : 7,
        redeemedCoupons: parsed.redeemedCoupons || { churu: false, discount: false },
        orderHistory:
          Array.isArray(parsed.orderHistory) && parsed.orderHistory.length > 0
            ? parsed.orderHistory
            : INITIAL_ORDER_HISTORY,
        activeOrderId: parsed.activeOrderId || null,
        lastBooking: parsed.lastBooking || null,
      };
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return {
    selectedTable: TABLE_OPTIONS[0],
    cart: [],
    pawPoints: 7,
    redeemedCoupons: { churu: false, discount: false },
    orderHistory: INITIAL_ORDER_HISTORY,
    activeOrderId: null,
    lastBooking: null,
  };
}

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadInitialState());
  const [activeScreen, setActiveScreen] = useState<ScreenId>('welcome');
  const [selectedItemId, setSelectedItemId] = useState<string>('vanilla-latte');
  const [selectedCouponKey, setSelectedCouponKey] = useState<'churu' | 'discount'>('churu');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeScreen]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const handleNavigate = (screen: ScreenId) => {
    setActiveScreen(screen);
  };

  const handleTableChange = (table: string) => {
    setPersisted((prev) => ({ ...prev, selectedTable: table }));
  };

  const handleQuickAdd = (item: MenuItem) => {
    const newItem: CartItem = {
      uid: `${item.id}-${item.g1Options[0]}-${item.g2Options[0]}`,
      itemId: item.id,
      name: item.name,
      unitBasePrice: item.price,
      qty: 1,
      option1: item.g1Options[0],
      option2: item.g2Options[0],
      selectedAddons: [],
    };
    setPersisted((prev) => {
      const existingIdx = prev.cart.findIndex((c) => c.uid === newItem.uid);
      const nextCart =
        existingIdx >= 0
          ? prev.cart.map((c, idx) => (idx === existingIdx ? { ...c, qty: c.qty + 1 } : c))
          : [...prev.cart, newItem];
      return { ...prev, cart: nextCart };
    });
    showToast(`已加入「${item.name}」`);
  };

  const handleCustomizeItem = (itemId: string) => {
    setSelectedItemId(itemId);
    setActiveScreen('item-detail');
  };

  const handleAddCustomizedToCart = (
    item: MenuItem,
    qty: number,
    option1: string,
    option2: string,
    selectedAddons: AddonOption[],
  ) => {
    const addonKey = selectedAddons
      .map((a) => a.name)
      .sort()
      .join(',');
    const uid = `${item.id}-${option1}-${option2}-${addonKey}`;
    setPersisted((prev) => {
      const existingIdx = prev.cart.findIndex((c) => c.uid === uid);
      const nextCart =
        existingIdx >= 0
          ? prev.cart.map((c, idx) =>
              idx === existingIdx ? { ...c, qty: c.qty + qty } : c,
            )
          : [
              ...prev.cart,
              {
                uid,
                itemId: item.id,
                name: item.name,
                unitBasePrice: item.price,
                qty,
                option1,
                option2,
                selectedAddons,
              },
            ];
      return { ...prev, cart: nextCart };
    });
    showToast(`已加入客製化「${item.name}」`);
    setActiveScreen('checkout');
  };

  const handleUpdateCartQty = (uid: string, delta: number) => {
    setPersisted((prev) => {
      const nextCart = prev.cart
        .map((c) => (c.uid === uid ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0);
      return { ...prev, cart: nextCart };
    });
  };

  const handleSubmitOrder = (
    draft: Omit<OrderRecord, 'id' | 'pickupCode' | 'createdAtLabel' | 'dateLabel' | 'completed'>,
  ) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const seq = 8 + persisted.orderHistory.length - INITIAL_ORDER_HISTORY.length;
    const pickupCode = `#A${String(seq).padStart(2, '0')}`;

    const newOrder: OrderRecord = {
      ...draft,
      id: `order-${Date.now()}`,
      pickupCode,
      createdAtLabel: `${hh}:${mm}`,
      dateLabel: `${mo}/${dd}`,
      completed: false,
    };

    setPersisted((prev) => ({
      ...prev,
      cart: [],
      pawPoints: Math.min(10, prev.pawPoints + 1),
      orderHistory: [newOrder, ...prev.orderHistory],
      activeOrderId: newOrder.id,
    }));
    showToast(`訂單 ${pickupCode} 已送出，獲得 1 點貓掌印！`);
    setActiveScreen('order-status');
  };

  const handleToggleOrderComplete = (orderId: string) => {
    setPersisted((prev) => ({
      ...prev,
      orderHistory: prev.orderHistory.map((o) =>
        o.id === orderId ? { ...o, completed: !o.completed } : o,
      ),
    }));
  };

  const handleConfirmBooking = (booking: BookingRecord) => {
    setPersisted((prev) => ({ ...prev, lastBooking: booking }));
    showToast(`訂位成功！已為您保留 ${booking.dateLabel} ${booking.slot} · ${booking.guests} 位`);
    setActiveScreen('menu');
  };

  const handleOpenCoupon = (key: 'churu' | 'discount') => {
    setSelectedCouponKey(key);
    setActiveScreen('coupon-redeem');
  };

  const handleRedeemCoupon = (key: 'churu' | 'discount') => {
    setPersisted((prev) => ({
      ...prev,
      redeemedCoupons: { ...prev.redeemedCoupons, [key]: true },
    }));
    showToast('互動券已核銷完成');
  };

  const handleClaimFullCard = () => {
    setPersisted((prev) => ({ ...prev, pawPoints: 0 }));
    showToast('已兌換免費手作甜點券，集點卡已為您重設！');
  };

  if (activeScreen === 'welcome') {
    return (
      <WelcomeScreen
        onEnter={(target) => {
          setActiveScreen(target || 'home');
        }}
      />
    );
  }

  const activeOrder =
    persisted.orderHistory.find((o) => o.id === persisted.activeOrderId) ||
    persisted.orderHistory[0] ||
    null;

  // Contextual header configurations matching each Stitch screen
  const headerConfig = (() => {
    switch (activeScreen) {
      case 'item-detail': {
        return {
          backTarget: 'menu' as ScreenId,
          backLabel: '餐品詳情',
          rightBadgeText: '客製化',
        };
      }
      case 'checkout':
        return {
          backTarget: 'menu' as ScreenId,
          backLabel: '結帳確認',
        };
      case 'order-status':
        return {
          backTarget: 'menu' as ScreenId,
          backLabel: '訂單進度',
          rightBadgeText: persisted.selectedTable,
        };
      case 'booking':
        return {
          backTarget: 'home' as ScreenId,
          backLabel: '線上訂位',
          rightBadgeText: '90 分鐘體驗',
        };
      case 'coupon-redeem':
        return {
          backTarget: 'rewards' as ScreenId,
          backLabel: '互動券兌換',
          rightBadgeText: persisted.redeemedCoupons[selectedCouponKey] ? '已核銷' : '可使用',
        };
      default:
        return {};
    }
  })();

  const showBottomNav =
    activeScreen === 'home' ||
    activeScreen === 'cats' ||
    activeScreen === 'menu' ||
    activeScreen === 'rewards' ||
    activeScreen === 'order-status';

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <AppHeader
        activeScreen={activeScreen}
        selectedTable={persisted.selectedTable}
        onTableChange={handleTableChange}
        onNavigate={handleNavigate}
        backTarget={headerConfig.backTarget}
        backLabel={headerConfig.backLabel}
        rightBadgeText={headerConfig.rightBadgeText}
      />

      {activeScreen === 'home' && <HomeIntroScreen onNavigate={handleNavigate} />}

      {activeScreen === 'cats' && <CatStoriesScreen onNavigate={handleNavigate} />}

      {activeScreen === 'menu' && (
        <OrderingMenuScreen
          cart={persisted.cart}
          onQuickAdd={handleQuickAdd}
          onCustomizeItem={handleCustomizeItem}
          onNavigate={handleNavigate}
        />
      )}

      {activeScreen === 'item-detail' && (
        <ItemDetailScreen
          selectedItemId={selectedItemId}
          onSelectItemId={setSelectedItemId}
          onAddToCart={handleAddCustomizedToCart}
        />
      )}

      {activeScreen === 'checkout' && (
        <CheckoutScreen
          cart={persisted.cart}
          selectedTable={persisted.selectedTable}
          onTableChange={handleTableChange}
          onUpdateCartQty={handleUpdateCartQty}
          onNavigate={handleNavigate}
          onSubmitOrder={handleSubmitOrder}
        />
      )}

      {activeScreen === 'order-status' && (
        <OrderStatusScreen
          order={activeOrder}
          onToggleComplete={handleToggleOrderComplete}
          onNavigate={handleNavigate}
        />
      )}

      {activeScreen === 'booking' && (
        <BookingRosterScreen
          lastBooking={persisted.lastBooking}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {activeScreen === 'rewards' && (
        <MemberRewardsScreen
          pawPoints={persisted.pawPoints}
          redeemedCoupons={persisted.redeemedCoupons}
          orderHistory={persisted.orderHistory}
          onOpenCoupon={handleOpenCoupon}
          onClaimFullCard={handleClaimFullCard}
        />
      )}

      {activeScreen === 'coupon-redeem' && (
        <CouponRedeemScreen
          couponKey={selectedCouponKey}
          isRedeemed={persisted.redeemedCoupons[selectedCouponKey]}
          onRedeem={handleRedeemCoupon}
          onNavigate={handleNavigate}
        />
      )}

      {showBottomNav && (
        <BottomNav activeScreen={activeScreen} onNavigate={handleNavigate} />
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-gutter-md py-2 rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-body text-[14px] shadow-md whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
