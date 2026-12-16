export type ScreenId =
  | 'welcome'
  | 'home'
  | 'cats'
  | 'menu'
  | 'item-detail'
  | 'checkout'
  | 'order-status'
  | 'booking'
  | 'rewards'
  | 'coupon-redeem';

export type MenuCategory = 'hot' | 'cold' | 'dessert' | 'cats';

export interface AddonOption {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  img?: string;
  g1Title: string;
  g1Options: [string, string, string];
  g2Title: string;
  g2Options: [string, string, string];
  addons: [AddonOption, AddonOption];
}

export interface CartItem {
  uid: string;
  itemId: string;
  name: string;
  unitBasePrice: number;
  qty: number;
  option1: string;
  option2: string;
  selectedAddons: AddonOption[];
}

export interface CatProfile {
  id: string;
  name: string;
  breed: string;
  role: string;
  dutyDaysLabel: string;
  story: string;
  img?: string;
}

export interface OrderRecord {
  id: string;
  pickupCode: string;
  table: string;
  diningMode: 'dine' | 'takeout';
  items: CartItem[];
  subtotal: number;
  discountLabel: string;
  discountAmount: number;
  finalTotal: number;
  paymentMethod: 'linepay' | 'applepay' | 'counter';
  note: string;
  createdAtLabel: string;
  dateLabel: string;
  completed: boolean;
}

export interface CouponInfo {
  key: 'churu' | 'discount';
  title: string;
  summarySub: string;
  redeemSub: string;
  code: string;
  img: string;
  rule1: string;
  rule2: string;
}

export interface BookingRecord {
  date: string;
  dateLabel: string;
  slot: string;
  guests: number;
  zone: string;
}
