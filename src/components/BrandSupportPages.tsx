import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MapPin,
  Search,
  Smartphone,
} from 'lucide-react';
import { YUBO_ASSETS } from '../data/yuboData';
import { validatePhoneNumber } from '../data/yuboLogic';
import {
  CAREER_OPENINGS,
  FAQ_ITEMS,
  HELP_CENTER_CATEGORIES,
  HUB_CONFIGS,
  NEWSROOM_ARTICLES,
  filterCareersByTeam,
  filterFaqItems,
  filterHelpCategories,
  validateContactForm,
} from '../data/yuboPagesData';
import type { CareerTeam, HubId } from '../data/yuboPagesData';
import { AppleIcon, GooglePlayColorIcon } from './YuboGraphics';

interface AboutUsPageProps {
  onSelectPage: (pageId: string, hubId?: HubId) => void;
  onOpenDownload: () => void;
}

/**
 * Full-page About Us view preserving the exact alternating band layout
 * in Kruz flame orange (#FF5A36) and true native black (#0C0C0E).
 */
export function AboutUsPage({ onSelectPage, onOpenDownload }: AboutUsPageProps) {
  return (
    <div className="w-full">
      {/* 1. Kruz Flame-Orange Hero */}
      <section className="w-full bg-[#FF5A36] text-[#0C0C0E] pt-28 sm:pt-36 pb-16 sm:pb-24 px-6 sm:px-10">
        <div className="max-w-[1060px] mx-auto text-center">
          <h1 className="font-yubo-title text-[56px] sm:text-[84px] lg:text-[102px] leading-[0.94] tracking-tight text-[#0C0C0E]">
            Built for real communities.
          </h1>
          <p className="mt-6 max-w-[620px] mx-auto text-[16px] sm:text-[18px] leading-relaxed text-[#0C0C0E]/85 font-medium">
            Kruz brings together posts, campus Squads, short video Reels, live audio Spaces, private messaging, and direct creator payouts in one fast app.
          </p>

          <div className="mt-10 sm:mt-12 relative rounded-[32px] overflow-hidden border-4 border-[#0C0C0E] shadow-2xl max-w-[920px] mx-auto">
            <img
              src={YUBO_ASSETS.heroFriendsGroup}
              alt="Campus friends hanging out and connecting on Kruz"
              className="w-full h-[320px] sm:h-[460px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Dark Story Band */}
      <section className="w-full bg-[#0C0C0E] text-white py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-yubo-title text-[#FF5A36] text-[46px] sm:text-[62px] leading-[0.96]">
              Everything your community uses, in one place.
            </h2>
            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.72] text-white/85">
              People should not have to juggle five separate apps just to stay close to their campus, watch video, host a live conversation, and support creators they follow. Kruz puts Squads, Reels, Spaces, private messaging, and your wallet under one roof.
            </p>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.72] text-white/75">
              We build natively for Android, iOS, and the web so the app opens fast, stays light on storage and memory, and feels responsive on any phone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenDownload}
                className="yubo-btn-yellow px-7 h-12 text-[15px] font-bold cursor-pointer"
              >
                Download Kruz
              </button>
              <button
                type="button"
                onClick={() => onSelectPage('our-approach', 'safety-hub')}
                className="px-7 h-12 rounded-full border border-white/25 text-white hover:border-[#FF5A36] hover:text-[#FF5A36] text-[15px] font-bold transition-colors cursor-pointer"
              >
                Explore Safety Hub
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[28px] overflow-hidden border border-white/15">
              <img
                src={YUBO_ASSETS.friendsMealPortrait}
                alt="Students sharing moments together on Kruz"
                className="w-full h-[360px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Kruz Flame-Orange Mission Callout */}
      <section className="w-full bg-[#FF5A36] text-[#0C0C0E] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[920px] mx-auto text-center">
          <div className="font-yubo-condensed text-[15px] tracking-widest text-[#0C0C0E] mb-3">
            OUR MISSION
          </div>
          <h2 className="font-yubo-title text-[40px] sm:text-[58px] leading-[1.02] text-[#0C0C0E]">
            Give students and creators a fast, safe place to connect, share openly, and earn directly from their work.
          </h2>
        </div>
      </section>

      {/* 4. Dark Impact Section */}
      <section className="w-full bg-[#0C0C0E] text-white py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1140px] mx-auto">
          <div className="max-w-[740px]">
            <h2 className="font-yubo-title text-white text-[44px] sm:text-[60px] leading-[0.98]">
              Designed for everyday speed and reliability.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-white/75">
              Across major Nigerian campuses including UNILAG, UI, OAU, UNN, ABU, FUTA, Covenant, LASU, UNIBEN, and Babcock, Kruz is built to run reliably on real devices and everyday mobile networks.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stat: '2 GB',
                title: 'Ready for Everyday Phones',
                desc: 'Native Android and iOS apps engineered to stay smooth and lightweight on modest hardware.',
              },
              {
                stat: '10',
                title: 'Accounts on One Device',
                desc: 'Switch effortlessly between personal, campus, and creator profiles with accurate per-account notifications.',
              },
              {
                stat: '24/7',
                title: 'Privacy & Payout Protection',
                desc: 'Message Requests, Hide Balance mode, Wallet PIN security, and direct Paystack bank withdrawals.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] bg-[#151518] border border-white/10 p-7"
              >
                <div className="font-yubo-display text-[#FF5A36] text-[44px] leading-none">
                  {item.stat}
                </div>
                <h3 className="mt-4 font-yubo-title text-[24px] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Kruz Flame-Orange Contact CTA Band */}
      <section className="w-full bg-[#FF5A36] text-[#0C0C0E] py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[820px] mx-auto text-center">
          <h2 className="font-yubo-title text-[44px] sm:text-[62px] leading-[0.98] text-[#0C0C0E]">
            Have a question? Get in touch.
          </h2>
          <p className="mt-4 text-[16px] text-[#0C0C0E]/85 font-medium">
            For campus partnerships, press inquiries, licensing, or open roles, reach our team directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onSelectPage('contact-us')}
              className="yubo-btn-violet px-8 h-12 text-[15px] font-bold cursor-pointer"
            >
              Contact us
            </button>
            <button
              type="button"
              onClick={() => onSelectPage('careers')}
              className="px-7 h-12 rounded-full border-2 border-[#0C0C0E] text-[#0C0C0E] hover:bg-[#0C0C0E] hover:text-white text-[15px] font-bold transition-colors cursor-pointer"
            >
              View Open Roles
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

