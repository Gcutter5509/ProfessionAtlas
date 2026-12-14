"use client";

import { useEffect, useRef } from "react";
import { ADS, type AdSlotId } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Рекламное место AdSense.
 * Если в ADS.slots[id] указан data-ad-slot, рендерит реальный блок <ins class="adsbygoogle">.
 * Иначе — либо пустую плашку «Реклама» (при ADS.placeholders = true), либо ничего.
 */
export function AdSlot({
  id,
  className = "",
  format = "auto",
  responsive = false,
}: {
  id: AdSlotId;
  className?: string;
  format?: "auto" | "horizontal" | "vertical" | "rectangle";
  responsive?: boolean;
}) {
  const slotId = ADS.slots[id];
  const insRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    const el = insRef.current;
    if (!slotId || !ADS.clientId || !el) return;
    if (el.getAttribute("data-adsbygoogle-status")) return;
    // Не инициализируем скрытые через CSS (display: none) слоты — иначе AdSense бросает availableWidth=0
    if (el.offsetWidth === 0) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Игнорируем повторную инициализацию в StrictMode или при блокировщике рекламы
    }
  }, [slotId]);

  if (slotId && ADS.clientId) {
    return (
      <aside aria-label="Реклама" data-ad-slot={id} className={`overflow-hidden ${className}`}>
        <ins
          ref={insRef}
          className="adsbygoogle block h-full w-full"
          data-ad-client={ADS.clientId}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive={responsive ? "true" : undefined}
        />
      </aside>
    );
  }

  if (!ADS.placeholders) return null;
  return (
    <aside
      aria-label="Реклама"
      data-ad-slot={id}
      className={`flex items-center justify-center rounded-xl border border-dashed border-line bg-card/60 text-xs uppercase tracking-wider text-muted/70 ${className}`}
    >
      Реклама
    </aside>
  );
}

/** Боковые колонки 120×600 / 160×600 слева и справа от контента — только на широких экранах */
export function AdRails() {
  // 576px — половина ширины контента (max-w-6xl), 24px — отступ от контента
  const rail = "fixed top-24 z-10 hidden h-[600px] w-[120px] min-[1460px]:flex 2xl:w-[160px]";
  return (
    <>
      <AdSlot id="rail-left" format="vertical" className={`${rail} left-[calc(50%-600px)] -translate-x-full`} />
      <AdSlot id="rail-right" format="vertical" className={`${rail} right-[calc(50%-600px)] translate-x-full`} />
    </>
  );
}

/** Горизонтальный баннер в потоке страницы — там, где боковых колонок нет (телефоны, планшеты, узкие окна) */
export function AdBanner({ id, className = "" }: { id: AdSlotId; className?: string }) {
  return (
    <AdSlot
      id={id}
      format="horizontal"
      responsive
      className={`mx-auto h-[100px] w-full max-w-[728px] sm:h-[90px] min-[1460px]:hidden ${className}`}
    />
  );
}
