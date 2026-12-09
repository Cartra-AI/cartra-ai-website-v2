'use client';

import { useRef, useState } from 'react';
import { DEMO_CHAPTERS } from '../../content/logistics';

type DemoLang = 'en' | 'zh';

export type LogisticsDemoPlayerProps = {
  title: string;
  badgeEn: string;
  badgeZh: string;
  captionEn: string;
  captionZh: string;
};

export default function LogisticsDemoPlayer({
  title,
  badgeEn,
  badgeZh,
  captionEn,
  captionZh,
}: LogisticsDemoPlayerProps) {
  const [lang, setLang] = useState<DemoLang>('en');
  const [activeChapter, setActiveChapter] = useState<string>(DEMO_CHAPTERS[0]?.id ?? 'overview');
  const videoRef = useRef<HTMLVideoElement>(null);

  const isEn = lang === 'en';
  const src = isEn ? '/videos/cartra-efreight-demo-en.mp4' : '/videos/cartra-efreight-demo-zh.mp4';
  const trackSrc = isEn ? '/videos/cartra-efreight-demo-en.vtt' : '/videos/cartra-efreight-demo-zh.vtt';
  const trackLabel = isEn ? 'English' : '中文';
  const srcLang = isEn ? 'en' : 'zh';
  const badge = isEn ? badgeEn : badgeZh;
  const caption = isEn ? captionEn : captionZh;
  const chapterHeading = isEn ? 'Jump to workflow' : '快速跳转场景';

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
          <span className="lp-log-player__title">{title}</span>
          <span className="lp-log-player__badge">{badge}</span>
        </div>

        <div className="lp-log-lang" role="group" aria-label="Demo narration language">
          <button
            type="button"
            className="lp-log-lang__btn"
            aria-pressed={isEn}
            data-active={isEn}
            onClick={() => switchLanguage('en')}
          >
            English
          </button>
          <button
            type="button"
            className="lp-log-lang__btn"
            aria-pressed={!isEn}
            data-active={!isEn}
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
          <source src={src} type="video/mp4" />
          <track kind="captions" src={trackSrc} srcLang={srcLang} label={trackLabel} default />
        </video>
      </div>

      <div className="lp-log-player__foot">
        <div className="lp-log-chapters" aria-label={chapterHeading}>
          <span className="lp-log-chapters__label">{chapterHeading}</span>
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
                <span>{isEn ? ch.labelEn : ch.labelZh}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="lp-log-player__caption">{caption}</p>
      </div>
    </div>
  );
}