interface NewsroomPageProps {
  onOpenArticle: (articleId: string) => void;
  onSelectPage: (pageId: string) => void;
}

export function NewsroomPage({ onOpenArticle, onSelectPage }: NewsroomPageProps) {
  return (
    <div className="w-full bg-white text-[#0C0C0E]">
      <section className="w-full bg-[#FF5A36] pt-28 sm:pt-36 pb-14 px-6 text-center">
        <div className="max-w-[960px] mx-auto">
          <h1 className="font-yubo-title text-[56px] sm:text-[84px] lg:text-[96px] leading-[0.94]">
            Newsroom
          </h1>
          <p className="mt-5 max-w-[600px] mx-auto text-[16px] sm:text-[17px] text-[#0C0C0E]/85 font-medium">
            Official product announcements, company updates, and media resources from Kruz.
          </p>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto py-16 sm:py-20 px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {NEWSROOM_ARTICLES.map((item) => (
            <article
              key={item.id}
              className="rounded-[26px] border border-[#0C0C0E]/12 overflow-hidden bg-white flex flex-col hover:border-[#0C0C0E]/35 transition-colors"
            >
              <div className="h-56 overflow-hidden bg-[#0C0C0E]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-[12.5px] font-bold">
                  <span className="px-3 py-1 rounded-full bg-[#FF5A36] text-[#0C0C0E]">
                    {item.category}
                  </span>
                  <span className="text-[#666666]">{item.date}</span>
                </div>
                <h2 className="mt-4 font-yubo-title text-[28px] leading-[1.08] text-[#0C0C0E]">
                  {item.title}
                </h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#444444] flex-1">
                  {item.summary}
                </p>
                {item.relatedBlogId && (
                  <button
                    type="button"
                    onClick={() => onOpenArticle(item.relatedBlogId as string)}
                    className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-[#FF5A36] hover:text-[#0C0C0E] transition-colors cursor-pointer self-start"
                  >
                    <span>Read full story</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-[28px] bg-[#0C0C0E] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-yubo-title text-[#FF5A36] text-[34px] sm:text-[42px] leading-none">
              Press &amp; Media Inquiries
            </h2>
            <p className="mt-3 text-[15px] text-white/75 max-w-[540px]">
              Looking for official Kruz brand assets, technical briefings, or campus launch partnerships? Contact our team directly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPage('contact-us')}
            className="yubo-btn-yellow px-7 h-12 text-[14.5px] font-bold cursor-pointer shrink-0"
          >
            Contact Press Team
          </button>
        </div>
      </section>
    </div>
  );
}

export function CareersPage() {
  const teams: CareerTeam[] = [
    'All',
    'Mobile (Kotlin & Swift)',
    'Rust & Backend',
    'Product & Motion',
    'Trust & Safety',
  ];
  const [selectedTeam, setSelectedTeam] = useState<CareerTeam>('All');
  const [appliedRoleId, setAppliedRoleId] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicationError, setApplicationError] = useState<string | null>(null);
  const [submittedRoles, setSubmittedRoles] = useState<Record<string, boolean>>({});

  const visibleRoles = filterCareersByTeam(CAREER_OPENINGS, selectedTeam);

  const handleApplySubmit = (e: React.FormEvent, roleId: string) => {
    e.preventDefault();
    if (applicantName.trim().length < 2) {
      setApplicationError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      setApplicationError('Please enter a valid email address.');
      return;
    }
    setApplicationError(null);
    setSubmittedRoles((prev) => ({ ...prev, [roleId]: true }));
    setAppliedRoleId(null);
    setApplicantName('');
    setApplicantEmail('');
  };

  return (
    <div className="w-full bg-white text-[#0C0C0E]">
      <section className="w-full bg-[#FF5A36] pt-28 sm:pt-36 pb-14 px-6 text-center">
        <div className="max-w-[960px] mx-auto">
          <h1 className="font-yubo-title text-[56px] sm:text-[84px] lg:text-[96px] leading-[0.94]">
            Careers
          </h1>
          <p className="mt-5 max-w-[620px] mx-auto text-[16px] sm:text-[17px] text-[#0C0C0E]/85 font-medium">
            Help build fast, dependable social software for millions of students and creators across mobile and web.
          </p>
        </div>
      </section>

      <section className="max-w-[1040px] mx-auto py-16 sm:py-20 px-6 sm:px-10">
        <div className="flex flex-wrap items-center gap-2.5 mb-10" role="tablist" aria-label="Filter open roles by team">
          {teams.map((team) => {
            const active = selectedTeam === team;
            return (
              <button
                key={team}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTeam(team)}
                className={`px-5 py-2.5 rounded-full text-[13.5px] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0C0C0E] text-[#FF5A36]'
                    : 'bg-[#F3F3F3] text-[#0C0C0E] hover:bg-[#E7E7E7]'
                }`}
              >
                {team}
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          {visibleRoles.map((role) => {
            const isApplying = appliedRoleId === role.id;
            const hasSubmitted = Boolean(submittedRoles[role.id]);
            return (
              <div
                key={role.id}
                className="rounded-[24px] border border-[#0C0C0E]/15 p-6 sm:p-7 bg-white"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold mb-2">
                      <span className="px-3 py-0.5 rounded-full bg-[#FF5A36] text-[#0C0C0E]">
                        {role.team}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#555555]">
                        <MapPin className="w-3.5 h-3.5" />
                        {role.location}
                      </span>
                      <span className="text-[#555555]">· {role.type}</span>
                    </div>
                    <h2 className="font-yubo-title text-[26px] sm:text-[30px] leading-tight text-[#0C0C0E]">
                      {role.title}
                    </h2>
                    <p className="mt-2 text-[14.5px] text-[#444444] leading-relaxed">
                      {role.summary}
                    </p>
                  </div>

                  {hasSubmitted ? (
                    <span className="inline-flex items-center gap-1.5 px-5 h-11 rounded-full bg-[#22C55E]/15 text-[#0A5C30] text-[13.5px] font-bold shrink-0">
                      <Check className="w-4 h-4" />
                      Application Received
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedRoleId(isApplying ? null : role.id);
                        setApplicationError(null);
                      }}
                      className="yubo-btn-violet px-6 h-11 text-[14px] font-bold cursor-pointer shrink-0"
                    >
                      {isApplying ? 'Cancel' : 'Apply now'}
                    </button>
                  )}
                </div>

                {isApplying && (
                  <form
                    onSubmit={(e) => handleApplySubmit(e, role.id)}
                    className="mt-6 pt-6 border-t border-[#E6E6E6] grid grid-cols-1 sm:grid-cols-2 gap-4"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor={`apply-name-${role.id}`}
                        className="block text-[12.5px] font-bold text-[#0C0C0E] mb-1"
                      >
                        Full Name
                      </label>
                      <input
                        id={`apply-name-${role.id}`}
                        type="text"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="Tobi Adeyemi"
                        className="w-full rounded-xl border border-[#0C0C0E]/20 px-4 py-2.5 text-[14px] outline-none focus:border-[#FF5A36]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`apply-email-${role.id}`}
                        className="block text-[12.5px] font-bold text-[#0C0C0E] mb-1"
                      >
                        Email Address
                      </label>
                      <input
                        id={`apply-email-${role.id}`}
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="tobi@example.com"
                        className="w-full rounded-xl border border-[#0C0C0E]/20 px-4 py-2.5 text-[14px] outline-none focus:border-[#FF5A36]"
                      />
                    </div>
                    {applicationError && (
                      <p className="sm:col-span-2 text-[13px] font-semibold text-[#C62828]" role="alert">
                        {applicationError}
                      </p>
                    )}
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="bg-[#0C0C0E] hover:bg-[#FF5A36] text-white font-bold text-[14px] px-6 h-11 rounded-full transition-colors cursor-pointer"
                      >
                        Submit Interest for {role.title}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  const [topic, setTopic] = useState('Community & Support');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({ name, email, message });
    if (!res.valid) {
      setError(res.error ?? 'Please complete all fields.');
      setSent(false);
      return;
    }
    setError(null);
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="w-full bg-white text-[#0C0C0E]">
      <section className="w-full bg-[#FF5A36] pt-28 sm:pt-36 pb-14 px-6 text-center">
        <div className="max-w-[960px] mx-auto">
          <h1 className="font-yubo-title text-[56px] sm:text-[84px] lg:text-[96px] leading-[0.94]">
            Contact us
          </h1>
          <p className="mt-5 max-w-[560px] mx-auto text-[16px] sm:text-[17px] text-[#0C0C0E]/85 font-medium">
            Got a question about Kruz, campus onboarding, licensing, or creator support? Drop us a line below.
          </p>
        </div>
      </section>

      <section className="max-w-[1060px] mx-auto py-16 sm:py-20 px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-yubo-title text-[34px] leading-tight text-[#0C0C0E]">
            Get in touch
          </h2>
          <p className="text-[15px] leading-relaxed text-[#444444]">
            Reach our support, Trust &amp; Safety, creator payout, or business inquiries teams directly.
          </p>
          <div className="space-y-4 pt-2">
            {[
              { title: 'General & Licensing Inquiries', detail: 'fortunedomination@gmail.com' },
              { title: 'Platforms', detail: 'app.kruzsocial.xyz · Android · iOS' },
              { title: 'Campus & Creator Support', detail: 'Squad verification, creator payouts, and partnerships' },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-[#FAFAFA] border border-[#0C0C0E]/10 p-5"
              >
                <div className="font-bold text-[14.5px] text-[#0C0C0E]">{card.title}</div>
                <div className="mt-1 text-[13.5px] text-[#555555]">{card.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] border border-[#0C0C0E]/15 bg-[#FAFAFA] p-6 sm:p-9 space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="contact-topic" className="block text-[13px] font-bold mb-1.5">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] outline-none focus:border-[#FF5A36]"
              >
                <option>Community &amp; Support</option>
                <option>Wallet &amp; Creator Payouts</option>
                <option>Campus Squad Partnerships</option>
                <option>Licensing &amp; Legal Inquiries</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-[13px] font-bold mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ada Okafor"
                  className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] outline-none focus:border-[#FF5A36]"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-[13px] font-bold mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="ada@example.com"
                  className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] outline-none focus:border-[#FF5A36]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-[13px] font-bold mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Tell us how we can help..."
                className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] outline-none focus:border-[#FF5A36] resize-y"
              />
            </div>

            {error && (
              <p className="text-[13px] font-semibold text-[#C62828]" role="alert">
                {error}
              </p>
            )}

            {sent && (
              <div
                className="flex items-center gap-2.5 rounded-2xl bg-[#22C55E]/10 border border-[#22C55E]/35 px-4 py-3.5 text-[14px] text-[#0A5C30] font-medium"
                role="status"
              >
                <Check className="w-5 h-5 shrink-0 text-[#16A34A]" />
                <span>Message received! The Kruz team will get back to you shortly.</span>
              </div>
            )}

            <button
              type="submit"
              className="yubo-btn-violet px-8 h-12 text-[15px] font-bold cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

interface SupportHubPageProps {
  activeTab: 'help-center' | 'faq';
  onSelectPage: (pageId: string, hubId?: HubId) => void;
}

export function SupportHubPage({ activeTab, onSelectPage }: SupportHubPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const hub = HUB_CONFIGS.support;
  const filteredFaqs = filterFaqItems(FAQ_ITEMS, searchQuery);
  const filteredCategories = filterHelpCategories(HELP_CENTER_CATEGORIES, searchQuery);

  return (
    <div className="w-full bg-white text-[#0C0C0E]">
      {/* Kruz Flame-Orange Support Hub Hero */}
      <section className="w-full bg-[#FF5A36] pt-28 sm:pt-36 pb-12 px-6 text-center">
        <div className="max-w-[960px] mx-auto">
          <h1 className="font-yubo-title text-[56px] sm:text-[84px] lg:text-[96px] leading-[0.94]">
            {hub.title}
          </h1>

          <nav
            aria-label="Support sections"
            className="mt-10 flex items-center justify-center gap-10"
          >
            {hub.tabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectPage(tab.id, 'support')}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-yubo-title text-[17px] pb-1.5 border-b-[2.5px] transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#0C0C0E] border-[#0C0C0E]'
                      : 'text-[#0C0C0E]/70 border-transparent hover:text-[#0C0C0E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Search Bar */}
          <div className="mt-8 max-w-[540px] mx-auto relative">
            <Search className="w-5 h-5 text-[#555555] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search Help Center and FAQ"
              placeholder={
                activeTab === 'faq'
                  ? 'Search frequently asked questions...'
                  : 'Search Help Center guides...'
              }
              className="w-full rounded-full bg-white border-2 border-[#0C0C0E] pl-12 pr-5 py-3.5 text-[14.5px] text-[#0C0C0E] placeholder:text-[#666666] outline-none"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[960px] mx-auto py-14 sm:py-20 px-6 sm:px-10">
        {activeTab === 'help-center' ? (
          <div className="space-y-8">
            {filteredCategories.length === 0 ? (
              <p className="text-center text-[#555555] py-10">
                No Help Center guides matched “{searchQuery}”. Try searching for Post Market, Spaces, Mask Mode, or Wallet.
              </p>
            ) : (
              filteredCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-[24px] border border-[#0C0C0E]/12 p-6 sm:p-8 bg-white"
                >
                  <h2 className="font-yubo-title text-[30px] leading-tight text-[#0C0C0E]">
                    {cat.title}
                  </h2>
                  <p className="mt-1.5 text-[14.5px] text-[#555555]">{cat.description}</p>
                  <div className="mt-6 space-y-4">
                    {cat.articles.map((article) => (
                      <div
                        key={article.title}
                        className="rounded-2xl bg-[#FAFAFA] border border-[#0C0C0E]/8 p-5"
                      >
                        <h3 className="font-bold text-[15.5px] text-[#0C0C0E]">
                          {article.title}
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-[#444444]">
                          {article.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}

            <div className="rounded-[24px] bg-[#0C0C0E] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h3 className="font-yubo-title text-[#FF5A36] text-[30px] leading-tight">
                  Still need a hand?
                </h3>
                <p className="mt-1 text-[14.5px] text-white/75">
                  Send a message directly to Kruz support or file a confidential safety report.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectPage('contact-us')}
                  className="yubo-btn-yellow px-6 h-11 text-[14px] font-bold cursor-pointer"
                >
                  Contact us
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPage('report', 'safety-hub')}
                  className="px-6 h-11 rounded-full border border-white/25 text-white hover:border-[#FF5A36] hover:text-[#FF5A36] text-[14px] font-bold transition-colors cursor-pointer"
                >
                  Report an issue
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredFaqs.length === 0 ? (
              <p className="text-center text-[#555555] py-10">
                No questions matched “{searchQuery}”.
              </p>
            ) : (
              filteredFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-[20px] border border-[#0C0C0E]/15 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                    >
                      <div>
                        <span className="inline-block text-[11.5px] font-bold uppercase tracking-wider text-[#FF5A36] mb-1">
                          {item.category}
                        </span>
                        <div className="font-bold text-[16px] sm:text-[17px] text-[#0C0C0E]">
                          {item.question}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#0C0C0E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-[15px] leading-[1.7] text-[#333333] border-t border-[#F0F0F0] pt-4">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </section>
    </div>
  );
}

interface DownloadPageProps {
  initialPlatform?: 'ios' | 'android';
  onGoHome: () => void;
}

/**
 * Full-page Download Kruz view (Android API 24-36, iOS 17+ Dynamic Island, Web app.kruzsocial.xyz)
 */
export function DownloadPage({ initialPlatform, onGoHome }: DownloadPageProps) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validatePhoneNumber(phone);
    if (!result.valid) {
      setError(result.error ?? 'Invalid number');
      setSentTo(null);
      return;
    }
    setError(null);
    setSentTo(result.normalized ?? phone.trim());
    setPhone('');
  };

  return (
    <div className="w-full bg-white text-[#0C0C0E]">
      <section className="w-full bg-[#FF5A36] pt-28 sm:pt-36 pb-16 px-6 text-center">
        <div className="max-w-[920px] mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#0C0C0E] text-[#FF5A36] text-[12px] font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5">
            <Smartphone className="w-3.5 h-3.5" />
            {initialPlatform === 'ios'
              ? 'Kruz for iOS'
              : initialPlatform === 'android'
                ? 'Kruz for Android'
                : 'Get Kruz'}
          </div>
          <h1 className="font-yubo-title text-[56px] sm:text-[84px] lg:text-[96px] leading-[0.94]">
            Download Kruz
          </h1>
          <p className="mt-5 max-w-[560px] mx-auto text-[16px] sm:text-[17px] text-[#0C0C0E]/85 font-medium">
            Scan the QR code or send a direct download link to your phone. Available on Android, iOS, and at app.kruzsocial.xyz.
          </p>
        </div>
      </section>

      <section className="max-w-[920px] mx-auto py-16 sm:py-20 px-6 sm:px-10">
        <div className="rounded-[32px] bg-[#0C0C0E] text-white p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 flex flex-col items-center text-center">
            <div
              className="w-40 h-40 rounded-2xl bg-white p-3 grid grid-cols-5 grid-rows-5 gap-1.5"
              aria-hidden="true"
            >
              {[1,1,1,0,1, 1,0,1,1,0, 1,1,1,0,1, 0,1,0,1,1, 1,0,1,1,1].map((bit, i) => (
                <span
                  key={i}
                  className={bit ? 'bg-[#0C0C0E] rounded-[2px]' : 'bg-transparent'}
                />
              ))}
            </div>
            <div className="mt-5 w-full space-y-2.5">
              <div className="flex items-center justify-center gap-2.5 bg-white/10 rounded-xl px-4 py-2.5 text-[13px] font-bold">
                <AppleIcon className="w-4 h-4 shrink-0" />
                <span>Download on the App Store</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 bg-white/10 rounded-xl px-4 py-2.5 text-[13px] font-bold">
                <GooglePlayColorIcon className="w-4 h-4 shrink-0" />
                <span>Get it on Google Play</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-yubo-title text-[#FF5A36] text-[36px] sm:text-[42px] leading-none">
              Get the download link via SMS
            </h2>
            <p className="mt-3 text-[14.5px] text-white/75 leading-relaxed">
              Enter your mobile number to receive a one-time link to install Kruz on Android or iOS.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3.5" noValidate>
              <label htmlFor="yubo-sms-phone" className="sr-only">
                Mobile phone number
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="yubo-sms-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="+234 801 234 5678"
                  className="flex-1 bg-white/10 border border-white/20 focus:border-[#FF5A36] rounded-full px-5 py-3 text-[14.5px] text-white placeholder:text-white/40 outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#FF5A36] hover:bg-white hover:text-[#0C0C0E] text-[#0C0C0E] font-bold text-[14.5px] px-7 py-3 rounded-full transition-colors cursor-pointer shrink-0"
                >
                  Send link
                </button>
              </div>

              {error && (
                <p className="text-[13px] font-medium text-[#FF7A7A]" role="alert">
                  {error}
                </p>
              )}
              {sentTo && (
                <div
                  className="flex items-center gap-2 text-[13.5px] font-semibold text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-2xl px-4 py-3"
                  role="status"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Download link sent to {sentTo}!</span>
                </div>
              )}
            </form>

            <button
              type="button"
              onClick={onGoHome}
              className="mt-7 text-[13.5px] font-bold text-white/65 hover:text-[#FF5A36] transition-colors cursor-pointer"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
