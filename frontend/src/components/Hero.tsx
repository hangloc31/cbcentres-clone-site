"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Banner {
  id: string;
  image_url: string;
  title?: string;
  target_url?: string;
}

const fallbackBanner: Banner = {
  id: "fallback",
  title: "CB Centres - Chinh phục tiếng Anh",
  image_url: "",
};

const isExternalUrl = (url: string) =>
  /^(https?:)?\/\//.test(url) ||
  url.startsWith("mailto:") ||
  url.startsWith("tel:");

export default function Hero({ banners }: { banners: Banner[] }) {
  const slides = banners.length > 0 ? banners : [fallbackBanner];
  const canSlide = slides.length > 1;
  const [currentIndex, setCurrentIndex] = useState(() => (canSlide ? 1 : 0));
  const [touchOffset, setTouchOffset] = useState(0);
  const [isTouching, setIsTouching] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);
  const didSwipe = useRef(false);
  const loopSlides = canSlide
    ? [slides[slides.length - 1], ...slides, slides[0]]
    : slides;

  useEffect(() => {
    if (!canSlide || touchStartX.current !== null || isResetting || isAnimating)
      return;
    const interval = setInterval(() => {
      setIsAnimating(true);
      setCurrentIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [canSlide, isAnimating, isResetting]);

  const goToPrevious = () => {
    if (!canSlide || isAnimating || isResetting) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const goToNext = () => {
    if (!canSlide || isAnimating || isResetting) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const resetWithoutTransition = (index: number) => {
    setIsResetting(true);
    setCurrentIndex(index);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsResetting(false));
    });
  };

  const handleTransitionEnd = () => {
    if (!canSlide) return;
    setIsAnimating(false);

    if (currentIndex === 0) {
      resetWithoutTransition(slides.length);
      return;
    }

    if (currentIndex === slides.length + 1) {
      resetWithoutTransition(1);
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!canSlide) return;
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
    didSwipe.current = false;
    setIsTouching(true);
    setTouchOffset(0);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const nextOffset =
      (event.touches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchDeltaX.current = nextOffset;
    if (Math.abs(nextOffset) > 6) didSwipe.current = true;
    setTouchOffset(nextOffset);
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return;

    const swipeThreshold = 70;
    const finalOffset = touchDeltaX.current;
    if (finalOffset > swipeThreshold) goToPrevious();
    if (finalOffset < -swipeThreshold) goToNext();

    touchStartX.current = null;
    touchDeltaX.current = 0;
    setIsTouching(false);
    setTouchOffset(0);
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!didSwipe.current) return;
    event.preventDefault();
    event.stopPropagation();
    didSwipe.current = false;
  };

  const slideWidth = 100 / loopSlides.length;
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="relative min-h-90 w-full touch-pan-y select-none overflow-hidden bg-white shadow-[0_20px_55px_rgba(14,75,137,0.18)] md:min-h-140 lg:min-h-[650px]"
        onClickCapture={handleClickCapture}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <div
          className={`flex min-h-90 will-change-transform translate-gpu md:min-h-140 lg:min-h-[650px] ${isTouching || isResetting ? "transition-none" : "transition-transform duration-500 ease-out"}`}
          onTransitionEnd={(event) => {
            if (event.currentTarget !== event.target) return;
            handleTransitionEnd();
          }}
          style={{
            width: `${loopSlides.length * 100}%`,
            transform: `translate3d(calc(-${currentIndex * slideWidth}% + ${touchOffset}px), 0, 0)`,
          }}
        >
          {loopSlides.map((banner, index) => {
            const hasBannerImage = Boolean(banner.image_url);
            const isExternalTarget = banner.target_url
              ? isExternalUrl(banner.target_url)
              : false;
            const image = hasBannerImage ? (
              <div
                className="absolute inset-0 bg-contain bg-center bg-no-repeat sm:bg-cover"
                role="img"
                aria-label={banner.title || `Banner ${index + 1}`}
                style={{ backgroundImage: `url(${banner.image_url})` }}
              />
            ) : (
              <div className="absolute inset-0 bg-[linear-gradient(120deg,#0e4b89_0%,#0e4b89_48%,#ba110e_48%,#ba110e_100%)]" />
            );

            return (
              <article
                key={`${banner.id}-${index}`}
                className="relative min-h-90 shrink-0 overflow-hidden bg-[#0e4b89] md:min-h-140 lg:min-h-[650px]"
                style={{ width: `${slideWidth}%` }}
              >
                {banner.target_url && isExternalTarget ? (
                  <a
                    href={banner.target_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    onDragStart={(event) => event.preventDefault()}
                    className="absolute inset-0 block"
                    aria-label={banner.title || `Mở banner ${index + 1}`}
                  >
                    {image}
                  </a>
                ) : banner.target_url ? (
                  <Link
                    href={banner.target_url}
                    draggable={false}
                    onDragStart={(event) => event.preventDefault()}
                    className="absolute inset-0 block"
                    aria-label={banner.title || `Mở banner ${index + 1}`}
                  >
                    {image}
                  </Link>
                ) : (
                  image
                )}
              </article>
            );
          })}
        </div>

        {canSlide ? (
          <>
            <button
              onPointerDown={(event) => event.stopPropagation()}
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0e4b89] shadow-lg transition hover:bg-white md:flex"
              aria-label="Banner trước"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onPointerDown={(event) => event.stopPropagation()}
              onClick={goToNext}
              className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0e4b89] shadow-lg transition hover:bg-white md:flex"
              aria-label="Banner sau"
            >
              <ChevronRight size={24} />
            </button>
          </>
        ) : null}
      </div>
    </section>
  );
}
