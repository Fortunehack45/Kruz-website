import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  LayoutGrid,
  MessageCircle,
  Send,
  SlidersHorizontal,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { FRIEND_REQUESTS, LIVE_PROFILES } from '../data/yuboData';
import { cycleStreamIndex } from '../data/yuboLogic';
import { AppleIcon, GooglePlayColorIcon, KruzLogoMark } from './YuboGraphics';
import { useScrollReveal } from '../utils/useScrollReveal';

interface FeaturePhoneSectionProps {
  onOpenDownload: (platform?: 'ios' | 'android') => void;
}

type PhoneTab = 'swipe' | 'chat' | 'vibes' | 'friends' | 'live';

const AUTO_CYCLE_TABS: PhoneTab[] = ['friends', 'swipe', 'chat', 'live'];

interface ChatBubble {
  id: string;
  sender: string;
  text: string;
  mine?: boolean;
}

export function FeaturePhoneSection({ onOpenDownload }: FeaturePhoneSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.15);
  const [activeTab, setActiveTab] = useState<PhoneTab>('friends');
  const [autoPlay, setAutoPlay] = useState(true);
  const [acceptedIds, setAcceptedIds] = useState<Record<string, boolean>>({});
  const [dismissedIds, setDismissedIds] = useState<Record<string, boolean>>({});
  const [profileIdx, setProfileIdx] = useState(0);
  const [messages, setMessages] = useState<ChatBubble[]>([
    { id: 'm1', sender: 'Ada', text: 'Are you joining tonight’s audio Space?' },
    { id: 'm2', sender: 'Chidi', text: 'Already in. Come through before we start.' },
    { id: 'm3', sender: 'You', text: 'On my way now.', mine: true },
  ]);
  const [chatDraft, setChatDraft] = useState('');

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = AUTO_CYCLE_TABS.indexOf(prev);
        return AUTO_CYCLE_TABS[(idx + 1) % AUTO_CYCLE_TABS.length];
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const handleSelectTab = (tab: PhoneTab) => {
    setAutoPlay(false);
    setActiveTab(tab);
  };

  const handleAcceptFriend = (id: string) => {
    setAutoPlay(false);
    setAcceptedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDismissFriend = (id: string) => {
    setAutoPlay(false);
    setDismissedIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatDraft.trim();
    if (!trimmed) return;
    setAutoPlay(false);
    setMessages((prev) => [
      ...prev,
      { id: `m-${Date.now()}`, sender: 'You', text: trimmed, mine: true },
    ]);
    setChatDraft('');
  };

  const visibleRequests = FRIEND_REQUESTS.filter((r) => !dismissedIds[r.id]);
  const currentProfile = LIVE_PROFILES[profileIdx];

  return (
    <section
      id="second-section-yubo"
      ref={ref}
      className="relative w-full bg-[#0C0C0E] text-white py-20 sm:py-28 lg:py-32 px-6 sm:px-10 overflow-hidden"
    >
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* Left Column: POST. SPACE. EARN. + Store Badges */}
        <div
          className={`lg:col-span-6 flex flex-col items-start yubo-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <h2 className="font-yubo-display text-[#FF5A36] text-[56px] sm:text-[74px] lg:text-[86px] leading-[0.88] tracking-[-0.03em]">
            <span className="block">Post.</span>
            <span className="block">Space.</span>
            <span className="block">Earn.</span>
          </h2>

          <div className="mt-9 sm:mt-11 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDownload('ios')}
              className="flex items-center gap-3 bg-[#0C0C0E] text-white border border-white/40 hover:border-[#FF5A36] hover:bg-white/5 rounded-xl px-5 py-2.5 transition-all duration-300 cursor-pointer"
              aria-label="Download on the App Store"
            >
              <AppleIcon className="w-7 h-7 shrink-0" />
              <div className="text-left leading-tight">
                <div className="text-[10px] font-medium tracking-wide text-white/80">
                  Download on the
                </div>
                <div className="text-[18px] font-bold tracking-tight -mt-0.5">
                  App Store
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenDownload('android')}
              className="flex items-center gap-3 bg-[#0C0C0E] text-white border border-white/40 hover:border-[#FF5A36] hover:bg-white/5 rounded-xl px-5 py-2.5 transition-all duration-300 cursor-pointer"
              aria-label="Get it on Google Play"
            >
              <GooglePlayColorIcon className="w-6 h-6 shrink-0" />
              <div className="text-left leading-tight">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-white/80">
                  GET IT ON
                </div>
                <div className="text-[18px] font-bold tracking-tight -mt-0.5">
                  Google Play
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: Native Dark-Mode Kruz Smartphone UI Showcase (exact same phone frame) */}
        <div
          className={`lg:col-span-6 flex justify-center yubo-reveal ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <div className="relative w-[312px] sm:w-[336px] h-[640px] sm:h-[678px] rounded-[50px] bg-[#151518] p-[11px] shadow-[0_32px_90px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
            {/* Inner Phone Screen */}
            <div className="w-full h-full rounded-[40px] bg-[#0C0C0E] text-white overflow-hidden flex flex-col relative">
              {/* iOS Status Bar */}
              <div className="px-6 pt-3.5 pb-2 flex items-center justify-between text-[12px] font-semibold text-white shrink-0">
                <span>9:41</span>
                <div className="w-20 h-5 rounded-full bg-black/90" aria-hidden="true" />
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <div className="flex items-end gap-[1.5px] h-2.5">
                    <span className="w-[2.5px] h-1 bg-white rounded-full" />
                    <span className="w-[2.5px] h-1.5 bg-white rounded-full" />
                    <span className="w-[2.5px] h-2 bg-white rounded-full" />
                    <span className="w-[2.5px] h-2.5 bg-white rounded-full" />
                  </div>
                  <div className="w-5 h-2.5 border border-white/70 rounded-[3px] p-[1px] flex items-center">
                    <div className="w-full h-full bg-white rounded-[1px]" />
                  </div>
                </div>
              </div>

              {/* Screen Body */}
              <div className="flex-1 overflow-hidden flex flex-col px-4 pb-2">
                {activeTab === 'friends' && (
                  <div
                    key="squads-screen"
                    className="flex-1 flex flex-col overflow-hidden animate-yubo-fade-slide"
                  >
                    {/* Squads Header */}
                    <div className="flex items-center justify-between py-2">
                      <span className="font-yubo-condensed text-[28px] tracking-normal text-white leading-none">
                        Squads
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-8 h-8 rounded-full bg-[#1E1E23] flex items-center justify-center text-white/80"
                          aria-hidden="true"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                        </span>
                        <span className="inline-flex items-center gap-1.5 bg-[#1E1E23] rounded-full px-2.5 py-1 text-[11px] font-bold">
                          <KruzLogoMark className="w-3.5 h-3.5" />
                          Wallet
                        </span>
                        <span
                          className="w-8 h-8 rounded-full bg-[#1E1E23] flex items-center justify-center text-white/80"
                          aria-hidden="true"
                        >
                          <User className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    <div className="text-[12px] font-bold text-white/90 mt-1 mb-2">
                      Suggested Squads
                    </div>

                    {/* Squads Join Rows */}
                    <div className="flex-1 overflow-y-auto space-y-2.5 pr-0.5">
                      {visibleRequests.map((req) => {
                        const isAccepted = Boolean(acceptedIds[req.id]);
                        return (
                          <div
                            key={req.id}
                            className="flex items-center justify-between gap-2.5 py-0.5"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={req.avatar}
                                alt={req.name}
                                className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-white/15"
                              />
                              <div className="min-w-0">
                                <div className="text-[13px] font-bold text-white truncate leading-tight">
                                  {req.name}
                                </div>
                                <div className="text-[11px] text-white/45 truncate">
                                  {req.handle}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleAcceptFriend(req.id)}
                                className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                                  isAccepted
                                    ? 'bg-[#22C55E] text-[#0C0C0E]'
                                    : 'bg-[#F4F4F6] text-[#0C0C0E] hover:bg-[#FF5A36] hover:text-white'
                                }`}
                              >
                                {isAccepted ? 'Joined ✓' : 'Join'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDismissFriend(req.id)}
                                className="text-white/40 hover:text-white transition-colors p-0.5 cursor-pointer"
                                aria-label={`Dismiss ${req.name}`}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeTab === 'swipe' && (
                  <div
                    key="vibematch-screen"
                    className="flex-1 flex flex-col gap-3 pt-1 animate-yubo-fade-slide"
                  >
                    <div className="relative flex-1 rounded-[26px] overflow-hidden bg-[#151518]">
                      <img
                        src={currentProfile.photo}
                        alt={currentProfile.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-black/65 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                        VibeMatch
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[22px] font-extrabold text-white">
                            {currentProfile.name}
                          </span>
                          <span className="text-[17px] font-semibold text-white/80">
                            {currentProfile.age}
                          </span>
                        </div>
                        <div className="text-[12px] text-white/75 mb-2">
                          {currentProfile.location}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {currentProfile.tags.map((tag) => (
                            <span
                              key={tag}
                              className="bg-white/15 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-4 pb-1">
                      <button
                        type="button"
                        onClick={() => {
                          setAutoPlay(false);
                          setProfileIdx((i) => cycleStreamIndex(i, LIVE_PROFILES.length, 'next'));
                        }}
                        className="w-12 h-12 rounded-full bg-[#1E1E23] hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                        aria-label="Skip profile"
                      >
                        <X className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAutoPlay(false);
                          setProfileIdx((i) => cycleStreamIndex(i, LIVE_PROFILES.length, 'next'));
                        }}
                        className="w-14 h-14 rounded-full bg-[#FF5A36] hover:scale-105 text-white flex items-center justify-center transition-transform cursor-pointer shadow-lg"
                        aria-label="Connect on VibeMatch"
                      >
                        <Check className="w-6 h-6 stroke-[3]" />
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'chat' && (
                  <div
                    key="chat-screen"
                    className="flex-1 flex flex-col pt-1 overflow-hidden animate-yubo-fade-slide"
                  >
                    <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                      <span className="font-yubo-condensed text-[26px] text-white leading-none">
                        Messages
                      </span>
                      <span className="text-[10px] font-bold bg-[#FF5A36] text-white px-2.5 py-0.5 rounded-full">
                        Private
                      </span>
                    </div>

                    <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${msg.mine ? 'items-end' : 'items-start'}`}
                        >
                          {!msg.mine && (
                            <span className="text-[10px] text-white/50 ml-1 mb-0.5">
                              {msg.sender}
                            </span>
                          )}
                          <div
                            className={`max-w-[82%] px-3.5 py-2 rounded-2xl text-[12px] font-medium leading-snug ${
                              msg.mine
                                ? 'bg-[#FF5A36] text-white rounded-br-sm'
                                : 'bg-[#1E1E23] text-white rounded-bl-sm'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        value={chatDraft}
                        onChange={(e) => {
                          setAutoPlay(false);
                          setChatDraft(e.target.value);
                        }}
                        placeholder="Message your squad..."
                        aria-label="Send a chat message"
                        className="flex-1 bg-[#1E1E23] text-white placeholder:text-white/40 text-[12px] px-3.5 py-2.5 rounded-full outline-none focus:ring-1 focus:ring-[#FF5A36]"
                      />
                      <button
                        type="submit"
                        className="w-9 h-9 rounded-full bg-[#FF5A36] text-white flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
                        aria-label="Send message"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )}

                {(activeTab === 'live' || activeTab === 'vibes') && (
                  <div
                    key={activeTab === 'vibes' ? 'market-screen' : 'spaces-screen'}
                    className="flex-1 flex flex-col pt-1 overflow-hidden animate-yubo-fade-slide"
                  >
                    <div className="flex items-center justify-between pb-2.5">
                      <span className="font-yubo-condensed text-[26px] text-white leading-none">
                        {activeTab === 'vibes' ? 'Post Market' : 'Kruz Spaces'}
                      </span>
                      <span className="text-[10px] font-bold text-[#22C55E] inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                        {activeTab === 'vibes' ? 'Trending' : 'Live now'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 flex-1 overflow-y-auto pb-1">
                      {LIVE_PROFILES.slice(0, 4).map((room, idx) => (
                        <button
                          key={`${room.id}-${idx}`}
                          type="button"
                          onClick={() => handleSelectTab('chat')}
                          className="relative rounded-2xl overflow-hidden bg-[#151518] min-h-[168px] text-left group cursor-pointer"
                        >
                          <img
                            src={room.photo}
                            alt={room.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                          <span className="absolute top-2 left-2 bg-black/75 backdrop-blur-sm text-[9px] font-bold px-2 py-0.5 rounded-full text-white">
                            {activeTab === 'vibes'
                              ? `+${(12 + idx * 7).toFixed(1)}% · ${room.viewers} KZ`
                              : `${room.viewers} tuned in`}
                          </span>
                          <div className="absolute bottom-2.5 left-2.5 right-2.5">
                            <div className="text-[12px] font-bold text-white leading-tight">
                              {room.name}
                            </div>
                            <div className="text-[10px] text-[#FF5A36] font-semibold">
                              {room.tags[0]}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Auto-cycle subtle progress bar */}
              {autoPlay && (
                <div className="px-6 pb-1 shrink-0" aria-hidden="true">
                  <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                    <div
                      key={activeTab}
                      className="h-full bg-[#FF5A36] animate-yubo-progress"
                    />
                  </div>
                </div>
              )}

              {/* Bottom 5-icon Dark Navigation Dock */}
              <div className="px-4 pt-2 pb-4 border-t border-white/10 flex items-center justify-around shrink-0 bg-[#0C0C0E]">
                {(
                  [
                    { id: 'swipe', icon: Sparkles, label: 'VibeMatch' },
                    { id: 'chat', icon: MessageCircle, label: 'Chat' },
                    { id: 'vibes', icon: Heart, label: 'Market' },
                    { id: 'friends', icon: Users, label: 'Squads' },
                    { id: 'live', icon: LayoutGrid, label: 'Spaces' },
                  ] as const
                ).map(({ id, icon: Icon, label }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectTab(id)}
                      className={`flex flex-col items-center gap-1 p-1.5 transition-colors cursor-pointer ${
                        active ? 'text-[#FF5A36]' : 'text-white/35 hover:text-white/75'
                      }`}
                      aria-label={`${label} tab`}
                      aria-pressed={active}
                    >
                      <Icon className="w-5 h-5" />
                      <span
                        className={`w-1 h-1 rounded-full transition-opacity ${
                          active ? 'bg-[#FF5A36] opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Home indicator bar */}
              <div className="pb-2 flex justify-center shrink-0" aria-hidden="true">
                <div className="w-28 h-1 rounded-full bg-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
