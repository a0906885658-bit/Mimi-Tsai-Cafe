import React, { useState } from 'react';
import { COUPONS } from '../data/cafeData';
import { ScreenId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface CouponRedeemScreenProps {
  couponKey: 'churu' | 'discount';
  isRedeemed: boolean;
  onRedeem: (key: 'churu' | 'discount') => void;
  onNavigate: (screen: ScreenId) => void;
}

export const CouponRedeemScreen: React.FC<CouponRedeemScreenProps> = ({
  couponKey,
  isRedeemed,
  onRedeem,
  onNavigate,
}) => {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const coupon = COUPONS[couponKey];

  return (
    <>
      <main className="max-w-lg mx-auto w-full px-gutter-lg py-gutter-md flex flex-col gap-gutter-md pb-gutter-xl">
        {/* Coupon Pass Card */}
        <section
          aria-label="互動券內容"
          className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-sm"
        >
          <ResilientImage
            src={coupon.img}
            alt={coupon.title}
            fallbackIcon="pets"
            className="w-24 h-24 rounded-full object-cover border border-light-outline"
          />
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-[22px] font-semibold text-light-on-surface">
              {coupon.title}
            </h1>
            <p className="font-body text-[14px] text-light-on-surface-variant text-pretty">
              {coupon.redeemSub}
            </p>
          </div>

          {/* Tap to Enlarge QR Box */}
          <button
            type="button"
            onClick={() => setIsQrModalOpen(true)}
            aria-label="點擊放大兌換 QR Code"
            className="w-full mt-1 rounded-xl bg-light-surface border border-light-outline-variant hover:border-light-on-surface p-gutter-md flex flex-col items-center gap-gutter-xs transition-colors cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-light-on-surface"
              style={{ fontSize: '48px' }}
              aria-hidden="true"
            >
              qr_code_2
            </span>
            <span className="font-body text-[12px] text-light-on-surface-variant">
              兌換核銷代碼
            </span>
            <span className="font-mono text-[16px] font-medium text-light-on-surface tracking-widest tabular-nums">
              {coupon.code}
            </span>
            <span className="mt-1 inline-flex items-center gap-gutter-xs font-body text-[12px] text-light-primary">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                zoom_in
              </span>
              <span>點擊放大 QR Code 供店員掃描</span>
            </span>
          </button>
        </section>

        {/* Rules Card */}
        <section
          aria-labelledby="rules-title"
          className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
        >
          <h2 id="rules-title" className="font-headline text-[16px] font-medium text-light-on-surface">
            使用說明
          </h2>
          <p className="font-body text-[14px] text-light-on-surface-variant">{coupon.rule1}</p>
          <p className="font-body text-[14px] text-light-on-surface-variant tabular-nums">
            {coupon.rule2}
          </p>
        </section>

        {/* Actions */}
        <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
          <button
            type="button"
            disabled={isRedeemed}
            onClick={() => onRedeem(coupon.key)}
            className={`w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm py-2.5 px-gutter-lg rounded-full border font-body text-[15px] font-medium transition-colors ${
              isRedeemed
                ? 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant cursor-default'
                : 'bg-pill-gold text-on-pill-gold border-light-on-surface hover:brightness-95 cursor-pointer'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check_circle
            </span>
            <span>{isRedeemed ? '已完成核銷 · 請享用' : '確認核銷使用'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rewards')}
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-gutter-sm py-2.5 px-gutter-lg rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-body text-[15px] font-medium hover:border-light-on-surface transition-colors cursor-pointer"
          >
            <span>返回會員集點</span>
          </button>
        </div>
      </main>

      {/* Enlarged QR Code Modal */}
      {isQrModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsQrModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-gutter-lg"
        >
          <div className="w-full max-w-sm rounded-3xl bg-light-surface border border-light-outline p-gutter-xl flex flex-col items-center text-center gap-gutter-md shadow-xl">
            <div className="w-full flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-[13px] text-light-on-surface-variant">
                店員掃描核銷
              </span>
              <button
                type="button"
                aria-label="關閉放大視窗"
                onClick={() => setIsQrModalOpen(false)}
                className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <h2 id="qr-modal-title" className="font-headline text-[20px] font-semibold text-light-on-surface">
              {coupon.title}
            </h2>

            <div className="w-full rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-on-surface"
                style={{ fontSize: '180px' }}
                aria-hidden="true"
              >
                qr_code_2
              </span>
              <span className="font-mono text-[18px] font-semibold text-light-on-surface tracking-widest tabular-nums">
                {coupon.code}
              </span>
            </div>

            <p className="font-body text-[14px] text-light-on-surface-variant text-pretty">
              請將螢幕亮度調高並出示給店員掃描核銷。
            </p>

            <button
              type="button"
              onClick={() => setIsQrModalOpen(false)}
              className="w-full min-h-[46px] inline-flex items-center justify-center py-2.5 px-gutter-lg rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium cursor-pointer"
            >
              關閉放大畫面
            </button>
          </div>
        </div>
      )}
    </>
  );
};
