'use client';

import { useRef, useState } from 'react';
import { DEMO_CHAPTERS } from '../../content/logistics';

type DemoLang = 'en' | 'zh';

const SOURCES: Record<
  DemoLang,
  {
    src: string;
    trackSrc: string;
    trackLabel: string;
    srcLang: string;
    badge: string;
    caption: string;
    chapterHeading: string;
  }
> = {
  en: {
    src: '/videos/cartra-efreight-demo-en.mp4',
    trackSrc: '/videos/cartra-efreight-demo-en.vtt',
    trackLabel: 'English',
    srcLang: 'en',
    badge: '2:40 walkthrough · English narration',
    caption: 'Watch Eva work end to end inside Outlook, e-Freight, and Cartra OS (100% synthetic freight data).',
    chapterHeading: 'Jump to workflow',
  },
  zh: {
    src: '/videos/cartra-efreight-demo-zh.mp4',
    trackSrc: '/videos/cartra-efreight-demo-zh.vtt',
    trackLabel: '中文',
    srcLang: 'zh',
    badge: '2:40 完整演示 · 中文普通话配音',
    caption: '观看 Eva 在 Outlook、e-Freight 与 Cartra OS 中的全流程演示（全部为演示数据，不含真实客户信息）。',
    chapterHeading: '快速跳转场景',
  },
};

export default function LogisticsDemoPlayer() {
  const [lang, setLang] = useState<DemoLang>('en');
  const [activeChapter, setActiveChapter] = useState<string>(DEMO_CHAPTERS[0]?.id ?? 'overview');
  const videoRef = useRef<HTMLVideoElement>(null);

  const current = SOURCES[lang];

  function switchLanguage(next: DemoLang) {
    if (next === lang) return;
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setLang(next);
    setActiveChapter(DEMO_CHAPTERS[0]?.id ?? 'overview');
  }

  function jumpToChapter(id: string, seconds: number) {
    setActiveChapter(id);
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = seconds;
    void el.play().catch(() => {
      // Browser autoplay restriction: user can press play from the seeked timestamp.
    });
  }

  function handleTimeUpdate() {
    const el = videoRef.current;
    if (!el) return;
    const t = el.currentTime;
    let matched = DEMO_CHAPTERS[0]?.id ?? 'overview';
    for (const ch of DEMO_CHAPTERS) {
      if (t >= ch.timeSeconds - 0.25) {
        matched = ch.id;
      }
    }
    if (matched !== activeChapter) {
      setActiveChapter(matched);
    }
  }

  return (
    <div id="demo" className="lp-log-player lp-anchor">
      <div className="lp-log-player__bar">
        <div className="lp-log-player__meta">
          <span className="lp-log-player__dot" aria-hidden />
          <span className="lp-log-player__title">Cartra OS × e-Freight</span>
          <span className="lp-log-player__badge">{current.badge}</span>
        </div>

        <div className="lp-log-lang" role="group" aria-label="Demo narration language">
          <button
            type="button"
            className="lp-log-lang__btn"
            aria-pressed={lang === 'en'}
            data-active={lang === 'en'}
            onClick={() => switchLanguage('en')}
          >
            English
          </button>
          <button
            type="button"
            className="lp-log-lang__btn"
            aria-pressed={lang === 'zh'}
            data-active={lang === 'zh'}
            onClick={() => switchLanguage('zh')}
          >
            中文
          </button>
        </div>
      </div>

      <div className="lp-log-player__frame">
        <video
          key={lang}
          ref={videoRef}
          className="lp-log-player__video"
          controls
          playsInline
          preload="metadata"
          poster="/videos/cartra-efreight-demo-poster.webp"
          onTimeUpdate={handleTimeUpdate}
        >
          <source src={current.src} type="video/mp4" />
          <track
            kind="captions"
            src={current.trackSrc}
            srcLang={current.srcLang}
            label={current.trackLabel}
            default
          />
        </video>
      </div>

      <div className="lp-log-player__foot">
        <div className="lp-log-chapters" aria-label={current.chapterHeading}>
          <span className="lp-log-chapters__label">{current.chapterHeading}</span>
          <div className="lp-log-chapters__list">
            {DEMO_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className="lp-log-chapter"
                data-active={activeChapter === ch.id}
                onClick={() => jumpToChapter(ch.id, ch.timeSeconds)}
              >
                <span className="lp-log-chapter__time">{ch.timeLabel}</span>
                <span>{lang === 'en' ? ch.labelEn : ch.labelZh}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="lp-log-player__caption">{current.caption}</p>
      </div>
    </div>
  );
}
