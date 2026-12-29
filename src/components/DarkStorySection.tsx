import React from 'react';
import { YUBO_ASSETS } from '../data/yuboData';
import { useScrollReveal } from '../utils/useScrollReveal';

interface DarkStorySectionProps {
  onOpenDownload: (platform?: 'ios' | 'android') => void;
}

export function DarkStorySection({ onOpenDownload }: DarkStorySectionProps) {
  const boringReveal = useScrollReveal<HTMLElement>(0.15);
  const communityReveal = useScrollReveal<HTMLElement>(0.15);

  return (
    <>
      {/* Band 3: Kruz Flame Orange Editorial Split */}
      <section
        id="boring"
        ref={boringReveal.ref}
        className="w-full bg-[#FF5A36] text-[#0C0C0E] py-20 sm:py-28 lg:py-32 px-6 sm:px-10"
      >
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div
            className={`lg:col-span-6 yubo-reveal ${
              boringReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <h2 className="font-yubo-condensed text-[#0C0C0E] text-[64px] sm:text-[84px] lg:text-[98px] leading-[0.88] tracking-[-0.01em]">
              <span className="block">Fast on</span>
              <span className="block">every phone.</span>
            </h2>
          </div>

          <div
            className={`lg:col-span-6 flex flex-col items-start yubo-reveal ${
              boringReveal.isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <p className="text-[#0C0C0E] text-[17px] sm:text-[19px] font-medium leading-[1.42] max-w-[460px]">
              No lag, no bloat, and no waiting around. Share posts, watch Reels,
              join live audio rooms, and message friends smoothly on any phone,
              even on tight data or older hardware.
            </p>

            <button
              type="button"
              onClick={() => onOpenDownload()}
              className="mt-7 yubo-btn-violet px-7 h-12 text-[16px] font-bold cursor-pointer inline-flex items-center justify-center"
            >
              Download Kruz
            </button>
          </div>
        </div>
      </section>

      {/* Band 4: True Native Black SQUADS. SPACES. MARKET. Split */}
      <section
        id="community"
        ref={communityReveal.ref}
        className="w-full bg-[#0C0C0E] text-white py-20 sm:py-28 lg:py-32 px-6 sm:px-10"
      >
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Rounded vertical candid lifestyle photo */}
          <div
            className={`lg:col-span-6 flex justify-center lg:justify-start yubo-reveal ${
              communityReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="w-full max-w-[440px] aspect-[3/4.1] rounded-[34px] overflow-hidden bg-[#151518] shadow-[0_28px_70px_rgba(0,0,0,0.65)] group">
              <img
                src={YUBO_ASSETS.friendsMealPortrait}
                alt="Campus friends sharing a meal and chatting on Kruz"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right: SQUADS. SPACES. MARKET. */}
          <div
            className={`lg:col-span-6 flex flex-col items-start yubo-reveal ${
              communityReveal.isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            <h3 className="font-yubo-display text-[#FF5A36] text-[44px] sm:text-[58px] lg:text-[66px] leading-[0.9] tracking-[-0.025em]">
              <span className="block">Squads.</span>
              <span className="block">Spaces.</span>
              <span className="block">Market.</span>
            </h3>

            <p className="mt-6 sm:mt-7 text-white/90 text-[16px] sm:text-[18px] font-normal leading-[1.48] max-w-[460px]">
              Join campus communities, post anonymously with Mask Mode when you want
              privacy, host live audio rooms, and back your favorite creators
              directly from your wallet.
            </p>

            <button
              type="button"
              onClick={() => onOpenDownload()}
              className="mt-7 yubo-btn-yellow px-7 h-12 text-[16px] font-bold cursor-pointer inline-flex items-center justify-center"
            >
              Get Kruz
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
