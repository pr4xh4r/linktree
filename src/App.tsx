import type { CSSProperties } from 'react';
import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Moon,
  Share2,
  Sun,
} from 'lucide-react';
import { useTheme } from './context/theme';
import { ME_CARDS_DATA, type LinkItem } from './data/meCardsData';
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  SparkIcon,
  TwitterIcon,
} from './components/Icons';
import {
  AcademySeal,
  SketchBuildXIcon,
  SketchPortfolioIcon,
} from './components/AcademyIcons';
import { PixelWordmarkFooter } from './components/PixelWordmarkFooter';
import { assetUrl } from './utils/assetUrl';

const delayStyle = (ms: number): CSSProperties =>
  ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { profile, links } = ME_CARDS_DATA;
  const [copiedLink, setCopiedLink] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const handleShare = () => {
    const url = typeof window !== 'undefined' ? window.location.href : profile.portfolioUrl;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const featuredLinks = links.slice(0, 2);
  const connectLinks = links.slice(2);

  const quickSocials = [
    { label: 'GitHub', href: profile.githubUrl, icon: <GithubIcon className="w-5 h-5" /> },
    { label: 'LinkedIn', href: profile.linkedinUrl, icon: <LinkedinIcon className="w-5 h-5" /> },
    { label: 'X (Twitter)', href: profile.twitterUrl, icon: <TwitterIcon className="w-5 h-5" /> },
    { label: 'Instagram', href: profile.instagramUrl, icon: <InstagramIcon className="w-5 h-5" /> },
    { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail className="w-5 h-5" /> },
  ];

  const featuredCards = [
    {
      swatchClass: 'swatch-green',
      fanStyle: { '--i': 0, '--fan-r': '-4deg', '--fan-y': '6px', '--fan-y-up': '-8px' } as CSSProperties,
      cta: 'Explore builds',
      icon: <SketchPortfolioIcon className="relative w-9 h-9 sm:w-11 sm:h-11" />,
    },
    {
      swatchClass: 'swatch-cactus',
      fanStyle: { '--i': 1, '--fan-r': '4deg', '--fan-y': '6px', '--fan-y-up': '-8px' } as CSSProperties,
      cta: 'View projects',
      icon: <SketchBuildXIcon className="relative w-9 h-9 sm:w-11 sm:h-11" />,
    },
  ];

  const renderCurvedBlock = (item: LinkItem) => {
    const isExternal = item.href.startsWith('http');
    return (
      <a
        key={item.id}
        href={item.href}
        title={item.subtitle}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="ios-curved-block group relative w-full min-h-[50px] sm:h-[52px] rounded-full px-11 flex items-center justify-center text-[var(--text-heading)]"
      >
        <span className="text-[14px] sm:text-[15px] font-medium tracking-[-0.015em] truncate">
          {item.label}
        </span>
        <span className="w-7 h-7 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center absolute right-2.5 opacity-80 group-hover:opacity-100 group-hover:bg-[var(--accent-fill)] group-hover:text-[#f7f6f8] transition-colors duration-150">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </a>
    );
  };

  return (
    <div className="relative min-h-[100dvh] bg-[var(--bg-page)] text-[var(--text-body)] flex flex-col justify-between overflow-x-clip">
      {/* Organic Cut-Paper Hero Seal Silhouette with Soft Bottom Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-[560px] max-w-[96vw] h-[490px] z-0 select-none hero-seal-mask"
      >
        <AcademySeal
          className="w-full h-full -rotate-8 text-[var(--bg-arch)]"
        />
      </div>

      {/* Top Editorial Utility Bar */}
      <header className="relative z-10 w-full max-w-[540px] mx-auto px-4 sm:px-5 pt-[max(1.25rem,env(safe-area-inset-top))] flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-heading)]">
          <SparkIcon className="w-4 h-4 text-[var(--accent)]" />
          <span className="font-editorial-serif text-base font-medium tracking-[-0.02em]">
            {profile.handle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            aria-label={copiedLink ? 'Link copied' : 'Copy profile link'}
            title={copiedLink ? 'Link copied' : 'Copy profile link'}
            className="ios-pressable p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill-bar)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer shadow-sm"
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="ios-pressable p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill-bar)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer shadow-sm"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* Centered Editorial Linktree Stack */}
      <main className="relative z-10 w-full max-w-[492px] mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-10 flex flex-col items-center">
        {/* Hero */}
        <section
          style={delayStyle(0)}
          className="ios-enter flex flex-col items-center text-center mb-6 sm:mb-7"
        >
          <div className="w-24 h-24 sm:w-26 sm:h-26 rounded-full overflow-hidden border-2 border-[var(--ink-frame)] bg-[#e9e4de] shadow-[0_12px_28px_-8px_var(--accent-glow)] mb-4">
            <img
              src={assetUrl('/hero_avatar.jpg')}
              alt={profile.name}
              width={104}
              height={104}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center select-none"
            />
          </div>

          <h1 className="font-editorial-serif text-[30px] sm:text-[36px] font-medium text-[var(--text-heading)]">
            @{profile.handle}
          </h1>

          <p className="text-[13px] sm:text-[14px] font-medium text-[var(--accent)] mt-1.5">
            {profile.role}
          </p>

          <p className="text-[13px] sm:text-[14px] text-[var(--text-muted)] mt-1 max-w-xs leading-snug">
            {profile.bio}
          </p>
        </section>

        {/* Two-Tone Fanned Featured Cards */}
        <div className="w-full grid grid-cols-2 gap-3 sm:gap-4 mb-6">
          {featuredLinks.map((item, idx) => {
            const cardSpec = featuredCards[idx] ?? featuredCards[0];
            const isExternal = item.href.startsWith('http');
            return (
              <a
                key={item.id}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                style={cardSpec.fanStyle}
                className="academy-fan-card group rounded-[18px] sm:rounded-[20px] overflow-hidden flex flex-col"
              >
                {/* Tinted Top Band with Organic Cut-Paper Seal + Sketch Icon */}
                <div
                  className={`${cardSpec.swatchClass} relative grid place-items-center h-20 sm:h-24 w-full overflow-hidden`}
                  style={{ backgroundColor: 'var(--swatch-band)' }}
                >
                  <AcademySeal
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-7 w-[60px] sm:w-[74px]"
                    style={{ color: 'var(--swatch-seal)' }}
                  />
                  {cardSpec.icon}
                </div>

                {/* Neutral Lower Body */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h2 className="font-editorial-serif text-[18px] sm:text-[21px] font-medium text-[var(--text-heading)] leading-tight">
                      {item.label}
                    </h2>
                    <p className="text-[11px] sm:text-[12px] text-[var(--text-muted)] mt-1 sm:mt-1.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill-bar)] text-[10px] sm:text-[11px] font-medium text-[var(--text-heading)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)] transition-colors whitespace-nowrap">
                      <span>{cardSpec.cta}</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Prompt-Pill Style Directory Links */}
        <div style={delayStyle(85)} className="ios-enter w-full">
          <p className="text-center text-[12px] font-medium text-[var(--text-muted)] mb-2.5 sm:mb-3">
            Connect &amp; Links
          </p>
          <div className="w-full space-y-2.5 sm:space-y-3">
            {connectLinks.map((item) => renderCurvedBlock(item))}
          </div>
        </div>

        {/* Floating Icon-Only Social Row */}
        <div
          style={delayStyle(120)}
          className="ios-enter flex items-center justify-center gap-1 sm:gap-2 mt-6 sm:mt-7"
        >
          {quickSocials.map((social) => {
            const isExternal = social.href.startsWith('http');
            return (
              <a
                key={social.label}
                href={social.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                title={social.label}
                className="ios-pressable relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[var(--text-heading)] hover:text-[var(--accent)] before:absolute before:-inset-0.5"
              >
                {social.icon}
              </a>
            );
          })}
          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy link"
            title="Copy link"
            className="ios-pressable relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[var(--text-heading)] hover:text-[var(--accent)] cursor-pointer before:absolute before:-inset-0.5"
          >
            {copiedLink ? (
              <Check className="w-5 h-5 text-[var(--accent)]" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        </div>
      </main>

      {/* Subtle Animated Green Pixel Wordmark Footer */}
      <div style={delayStyle(150)} className="ios-enter relative z-10">
        <PixelWordmarkFooter />
      </div>
    </div>
  );
}

export default App;
