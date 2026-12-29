import React, { useEffect, useState } from 'react';
import { Check, ShieldAlert } from 'lucide-react';
import {
  DOCUMENT_PAGES,
  HUB_CONFIGS,
  validateSafetyReportForm,
} from '../data/yuboPagesData';
import type { HubId } from '../data/yuboPagesData';

interface HubDocumentPageProps {
  pageId: string;
  hubId: HubId | null;
  onSelectPage: (pageId: string, hubId?: HubId) => void;
}

const REPORT_CATEGORIES = [
  'Harassment or Bullying',
  'Abuse in a Live Space or Squad',
  'Mask Mode Policy Violation',
  'Wallet Scam or Phishing',
  'Impersonation or Fake Badge',
  'Privacy or Copyright Violation',
];

const DATA_REQUEST_TYPES = [
  'Download a copy of my Kruz data & Wallet receipts',
  'Correct inaccurate account or campus information',
  'Permanently delete my Kruz account & data',
  'Restrict optional personalization or push data',
];

function InlineSafetyReportForm() {
  const [targetUsername, setTargetUsername] = useState('');
  const [category, setCategory] = useState(REPORT_CATEGORIES[0]);
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateSafetyReportForm({ targetUsername, category, details });
    if (!check.valid) {
      setError(check.error ?? 'Please fill in all required fields.');
      setSubmittedRef(null);
      return;
    }
    setError(null);
    const ticketNumber = `KRZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ticketNumber);
    setTargetUsername('');
    setDetails('');
  };

  return (
    <div className="mt-10 rounded-[24px] border border-[#0C0C0E]/15 bg-[#FAFAFA] p-6 sm:p-8">
      <div className="flex items-center gap-2.5 text-[#0C0C0E] mb-2">
        <ShieldAlert className="w-5 h-5 text-[#FF5A36]" />
        <h3 className="font-yubo-title text-[24px] leading-tight">
          Confidential Kruz Trust &amp; Safety Report
        </h3>
      </div>
      <p className="text-[14px] text-[#444444] leading-relaxed mb-6">
        Your identity stays strictly confidential. Kruz Trust &amp; Safety reviews every report.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="report-target-username"
            className="block text-[13px] font-bold text-[#0C0C0E] mb-1.5"
          >
            Username, Squad (k/...), or Space Title
          </label>
          <input
            id="report-target-username"
            type="text"
            value={targetUsername}
            onChange={(e) => {
              setTargetUsername(e.target.value);
              if (error) setError(null);
            }}
            placeholder="@username, k/squad-name, or Space title"
            className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] text-[#0C0C0E] placeholder:text-[#777777] focus:border-[#FF5A36] outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="report-category"
            className="block text-[13px] font-bold text-[#0C0C0E] mb-1.5"
          >
            Reason for Report
          </label>
          <select
            id="report-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] text-[#0C0C0E] focus:border-[#FF5A36] outline-none"
          >
            {REPORT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="report-details"
            className="block text-[13px] font-bold text-[#0C0C0E] mb-1.5"
          >
            What Happened?
          </label>
          <textarea
            id="report-details"
            rows={4}
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Share date, time, Squad or Space link so our specialists can investigate quickly..."
            className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] text-[#0C0C0E] placeholder:text-[#777777] focus:border-[#FF5A36] outline-none resize-y"
          />
        </div>

        {error && (
          <p className="text-[13px] font-semibold text-[#C62828]" role="alert">
            {error}
          </p>
        )}

        {submittedRef && (
          <div
            className="flex items-start gap-2.5 rounded-2xl bg-[#22C55E]/10 border border-[#22C55E]/35 px-4 py-3.5 text-[14px] text-[#0A5C30] font-medium"
            role="status"
          >
            <Check className="w-5 h-5 shrink-0 mt-0.5 text-[#16A34A]" />
            <span>
              Thank you. Your confidential report ({submittedRef}) has been queued for Kruz Trust &amp; Safety.
            </span>
          </div>
        )}

        <button
          type="submit"
          className="yubo-btn-violet px-7 h-11 text-[14px] font-bold cursor-pointer"
        >
          Submit Confidential Report
        </button>
      </form>
    </div>
  );
}

function InlineDataRightsForm() {
  const [requestType, setRequestType] = useState(DATA_REQUEST_TYPES[0]);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address linked to your Kruz account.');
      setConfirmed(false);
      return;
    }
    setError(null);
    setConfirmed(true);
    setEmail('');
  };

  return (
    <div className="mt-10 rounded-[24px] border border-[#0C0C0E]/15 bg-[#FAFAFA] p-6 sm:p-8">
      <h3 className="font-yubo-title text-[24px] text-[#0C0C0E] mb-2">
        Privacy Rights Request
      </h3>
      <p className="text-[14px] text-[#444444] leading-relaxed mb-5">
        Verify your request with Kruz Privacy Operations. We respond to verified requests within 30 days.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="data-request-type"
            className="block text-[13px] font-bold text-[#0C0C0E] mb-1.5"
          >
            Request Type
          </label>
          <select
            id="data-request-type"
            value={requestType}
            onChange={(e) => setRequestType(e.target.value)}
            className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] text-[#0C0C0E] focus:border-[#FF5A36] outline-none"
          >
            {DATA_REQUEST_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="data-request-email"
            className="block text-[13px] font-bold text-[#0C0C0E] mb-1.5"
          >
            Contact Email
          </label>
          <input
            id="data-request-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#0C0C0E]/20 bg-white px-4 py-3 text-[14px] text-[#0C0C0E] placeholder:text-[#777777] focus:border-[#FF5A36] outline-none"
          />
        </div>

        {error && (
          <p className="text-[13px] font-semibold text-[#C62828]" role="alert">
            {error}
          </p>
        )}

        {confirmed && (
          <div
            className="flex items-center gap-2.5 rounded-2xl bg-[#22C55E]/10 border border-[#22C55E]/35 px-4 py-3 text-[14px] text-[#0A5C30] font-medium"
            role="status"
          >
            <Check className="w-5 h-5 shrink-0 text-[#16A34A]" />
            <span>Verification instructions have been sent for your Kruz privacy request.</span>
          </div>
        )}

        <button
          type="submit"
          className="yubo-btn-violet px-7 h-11 text-[14px] font-bold cursor-pointer"
        >
          Send Privacy Request
        </button>
      </form>
    </div>
  );
}

/**
 * Full-page Legal, Safety Hub, Privacy Hub, and Community Guidelines view
 * preserving exact layout while using Kruz flame orange (#FF5A36) and native black (#0C0C0E).
 */
export function HubDocumentPage({
  pageId,
  hubId,
  onSelectPage,
}: HubDocumentPageProps) {
  const doc = DOCUMENT_PAGES[pageId] ?? DOCUMENT_PAGES.terms;
  const hub = hubId ? HUB_CONFIGS[hubId] : null;
  const [activeSectionId, setActiveSectionId] = useState<string>(
    doc.sections[0]?.id ?? ''
  );

  useEffect(() => {
    setActiveSectionId(doc.sections[0]?.id ?? '');
  }, [pageId, doc.sections]);

  useEffect(() => {
    if (doc.layout !== 'two-column-toc') return;

    const handleScroll = () => {
      let current = doc.sections[0]?.id ?? '';
      for (const section of doc.sections) {
        const el = document.getElementById(`doc-section-${section.id}`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = section.id;
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [doc.layout, doc.sections]);

  const scrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(`doc-section-${sectionId}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const heroTitle = hub ? hub.title : doc.bannerTitle ?? doc.title;

  return (
    <div className="w-full bg-white text-[#0C0C0E]">
      {/* Kruz Flame-Orange Top Hero Band */}
      <section className="w-full bg-[#FF5A36] text-[#0C0C0E] pt-28 sm:pt-36 pb-10 sm:pb-14 px-6">
        <div className="max-w-[1140px] mx-auto text-center">
          <h1 className="font-yubo-title text-[56px] sm:text-[84px] lg:text-[98px] leading-[0.94] tracking-tight text-[#0C0C0E]">
            {heroTitle}
          </h1>

          {/* Horizontal Hub Sub-Navigation Tabs */}
          {hub && (
            <nav
              aria-label={`${hub.title} sections`}
              className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-x-7 sm:gap-x-10 gap-y-3"
            >
              {hub.tabs.map((tab) => {
                const isActive = tab.id === doc.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectPage(tab.id, hub.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`font-yubo-title text-[16px] sm:text-[17px] tracking-tight pb-1.5 transition-all cursor-pointer border-b-[2.5px] ${
                      isActive
                        ? 'text-[#0C0C0E] border-[#0C0C0E]'
                        : 'text-[#0C0C0E]/75 border-transparent hover:text-[#0C0C0E] hover:border-[#0C0C0E]/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </section>

      {/* Crisp White Editorial Body */}
      {doc.layout === 'single-column' ? (
        <section className="w-full bg-white py-14 sm:py-20 px-6">
          <article className="max-w-[740px] mx-auto">
            {doc.lastUpdated && (
              <p className="italic text-[15px] text-[#333333] mb-5">
                {doc.lastUpdated}
              </p>
            )}

            <h2 className="font-yubo-title text-[36px] sm:text-[42px] leading-[1.02] text-[#0C0C0E] mb-7">
              {doc.title}
            </h2>

            <div className="space-y-10">
              {doc.sections.map((section) => (
                <div key={section.id} id={`doc-section-${section.id}`}>
                  <h3 className="font-yubo-title text-[25px] sm:text-[28px] leading-[1.08] text-[#0C0C0E] mb-4">
                    {section.heading}
                  </h3>
                  <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#1D1D1D]">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5 pl-5 list-disc text-[15px] leading-[1.68] text-[#222222]">
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </article>
        </section>
      ) : (
        <section className="w-full bg-white py-14 sm:py-20 px-6 sm:px-10">
          <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Sticky Left Table of Contents */}
            <aside
              aria-label="Table of contents"
              className="lg:col-span-3 lg:sticky lg:top-28"
            >
              <nav className="space-y-3.5 border-b border-[#E5E5E5] pb-6 lg:border-b-0 lg:pb-0">
                {doc.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className={`block w-full text-left text-[13.5px] leading-[1.45] transition-colors cursor-pointer pl-3 border-l-2 ${
                        isActive
                          ? 'font-bold text-[#0C0C0E] border-[#FF5A36]'
                          : 'font-normal text-[#444444] border-transparent hover:text-[#0C0C0E] hover:border-[#0C0C0E]/30'
                      }`}
                    >
                      {section.tocLabel}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Main Document Column */}
            <article className="lg:col-span-9 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-yubo-title text-[42px] sm:text-[54px] leading-[0.98] text-[#0C0C0E]">
                  {doc.title}
                </h2>
                {doc.lastUpdated && (
                  <span className="italic text-[13.5px] text-[#555555]">
                    {doc.lastUpdated}
                  </span>
                )}
              </div>

              <hr className="border-[#E6E6E6] my-7" />

              {/* Optional Transparency Metrics Band */}
              {doc.stats && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                  {doc.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-[#0C0C0E] text-white p-5"
                    >
                      <div className="font-yubo-display text-[#FF5A36] text-[36px] leading-none">
                        {stat.value}
                      </div>
                      <div className="mt-2 font-bold text-[14px] text-white">
                        {stat.label}
                      </div>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-white/70">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-11">
                {doc.sections.map((section) => (
                  <div
                    key={section.id}
                    id={`doc-section-${section.id}`}
                    className="scroll-mt-28"
                  >
                    <h3 className="font-yubo-title text-[24px] sm:text-[28px] leading-[1.1] text-[#0C0C0E] mb-4">
                      {section.heading}
                    </h3>
                    <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#222222]">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5 pl-5 list-disc text-[15px] leading-[1.68] text-[#222222]">
                        {section.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {doc.hasReportForm && <InlineSafetyReportForm />}
              {doc.hasDataRightsRequest && <InlineDataRightsForm />}
            </article>
          </div>
        </section>
      )}
    </div>
  );
}
