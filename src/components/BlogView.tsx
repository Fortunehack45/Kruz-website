import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Eye, EyeOff, Search, ShieldCheck } from 'lucide-react';
import { BLOG_ARTICLES, YUBO_ASSETS } from '../data/yuboData';
import type { BlogArticle } from '../data/yuboData';
import { filterArticlesByQuery } from '../data/yuboLogic';
import { BlogCardVisual } from './BlogCommunitySection';
import { YuboShieldBadge } from './YuboGraphics';

function InteractiveArticleWidget({
  widget,
}: {
  widget: NonNullable<BlogArticle['sections'][number]['widget']>;
}) {
  const [privacyEnabled, setPrivacyEnabled] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [spaceJoined, setSpaceJoined] = useState(false);
  const [selectedCampus, setSelectedCampus] = useState('UNILAG');
  const [mutedWords, setMutedWords] = useState(['spoilers', 'spam']);
  const [newWord, setNewWord] = useState('');

  if (widget === 'safeblur-demo') {
    const isHidden = privacyEnabled && !revealed;
    return (
      <div className="my-8 rounded-[24px] bg-[#FF5A36] p-6 sm:p-8 flex flex-col items-center">
        <div className="w-full max-w-[300px] rounded-[34px] bg-[#0C0C0E] text-white p-4 shadow-2xl border-4 border-[#1E1E23]">
          <div className="flex items-center justify-between text-[11px] text-white/60 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <img
                src={YUBO_ASSETS.avatarSmile}
                alt="Ada"
                className="w-7 h-7 rounded-full object-cover"
              />
              <span className="font-bold text-white text-[13px]">Message Request</span>
            </div>
            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                privacyEnabled ? 'bg-[#FF5A36] text-[#0C0C0E]' : 'bg-white/15 text-white'
              }`}
            >
              {privacyEnabled ? 'DM Privacy On' : 'Open DMs'}
            </span>
          </div>

          <div className="py-4 space-y-2.5 text-[12px]">
            <div className="bg-[#1E1E23] px-3 py-2 rounded-2xl rounded-bl-sm w-fit">
              Saw your thread in k/unilag-pulse!
            </div>
            <div className="relative bg-[#151518] px-3 py-2.5 rounded-2xl rounded-bl-sm border border-white/10">
              <p
                className={`transition-all duration-300 ${
                  isHidden ? 'blur-[6px] select-none opacity-70' : 'blur-0'
                }`}
              >
                Unfamiliar sender routed to Message Requests automatically.
              </p>
              {isHidden && (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#FF5A36] hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Tap to preview request
                </button>
              )}
              {privacyEnabled && revealed && (
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-white/70 hover:text-white cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide again
                </button>
              )}
            </div>
          </div>

          <div className="bg-white text-[#0C0C0E] rounded-2xl p-3.5 text-center">
            <div className="flex justify-center mb-1">
              <YuboShieldBadge className="w-8 h-8" />
            </div>
            <div className="text-[12px] font-extrabold">Try DM Privacy control</div>
            <button
              type="button"
              onClick={() => {
                setPrivacyEnabled((v) => !v);
                setRevealed(false);
              }}
              className="mt-2 w-full py-2 rounded-full bg-[#0C0C0E] hover:bg-[#FF5A36] text-white text-[11px] font-bold transition-colors cursor-pointer"
            >
              {privacyEnabled ? 'Switch to Open DMs' : 'Enable Message Requests'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (widget === 'age-verification-demo') {
    return (
      <div className="my-8 rounded-[24px] bg-[#FF5A36] p-6 sm:p-8 flex flex-col items-center">
        <div className="w-full max-w-[300px] rounded-[34px] bg-[#0C0C0E] text-white p-5 text-center shadow-2xl border-4 border-[#1E1E23]">
          <div className="text-[14px] font-extrabold mb-3">Kruz Space · Dynamic Island</div>
          <div className="relative mx-auto w-36 h-44 rounded-full overflow-hidden ring-4 ring-[#FF5A36] mb-4">
            <img
              src={YUBO_ASSETS.avatarHoney}
              alt="Live WebRTC Space host"
              className="w-full h-full object-cover"
            />
            {spaceJoined && (
              <div className="absolute inset-0 bg-[#22C55E]/30 flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-[#22C55E] drop-shadow-md" />
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSpaceJoined((v) => !v)}
            className="w-full py-2.5 rounded-full bg-[#FF5A36] hover:bg-white text-[#0C0C0E] text-[12px] font-bold transition-colors cursor-pointer"
          >
            {spaceJoined ? 'Listening Live · Replay Ready' : 'Tune Into Space'}
          </button>
        </div>
      </div>
    );
  }

  if (widget === 'obsession-tags') {
    const campuses: Record<string, { price: string; change: string; squad: string }> = {
      UNILAG: { price: '₦2,450', change: '+14.2%', squad: 'k/unilag-pulse' },
      UI: { price: '₦1,890', change: '+9.8%', squad: 'k/ui-reels' },
      OAU: { price: '₦3,120', change: '+18.4%', squad: 'k/oau-mask' },
      UNN: { price: '₦1,640', change: '+7.5%', squad: 'k/unn-creators' },
      Covenant: { price: '₦2,780', change: '+11.6%', squad: 'k/covenant-hub' },
    };
    const active = campuses[selectedCampus] ?? campuses.UNILAG;

    return (
      <div className="my-8 rounded-[24px] bg-[#FF5A36] p-6 sm:p-8">
        <div className="text-[13px] font-extrabold uppercase tracking-wider text-[#0C0C0E]/80 mb-3">
          Trending campus communities on Post Market
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.keys(campuses).map((campus) => (
            <button
              key={campus}
              type="button"
              onClick={() => setSelectedCampus(campus)}
              className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                selectedCampus === campus
                  ? 'bg-[#0C0C0E] text-[#FF5A36] scale-[1.03]'
                  : 'bg-white text-[#0C0C0E] hover:bg-[#0C0C0E]/10'
              }`}
            >
              {campus}
            </button>
          ))}
        </div>
        <div className="mt-4 bg-[#0C0C0E] text-white rounded-2xl p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A36]">
              Post Market Snapshot
            </div>
            <div className="text-[15px] font-bold mt-0.5">
              {active.squad} · {active.price}
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#22C55E] shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            {active.change}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="my-8 rounded-[24px] bg-[#FF5A36] p-6 sm:p-8">
      <div className="flex items-center gap-2 text-[14px] font-extrabold text-[#0C0C0E] mb-3">
        <ShieldCheck className="w-5 h-5" />
        Interactive Pulse &amp; Squad Keyword Filter
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {mutedWords.map((w) => (
          <span
            key={w}
            className="inline-flex items-center gap-2 bg-[#0C0C0E] text-white text-[12px] font-bold px-3.5 py-1.5 rounded-full"
          >
            {w}
            <button
              type="button"
              onClick={() => setMutedWords((prev) => prev.filter((item) => item !== w))}
              className="text-[#FF5A36] hover:text-white cursor-pointer"
              aria-label={`Remove muted word ${w}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const cleaned = newWord.trim().toLowerCase();
          if (cleaned && !mutedWords.includes(cleaned)) {
            setMutedWords((prev) => [...prev, cleaned]);
            setNewWord('');
          }
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={newWord}
          onChange={(e) => setNewWord(e.target.value)}
          placeholder="Add a word to mute..."
          className="flex-1 bg-white text-[#0C0C0E] text-[13px] px-4 py-2.5 rounded-full outline-none"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-full bg-[#0C0C0E] text-white text-[13px] font-bold hover:bg-white hover:text-[#0C0C0E] transition-colors cursor-pointer"
        >
          Mute
        </button>
      </form>
    </div>
  );
}

interface BlogPostViewProps {
  article: BlogArticle;
  onSelectArticle: (articleId: string) => void;
  onOpenBlogIndex: () => void;
  onGoHome: () => void;
}

export function BlogPostView({
  article,
  onSelectArticle,
  onOpenBlogIndex,
  onGoHome,
}: BlogPostViewProps) {
  const relatedArticles = article.relatedIds
    .map((id) => BLOG_ARTICLES.find((a) => a.id === id))
    .filter((a): a is BlogArticle => Boolean(a));

  return (
    <article className="w-full bg-white text-[#0C0C0E] animate-yubo-fade-slide">
      {/* Top Kruz Flame-Orange Header Band */}
      <div className="bg-[#FF5A36] pt-28 sm:pt-32 pb-44 sm:pb-56 px-6">
        <div className="max-w-[920px] mx-auto text-center">
          {/* Breadcrumb navigation */}
          <div className="flex items-center justify-center gap-3 mb-6 text-[13px] font-bold text-[#0C0C0E]/75">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 hover:text-[#0C0C0E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onOpenBlogIndex}
              className="hover:text-[#0C0C0E] transition-colors cursor-pointer"
            >
              Blog
            </button>
          </div>

          {/* Category Pill */}
          <div className="flex justify-center mb-5">
            <span
              className={`inline-block px-4 py-1.5 rounded-full text-[12px] font-extrabold tracking-wide ${article.categoryPillClass}`}
            >
              {article.category}
            </span>
          </div>

          {/* Massive Centered Article Headline */}
          <h1 className="font-yubo-condensed text-[#0C0C0E] text-[44px] sm:text-[62px] lg:text-[74px] leading-[0.96] tracking-[-0.01em] max-w-[820px] mx-auto">
            {article.title}
          </h1>

          {/* Read Time + Author Meta */}
          <p className="mt-5 text-[13px] sm:text-[14px] font-bold text-[#0C0C0E]/80">
            {article.readTime} · Written by {article.author}
          </p>
        </div>
      </div>

      {/* Overlapping Featured Visual Container */}
      <div className="max-w-[920px] mx-auto px-6 -mt-36 sm:-mt-44">
        <div className="w-full h-[320px] sm:h-[460px] rounded-[28px] overflow-hidden bg-[#120D0B] shadow-[0_24px_65px_rgba(12,12,14,0.18)]">
          <BlogCardVisual article={article} variant="hero" />
        </div>
      </div>

      {/* Pure White Editorial Reading Column */}
      <div className="max-w-[740px] mx-auto px-6 py-12 sm:py-16">
        <h2 className="font-extrabold text-[#0C0C0E] text-[24px] sm:text-[28px] leading-[1.2] tracking-tight mb-5">
          {article.title}
        </h2>

        <div className="space-y-4 text-[#18181B] text-[15px] sm:text-[16px] leading-[1.7]">
          {article.leadParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Structured Article Subsections */}
        {article.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h3 className="font-extrabold text-[#0C0C0E] text-[22px] sm:text-[25px] leading-[1.2] tracking-tight mb-3.5">
              {section.heading}
            </h3>
            <div className="space-y-4 text-[#18181B] text-[15px] sm:text-[16px] leading-[1.7]">
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {section.widget && <InteractiveArticleWidget widget={section.widget} />}
          </section>
        ))}

        {/* Divider & "You may also like:" Related Cards */}
        <div className="mt-16 pt-12 border-t border-zinc-200">
          <h3 className="font-yubo-condensed text-center text-[#0C0C0E] text-[30px] sm:text-[36px] tracking-normal mb-8">
            You may also like:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectArticle(rel.id)}
                className="group relative h-[280px] rounded-[24px] overflow-hidden bg-[#0C0C0E] text-left shadow-md hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
              >
                <div className="absolute inset-0 opacity-65">
                  <BlogCardVisual article={rel} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/60 to-transparent" />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase ${rel.categoryPillClass}`}
                >
                  {rel.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="font-yubo-condensed text-white text-[26px] leading-[0.98]">
                    {rel.shortCardTitle}
                  </div>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-white/80 text-[12px] font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {rel.readTime}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

interface BlogIndexViewProps {
  onSelectArticle: (articleId: string) => void;
  onGoHome: () => void;
}

export function BlogIndexView({ onSelectArticle, onGoHome }: BlogIndexViewProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Economy', 'Product', 'Safety', 'Engineering'];
  const filtered = filterArticlesByQuery(BLOG_ARTICLES, query, selectedCategory);

  return (
    <div className="w-full bg-white text-[#0C0C0E] min-h-screen animate-yubo-fade-slide">
      {/* Kruz Orange Hero Header */}
      <div className="bg-[#FF5A36] pt-28 sm:pt-32 pb-16 px-6 sm:px-10">
        <div className="max-w-[1140px] mx-auto">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0C0C0E]/75 hover:text-[#0C0C0E] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <h1 className="font-yubo-condensed text-[#0C0C0E] text-[56px] sm:text-[78px] leading-[0.88]">
            Kruz on the mind.
          </h1>
          <p className="mt-4 text-[#0C0C0E]/85 text-[17px] sm:text-[19px] font-medium max-w-[580px]">
            Product updates, creator economy guides, community safety notes, and stories from the team building Kruz.
          </p>

          {/* Filter Pills + Search */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0C0C0E] text-[#FF5A36]'
                      : 'bg-black/10 text-[#0C0C0E] hover:bg-black/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#0C0C0E]/55 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Kruz blog..."
                aria-label="Search blog articles"
                className="w-full bg-white text-[#0C0C0E] placeholder:text-zinc-500 text-[14px] pl-10 pr-4 py-2.5 rounded-full outline-none shadow-sm focus:ring-2 focus:ring-[#0C0C0E]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Article Grid */}
      <div className="max-w-[1140px] mx-auto px-6 sm:px-10 py-14 sm:py-20">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-zinc-500 text-[16px] font-medium">
              No articles matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 yubo-btn-violet px-6 py-2.5 text-[14px] font-bold cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onSelectArticle(article.id)}
                className="group relative h-[390px] rounded-[28px] overflow-hidden bg-[#0C0C0E] text-left shadow-lg hover:-translate-y-1.5 transition-transform duration-300 cursor-pointer"
              >
                <div className="absolute inset-0 opacity-60">
                  <BlogCardVisual article={article} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/65 to-transparent" />
                <span className="absolute top-5 right-5 bg-[#FF5A36] text-[#0C0C0E] font-yubo-condensed text-[13px] px-3.5 py-1 rounded-full">
                  {article.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h2 className="font-yubo-condensed text-white text-[32px] leading-[0.96]">
                    {article.shortCardTitle}
                  </h2>
                  <p className="mt-2 text-white/75 text-[13px] line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-white/85 text-[12px] font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
