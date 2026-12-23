import React, { useState } from 'react';
import {
  BOOKING_DATES,
  BOOKING_SLOTS,
  BOOKING_ZONES,
  CAT_PROFILES,
  ROSTER_BY_DATE,
} from '../data/cafeData';
import { BookingRecord } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface BookingRosterScreenProps {
  lastBooking: BookingRecord | null;
  onConfirmBooking: (booking: BookingRecord) => void;
}

export const BookingRosterScreen: React.FC<BookingRosterScreenProps> = ({
  lastBooking,
  onConfirmBooking,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(BOOKING_DATES[0].key);
  const [selectedSlot, setSelectedSlot] = useState<string>(BOOKING_SLOTS[1]);
  const [guests, setGuests] = useState<number>(2);
  const [selectedZone, setSelectedZone] = useState<string>(BOOKING_ZONES[0]);

  const onDutyIds =
    ROSTER_BY_DATE[selectedDate] || ROSTER_BY_DATE[BOOKING_DATES[0].key] || [];
  const selectedDateObj =
    BOOKING_DATES.find((d) => d.key === selectedDate) || BOOKING_DATES[0];

  const handleConfirm = () => {
    onConfirmBooking({
      date: selectedDate,
      dateLabel: selectedDateObj.label,
      slot: selectedSlot,
      guests,
      zone: selectedZone,
    });
  };

  return (
    <main className="max-w-5xl mx-auto w-full px-gutter-lg py-gutter-md flex flex-col gap-gutter-md pb-28">
      {lastBooking && (
        <section
          aria-label="目前訂位紀錄"
          className="rounded-xl bg-light-surface-container border border-light-outline p-gutter-md flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
              event_available
            </span>
            <span className="font-body text-[14px] text-light-on-surface">
              已預約：{lastBooking.dateLabel} {lastBooking.slot} · {lastBooking.guests} 位 ·{' '}
              {lastBooking.zone}
            </span>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Card 1: All 6 Cats & Duty Dates */}
        <section
          aria-labelledby="duty-title"
          className="lg:col-span-7 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-2">
            <h1 id="duty-title" className="font-headline text-[16px] md:text-[18px] font-medium text-light-on-surface">
              店貓值班表（全 6 位主子）
            </h1>
            <span className="font-body text-[13px] font-medium text-light-primary tabular-nums whitespace-nowrap">
              {selectedDate} 值班 {onDutyIds.length} 位
            </span>
          </div>

          <div className="grid grid-cols-2 gap-gutter-xs sm:gap-gutter-sm">
            {CAT_PROFILES.map((cat) => {
              const isDuty = onDutyIds.includes(cat.id);
              return (
                <div
                  key={cat.id}
                  className={`rounded-xl bg-light-surface border p-gutter-sm flex items-center gap-gutter-sm transition-colors ${
                    isDuty ? 'border-light-outline' : 'border-light-outline-variant opacity-80'
                  }`}
                >
                  <ResilientImage
                    src={cat.img}
                    catIllustrationId={cat.id}
                    alt={cat.name}
                    fallbackIcon="pets"
                    className={`w-12 h-12 rounded-full object-cover border-2 shrink-0 ${
                      isDuty ? 'border-pill-gold' : 'border-light-outline-variant'
                    }`}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-headline text-[14px] font-medium text-light-on-surface truncate">
                      {cat.name}
                    </span>
                    <span
                      className={`font-body text-[12px] ${
                        isDuty ? 'text-light-primary font-medium' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {isDuty ? '值班中' : '休假'} · {cat.dutyDaysLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Column: Date, Time Slot, Guests & Zone */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          {/* Card 2: Date & Time Slot */}
          <section
            aria-labelledby="time-title"
            className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
          >
            <h2 id="time-title" className="font-headline text-[16px] font-medium text-light-on-surface">
              選擇日期與時段
            </h2>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {BOOKING_DATES.map((d) => {
                const active = selectedDate === d.key;
                return (
                  <button
                    key={d.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedDate(d.key)}
                    className={`min-h-[42px] px-2 py-1.5 rounded-full font-body text-[12px] sm:text-[13px] font-medium tabular-nums transition-colors cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                        : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-4 gap-gutter-xs pt-1">
              {BOOKING_SLOTS.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSlot(slot)}
                    className={`min-h-[42px] px-2 py-1.5 rounded-full font-mono text-[13px] font-semibold tabular-nums transition-colors cursor-pointer border ${
                      active
                        ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                        : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Card 3: Guests & Zone */}
          <section
            aria-labelledby="zone-title"
            className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between">
              <h2 id="zone-title" className="font-headline text-[16px] font-medium text-light-on-surface">
                人數與座位區
              </h2>
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  aria-label="減少人數"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-9 h-9 rounded-full bg-light-surface border border-light-outline font-mono text-[16px] flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="w-11 text-center font-body text-[14px] tabular-nums">
                  {guests} 位
                </span>
                <button
                  type="button"
                  aria-label="增加人數"
                  onClick={() => setGuests((g) => Math.min(6, g + 1))}
                  className="w-9 h-9 rounded-full bg-pill-gold border border-light-on-surface font-mono text-[16px] flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {BOOKING_ZONES.map((zone) => {
                const active = selectedZone === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedZone(zone)}
                    className={`min-h-[42px] px-2 py-1.5 rounded-full font-body text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer border whitespace-nowrap truncate ${
                      active
                        ? 'bg-pill-gold text-on-pill-gold border-light-on-surface'
                        : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {zone}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-light-surface/95 backdrop-blur-sm border-t border-light-outline-variant p-gutter-md">
        <div className="max-w-5xl mx-auto">
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm py-2.5 px-gutter-lg rounded-full bg-pill-gold text-on-pill-gold border border-light-on-surface font-body text-[15px] font-medium hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              event_available
            </span>
            <span>確認訂位並前往點餐</span>
          </button>
        </div>
      </div>
    </main>
  );
};
