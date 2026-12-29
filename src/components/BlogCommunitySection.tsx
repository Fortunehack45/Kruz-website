import React from 'react';
import { Clock } from 'lucide-react';
import { BLOG_ARTICLES, YUBO_ASSETS } from '../data/yuboData';
import type { BlogArticle } from '../data/yuboData';
import { KruzLogoMark, YuboShieldBadge } from './YuboGraphics';
import { useScrollReveal } from '../utils/useScrollReveal';

interface BlogCommunitySectionProps {
  onOpenArticle: (articleId: string) => void;
  onOpenBlogIndex: () => void;
}

export function BlogCardVisual({
  article,
  variant = 'card',
}: {
  article: BlogArticle;
  variant?: 'card' | 'hero';
}) {
  if (article.visualType === 'photo' && article.image) {
    return (
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  if (article.visualType === 'age-verification') {
    return (
      <div className="w-full h-full bg-[#120D0B] flex items-end justify-center pt-6 px-6 overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        <div
          className={`${
            variant === 'hero' ? 'w-[280px] sm:w-[320px] h-[94%]' : 'w-[220px] sm:w-[250px] h-[90%]'
          } rounded-t-[38px] bg-[#0C0C0E] border-[5px] border-b-0 border-zinc-700/80 px-4 pt-3 pb-4 flex flex-col items-center shadow-2xl`}
        >
          <div className="w-full flex items-center justify-between text-[10px] text-white/70 font-semibold px-1 mb-2">
            <span>9:41</span>
            <span className="inline-flex items-center gap-1 bg-black border border-white/15 px-2.5 py-0.5 rounded-full text-[9px] text-[#22C55E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
              Live Space
            </span>
            <span>100%</span>
          </div>
          <div className="text-white text-[13px] sm:text-[15px] font-extrabold tracking-tight text-center mb-3">
            UNILAG Evening Space
          </div>
          <div className="relative flex-1 w-full rounded-2xl overflow-hidden bg-[#151518]">
            <img
              src={YUBO_ASSETS.avatarHoney}
              alt="Kruz Spaces and VibeMatch preview"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[62%] h-[78%] rounded-full overflow-hidden ring-2 ring-[#FF5A36] shadow-lg">
                <img
                  src={YUBO_ASSETS.avatarHoney}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (article.visualType === 'safeblur') {
    return (
      <div className="w-full h-full bg-[#120D0B] flex items-center justify-center px-6 py-5 overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        <div
          className={`${
            variant === 'hero' ? 'w-[280px] sm:w-[320px]' : 'w-[225px] sm:w-[250px]'
          } rounded-[32px] bg-[#151518] border-[4px] border-zinc-700/80 p-3.5 shadow-2xl`}
        >
          <div className="space-y-1.5 mb-2.5 opacity-55">
            <div className="bg-[#1E1E23] text-white/80 text-[10px] px-2.5 py-1.5 rounded-xl w-fit">
              Masked · k/unilag-pulse
            </div>
            <div className="bg-[#FF5A36] text-white text-[10px] px-2.5 py-1.5 rounded-xl ml-auto w-fit blur-[2px]">
              Filtered message request
            </div>
          </div>
          <div className="bg-white text-[#0C0C0E] rounded-[22px] p-4 flex flex-col items-center text-center shadow-lg">
            <YuboShieldBadge className="w-10 h-10 mb-1.5" />
            <div className="font-extrabold text-[15px] leading-tight">
              DM Privacy &amp;
              <br />
              Mask Mode
            </div>
            <p className="text-[9.5px] text-zinc-500 mt-1 leading-snug">
              Message requests, privacy filters, and active community moderation.
            </p>
            <div className="mt-2.5 w-full bg-[#0C0C0E] text-white text-[10px] font-bold py-2 rounded-full">
              Keep Privacy On
            </div>
            <div className="mt-1.5 text-[10px] font-semibold text-zinc-400">Customize controls</div>
          </div>
        </div>
      </div>
    );
  }

  // 3D Medal & Rust Core engineering card graphic
  return (
    <div className="w-full h-full bg-[#24130D] flex items-center justify-center p-6 overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
      <div className="flex items-center gap-3">
        <div className="w-16 h-16 rounded-full bg-[#0C0C0E] border-2 border-[#FF5A36]/70 flex items-center justify-center shadow-lg">
          <KruzLogoMark className="w-9 h-9" />
        </div>
        <div className="bg-[#FF5A36] text-[#0C0C0E] px-4 py-2.5 rounded-2xl rounded-bl-sm font-black text-base tracking-wide shadow-md">
          Native Speed
        </div>
      </div>
    </div>
  );
}

export function BlogCommunitySection({
  onOpenArticle,
  onOpenBlogIndex,
}: BlogCommunitySectionProps) {
  const reveal = useScrollReveal<HTMLElement>(0.12);
  const [leftArticle, topRightArticle, bottomRightArticle] = BLOG_ARTICLES;

  return (
    <section
      id="blog"
      ref={reveal.ref}
      className="w-full bg-[#FF5A36] text-[#0C0C0E] py-20 sm:py-28 lg:py-32 px-6 sm:px-10"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Header Row */}
        <div
          className={`flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-12 sm:mb-14 yubo-reveal ${
            reveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <h2 className="font-yubo-condensed text-[#0C0C0E] text-[62px] sm:text-[82px] lg:text-[94px] leading-[0.88] tracking-[-0.01em]">
            <span className="block">Kruz on the</span>
            <span className="block">mind.</span>
          </h2>

          <button
            type="button"
            onClick={onOpenBlogIndex}
            className="yubo-btn-violet px-7 h-12 text-[15px] font-bold cursor-pointer self-start sm:mt-2 shrink-0"
          >
            View our blog
          </button>
        </div>

        {/* Asymmetric 2-Column Staggered Blog Grid (exact same layout) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-8 items-center">
          {/* Left Column: Centered tall dark card */}
          <div
            className={`md:col-span-5 yubo-reveal ${reveal.isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '80ms' }}
          >
            <article className="group">
              <button
                type="button"
                onClick={() => onOpenArticle(leftArticle.id)}
                className="relative w-full h-[440px] sm:h-[490px] rounded-[28px] overflow-hidden bg-[#0C0C0E] text-left shadow-[0_18px_50px_rgba(12,12,14,0.22)] transition-transform duration-500 ease-out hover:-translate-y-1.5 cursor-pointer block"
              >
                <div className="absolute inset-0">
                  <BlogCardVisual article={leftArticle} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/60 to-[#0C0C0E]/20" />

                <span className="absolute top-5 right-5 bg-[#FF5A36] text-[#0C0C0E] font-yubo-condensed text-[13px] tracking-wide px-3.5 py-1 rounded-full">
                  {leftArticle.category}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col justify-end">
                  <h3 className="font-yubo-condensed text-white text-[34px] sm:text-[38px] leading-[0.95] tracking-[-0.005em]">
                    {leftArticle.shortCardTitle}
                  </h3>
                  <div className="mt-4 inline-flex items-center gap-2 text-white/85 text-[13px] font-medium">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{leftArticle.readTime}</span>
                  </div>
                </div>
              </button>
            </article>
          </div>

          {/* Right Column: Two stacked dark cards */}
          <div className="md:col-span-7 flex flex-col gap-7 sm:gap-8">
            {/* Top-Right Wide Card */}
            <article
              className={`group yubo-reveal ${reveal.isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: '150ms' }}
            >
              <button
                type="button"
                onClick={() => onOpenArticle(topRightArticle.id)}
                className="relative w-full h-[330px] sm:h-[360px] rounded-[28px] overflow-hidden bg-[#0C0C0E] text-left shadow-[0_18px_50px_rgba(12,12,14,0.22)] transition-transform duration-500 ease-out hover:-translate-y-1.5 cursor-pointer block"
              >
                <div className="absolute inset-0 opacity-65">
                  <BlogCardVisual article={topRightArticle} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/60 to-[#0C0C0E]/15" />

                <span className="absolute top-5 right-5 bg-[#FF5A36] text-[#0C0C0E] font-yubo-condensed text-[13px] tracking-wide px-3.5 py-1 rounded-full">
                  {topRightArticle.category}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end max-w-[90%]">
                  <h3 className="font-yubo-condensed text-white text-[34px] sm:text-[42px] leading-[0.94] tracking-[-0.005em]">
                    {topRightArticle.shortCardTitle}
                  </h3>
                  <div className="mt-4 inline-flex items-center gap-2 text-white/85 text-[13px] font-medium">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{topRightArticle.readTime}</span>
                  </div>
                </div>
              </button>
            </article>

            {/* Bottom-Right Tall Card */}
            <article
              className={`group md:w-[74%] yubo-reveal ${
                reveal.isVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: '220ms' }}
            >
              <button
                type="button"
                onClick={() => onOpenArticle(bottomRightArticle.id)}
                className="relative w-full h-[400px] sm:h-[440px] rounded-[28px] overflow-hidden bg-[#0C0C0E] text-left shadow-[0_18px_50px_rgba(12,12,14,0.22)] transition-transform duration-500 ease-out hover:-translate-y-1.5 cursor-pointer block"
              >
                <div className="absolute inset-0 opacity-70">
                  <BlogCardVisual article={bottomRightArticle} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/60 to-[#0C0C0E]/15" />

                <span className="absolute top-5 right-5 bg-[#FF5A36] text-[#0C0C0E] font-yubo-condensed text-[13px] tracking-wide px-3.5 py-1 rounded-full">
                  {bottomRightArticle.category}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col justify-end">
                  <h3 className="font-yubo-condensed text-white text-[34px] sm:text-[38px] leading-[0.95] tracking-[-0.005em]">
                    {bottomRightArticle.shortCardTitle}
                  </h3>
                  <div className="mt-4 inline-flex items-center gap-2 text-white/85 text-[13px] font-medium">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{bottomRightArticle.readTime}</span>
                  </div>
                </div>
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
