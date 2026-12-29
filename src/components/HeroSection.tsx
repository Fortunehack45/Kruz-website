import React, { useState } from 'react';
import { YUBO_ASSETS } from '../data/yuboData';

interface HeroSectionProps {
  onOpenDownload: (platform?: 'ios' | 'android') => void;
}

export function HeroSection({ onOpenDownload }: HeroSectionProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative w-full bg-[#FF5A36] text-[#0C0C0E] overflow-hidden min-h-[100svh] flex flex-col lg:flex-row"
    >
      {/* Left Column: Massive italic headline, Kruz copy, and high-contrast solid pill CTA */}
      <div className="flex-1 flex flex-col justify-center items-start px-6 sm:px-12 lg:pl-16 xl:pl-20 lg:pr-10 pt-28 pb-12 lg:py-24 z-10">
        <div className="max-w-[630px] animate-yubo-fade-slide">
          <h1 className="font-yubo-display text-[#0C0C0E] text-[48px] sm:text-[68px] lg:text-[74px] xl:text-[88px] leading-[0.88] tracking-[-0.03em]">
            <span className="block sm:whitespace-nowrap">Find your</span>
            <span className="block">squad</span>
          </h1>

          <p className="mt-7 sm:mt-8 text-[#0C0C0E] text-[17px] sm:text-[20px] font-medium leading-[1.32] max-w-[540px]">
            Posts, campus Squads, Reels, live audio Spaces, and direct creator support.
            One fast social app built for Android, iOS, and the web.
          </p>

          <div className="mt-8 sm:mt-9">
            <button
              type="button"
              onClick={() => onOpenDownload()}
              className="yubo-btn-violet px-7 h-12 text-[16px] font-bold cursor-pointer inline-flex items-center justify-center shadow-sm"
            >
              Download Kruz
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Iconic nested brand-framed rotated photo cards collage (exact same layout) */}
      <div className="relative w-full lg:w-[40%] xl:w-[39%] h-[440px] sm:h-[540px] lg:h-auto lg:min-h-[100svh] overflow-hidden bg-[#FF5A36] shrink-0">
        {/* Outer tilted photo frame layer 1 (deepest) */}
        <div
          className="absolute inset-[-12%] transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `translate3d(${(pointer.x * -10).toFixed(1)}px, ${(pointer.y * -8).toFixed(1)}px, 0) rotate(-18deg)`,
          }}
        >
          <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-6 p-4">
            <div className="rounded-[44px] overflow-hidden border-[18px] border-[#FF5A36] shadow-lg">
              <img
                src={YUBO_ASSETS.heroOuterCircle}
                alt="Campus squad friends smiling together outdoors"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <div className="rounded-[44px] overflow-hidden border-[18px] border-[#FF5A36] shadow-lg">
              <img
                src={YUBO_ASSETS.heroOuterLive}
                alt="Friends hosting a live Kruz Space"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <div className="rounded-[44px] overflow-hidden border-[18px] border-[#FF5A36] shadow-lg">
              <img
                src={YUBO_ASSETS.heroOuterBeanie}
                alt="Kruz creator smiling outdoors"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <div className="rounded-[44px] overflow-hidden border-[18px] border-[#FF5A36] shadow-lg">
              <img
                src={YUBO_ASSETS.avatarSmile}
                alt="Smiling Kruz member under blue sky"
                className="w-full h-full object-cover scale-110"
              />
            </div>
          </div>
        </div>

        {/* Middle tilted brand-framed card layer */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `translate3d(${(pointer.x * -4).toFixed(1)}px, ${(pointer.y * -4).toFixed(1)}px, 0)`,
          }}
        >
          <div className="w-[82%] sm:w-[74%] lg:w-[86%] aspect-[3/4] rounded-[56px] border-[22px] sm:border-[26px] border-[#FF5A36] rotate-[13deg] overflow-hidden bg-[#151518] shadow-2xl">
            <img
              src={YUBO_ASSETS.heroOuterCircle}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover opacity-90 scale-105"
            />
          </div>
        </div>

        {/* Foreground focal rounded photo card */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6 sm:p-10 transition-transform duration-200 ease-out will-change-transform"
          style={{
            transform: `translate3d(${(pointer.x * 10).toFixed(1)}px, ${(pointer.y * 8).toFixed(1)}px, 0)`,
          }}
        >
          <div className="animate-yubo-float-slow w-[70%] sm:w-[54%] lg:w-[74%] max-w-[360px] aspect-[3/4.05] rounded-[46px] border-[18px] sm:border-[22px] border-[#FF5A36] overflow-hidden shadow-[0_24px_60px_rgba(12,12,14,0.32)] bg-[#151518] group">
            <img
              src={YUBO_ASSETS.heroFriendsGroup}
              alt="Campus friends smiling and waving together on Kruz"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
