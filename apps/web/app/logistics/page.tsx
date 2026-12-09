import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '../components/JsonLd';
import LandingNav from '../components/landing/LandingNav';
import ProductName from '../components/landing/ProductName';
import { Arrow, CallButton, Reveal } from '../components/landing/primitives';
import { ClosingSection, FaqSection } from '../components/landing/sections';
import LogisticsDemoPlayer from '../components/logistics/LogisticsDemoPlayer';
import {
  COMPARISON_ROWS,
  CONNECT_GUIDE_URL,
  EFREIGHT_MODULES,
  LOGISTICS_FAQS,
  LOGISTICS_PATH,
  LOGISTICS_SEO,
  LOGISTICS_WORKFLOWS,
  PARTNERSHIP_STEPS,
  PRICING_TIERS,
  TRUST_CONTROLS,
} from '../content/logistics';
import { absoluteUrl, createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from '../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: LOGISTICS_SEO.title,
  description: LOGISTICS_SEO.description,
  path: LOGISTICS_PATH,
});

function CheckIcon({ className = 'lp-usecase__check' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChatGptMark() {
  return (
    <svg aria-hidden className="lp-log-brand-svg" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

function ClaudeMark() {
  return (
    <svg aria-hidden className="lp-log-brand-svg" viewBox="0 0 24 24" fill="#D97757">
      <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </svg>
  );
}

export default function LogisticsPage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Cartra OS', path: '/os' },
          { name: 'Logistics & e-Freight', path: LOGISTICS_PATH },
        ])}
      />
      <JsonLd
        data={createServiceJsonLd({
          name: 'Cartra OS for Logistics & e-Freight',
          description: LOGISTICS_SEO.description,
          serviceType: 'AI operations platform for freight forwarders',
          path: LOGISTICS_PATH,
          category: 'Logistics & Freight Forwarding',
        })}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Cartra OS × e-Freight Demo Walkthrough',
          description:
            'See Eva, an AI operations coordinator on Cartra OS, sort Outlook folders, enter Pre-Alerts and eDocs in e-Freight, file ISF 10+2 to CBP, catch demurrage risks, and learn new rules by email.',
          thumbnailUrl: [absoluteUrl('/videos/cartra-efreight-demo-poster.webp')],
          contentUrl: absoluteUrl('/videos/cartra-efreight-demo-en.mp4'),
          duration: 'PT2M40S',
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: LOGISTICS_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />

      <LandingNav />

      <main>
        {/* ───────── Hero + Demo Video ───────── */}
        <section className="lp-product-hero lp-log-hero" aria-labelledby="logistics-title">
          <div className="lp-wrap">
            <div className="flex flex-wrap items-center gap-3 lp-hero-in" style={{ '--d': '40ms' } as CSSProperties}>
              <Link href="/os" className="lp-product-name-link">
                <ProductName name="Cartra OS" />
              </Link>
              <span className="lp-mono" style={{ color: 'var(--lp-muted)' }}>
                Built for forwarders on e-Freight
              </span>
            </div>

            <h1 id="logistics-title" className="lp-display lp-h1 lp-h1--home mt-6 max-w-[22ch] lp-hero-in" style={{ '--d': '80ms' } as CSSProperties}>
              <span className="block">Your AI operations coordinator,</span>
              <span className="lp-accent block">running inside e-Freight.</span>
            </h1>

            <div className="mt-5 grid gap-7 lp-hero-in" style={{ '--d': '150ms' } as CSSProperties}>
              <p className="lp-lede max-w-[42rem]">
                With Cartra OS, your AI coordinator Eva gets her own dedicated computer and her own e-Freight login — sorting
                Outlook, entering pre-alerts and eDocs, filing ISF 10+2, updating ETAs and LFDs, and flagging demurrage risks —
                backed by Cartra’s team as your ongoing hands-on partner.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <CallButton location="logistics_hero">Book a demo</CallButton>
                <a href="#workflows" className="lp-btn lp-btn--line">
                  See what Eva handles
                  <Arrow />
                </a>
                <a href="#pricing" className="lp-btn lp-btn--line">
                  Pricing
                  <Arrow />
                </a>
              </div>

              <div className="lp-log-works">
                <div className="lp-log-works__row" aria-label="Systems and channels supported">
                  <span className="lp-log-works__label">Works with</span>
                  <ul className="lp-log-works__list">
                    <li>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static brand mark */}
                      <img src="/integrations/efreight.png" alt="" className="lp-log-works__icon" />
                      <span>e-Freight</span>
                    </li>
                    <li>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static brand mark */}
                      <img src="/integrations/microsoftoutlook.svg" alt="" className="lp-log-works__icon" />
                      <span>Outlook</span>
                    </li>
                    <li>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static brand mark */}
                      <img src="/integrations/gmail.svg" alt="" className="lp-log-works__icon" />
                      <span>Gmail</span>
                    </li>
                    <li>
                      <ChatGptMark />
                      <span>ChatGPT</span>
                    </li>
                    <li>
                      <ClaudeMark />
                      <span>Claude</span>
                    </li>
                  </ul>
                </div>
                <p className="lp-log-works__partner">
                  The official AI platform for e-Freight, built by Cartra AI in partnership with E-Freight Technology Inc. ·
                  English &amp; 中文 supported.
                </p>
              </div>
            </div>

            <div className="mt-10 lg:mt-14 lp-hero-in" style={{ '--d': '220ms' } as CSSProperties}>
              <LogisticsDemoPlayer />
            </div>
          </div>
        </section>

        {/* ───────── One Unified Platform (Cartra OS Framing) ───────── */}
        <section className="lp-section" style={{ paddingBottom: 0 }} aria-labelledby="platform-title">
          <div className="lp-wrap">
            <Reveal>
              <div className="lp-log-banner">
                <div>
                  <p className="lp-tag">One central operating platform</p>
                  <h2 id="platform-title" className="lp-statement mt-3 max-w-[24ch]">
                    Not disconnected scripts. One coordinator working across your whole e-Freight desk.
                  </h2>
                  <p className="lp-lede mt-4 max-w-[40rem]">
                    Instead of brittle one-off automations that break whenever a carrier changes a PDF, Eva works inside
                    Cartra OS on her own computer with her own e-Freight login — covering every module your team uses today.
                  </p>
                </div>
                <div className="lp-log-modules">
                  <p className="lp-mono" style={{ color: 'var(--lp-muted)' }}>
                    Works across e-Freight modules
                  </p>
                  <ul className="lp-log-modules__grid mt-3" aria-label="e-Freight modules supported">
                    {EFREIGHT_MODULES.map((mod) => (
                      <li key={mod}>{mod}</li>
                    ))}
                    <li className="lp-log-modules__more">eDocs · ISF · Logs</li>
                  </ul>
                  <p className="lp-small mt-4">
                    Pre-alerts, ISF, and arrival updates are concrete examples — not hard limits. Tell our team which
                    workflow slows your desk down and we configure Eva around it.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── 6 Core Freight Workflows from the Demo ───────── */}
        <section id="workflows" className="lp-section lp-anchor" aria-labelledby="workflows-title">
          <div className="lp-wrap">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
              <Reveal>
                <p className="lp-tag">What Eva handles</p>
                <h2 id="workflows-title" className="lp-statement mt-3 max-w-[22ch]">
                  Built around how freight forwarders actually run
                </h2>
              </Reveal>
              <Reveal delay={80}>
                <p className="lp-lede max-w-[34rem] lg:ml-auto">
                  Every workflow shown in the demo runs directly inside Outlook and e-Freight, configured to your company’s
                  folders, filing habits, and approval rules.
                </p>
              </Reveal>
            </div>

            <div className="lp-usecases mt-10 lg:mt-12">
              {LOGISTICS_WORKFLOWS.map((wf, i) => (
                <Reveal key={wf.number} delay={(i % 3) * 70} className="lp-usecase">
                  <div className="flex items-center justify-between gap-2">
                    <p className="lp-usecase__area">{wf.area}</p>
                    <span className="lp-mono" style={{ color: 'var(--lp-faint)' }}>
                      {wf.number}
                    </span>
                  </div>
                  <h3 className="lp-usecase__title">{wf.title}</h3>
                  <p className="lp-usecase__body">{wf.body}</p>
                  <ul className="lp-usecase__does">
                    {wf.bullets.map((b) => (
                      <li key={b}>
                        <CheckIcon />
                        {b}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Companion Integrations: ChatGPT & Claude + Cartra Tracking ───────── */}
        <section id="integrations" className="lp-section lp-anchor" style={{ paddingTop: 0 }} aria-labelledby="companions-title">
          <div className="lp-wrap">
            <Reveal>
              <p className="lp-tag">Included &amp; connected</p>
              <h2 id="companions-title" className="lp-statement mt-3 max-w-[24ch]">
                Instant e-Freight answers for your team — and self-serve tracking for your customers
              </h2>
              <p className="lp-lede mt-4 max-w-[42rem]">
                Alongside Eva working inside Cartra OS, the same e-Freight connection powers live read-only lookups in
                ChatGPT and Claude for your staff, plus scoped self-serve tracking for your shippers and consignees.
              </p>
            </Reveal>

            <div className="lp-log-companions mt-10 lg:mt-12">
              {/* Card 1: ChatGPT & Claude Connector */}
              <Reveal className="lp-log-companion">
                <div className="lp-log-companion__head">
                  <span className="lp-tag">For your internal team · Included</span>
                  <div className="lp-log-companion__marks" aria-hidden>
                    <ChatGptMark />
                    <ClaudeMark />
                  </div>
                </div>
                <h3 className="lp-display lp-h3 mt-4">e-Freight right inside ChatGPT and Claude</h3>
                <p className="lp-body mt-3">
                  Give sales, ops, and accounting quick, read-only answers from e-Freight in the ChatGPT or Claude window
                  they already keep open — set up in minutes with each person’s own Cartra sign-in.
                </p>

                <ul className="lp-usecase__does mt-5">
                  <li>
                    <CheckIcon />
                    Each staff member signs in with their own Cartra account and access level
                  </li>
                  <li>
                    <CheckIcon />
                    Read-only lookup across shipments, arrivals, invoices, and vendor bills
                  </li>
                  <li>
                    <CheckIcon />
                    Works in English and Chinese; pairs seamlessly with Eva on Cartra OS
                  </li>
                </ul>

                <div className="lp-log-example mt-6" aria-label="Synthetic example query in ChatGPT or Claude">
                  <p className="lp-log-example__bar">
                    <span>ChatGPT / Claude · Cartra Logistics connector</span>
                    <span>Read-only · Example</span>
                  </p>
                  <div className="lp-log-example__body">
                    <p className="lp-log-example__q">
                      “Which air exports leave LAX tomorrow, and which October invoices are still open for Redwood Outfitters?”
                    </p>
                    <p className="lp-log-example__a">
                      4 air export files depart LAX tomorrow (63 pcs · 2,315 kg). Redwood Outfitters has 2 open October
                      invoices — ready to draft a warehouse cut-off reminder or customer statement.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={CONNECT_GUIDE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lp-link"
                  >
                    ChatGPT &amp; Claude setup guide
                    <Arrow />
                  </a>
                </div>
              </Reveal>

              {/* Card 2: Cartra Tracking (Customer-facing) */}
              <Reveal delay={100} className="lp-log-companion">
                <div className="lp-log-companion__head">
                  <span className="lp-tag">For your customers · Cartra Tracking</span>
                  <span className="lp-log-pill">Customer add-on</span>
                </div>
                <h3 className="lp-display lp-h3 mt-4">Let shippers and consignees track their own freight</h3>
                <p className="lp-body mt-3">
                  Your customers connect Cartra Tracking to their own ChatGPT or Claude and check shipment status, vessel or
                  flight, arrival, customs release, Last Free Day, and delivery anytime — cutting “where is my container?”
                  emails to your desk.
                </p>

                <ul className="lp-usecase__does mt-5">
                  <li>
                    <CheckIcon />
                    Scoped strictly to shipments where they are the shipper or consignee
                  </li>
                  <li>
                    <CheckIcon />
                    Never exposes your buy costs, vendor bills, internal notes, or other accounts
                  </li>
                  <li>
                    <CheckIcon />
                    Optionally share their own customer invoices on a per-account basis
                  </li>
                </ul>

                <div className="lp-log-example mt-6" aria-label="Synthetic customer tracking example">
                  <p className="lp-log-example__bar">
                    <span>Shipper’s ChatGPT · Cartra Tracking</span>
                    <span>Customer-scoped · Example</span>
                  </p>
                  <div className="lp-log-example__body">
                    <p className="lp-log-example__q">“Where is container CRTU 104233-7? And what about TGBU 551200-4?”</p>
                    <p className="lp-log-example__a">
                      <strong>CRTU 104233-7</strong> is on PACIFIC HARMONY 024E, arriving Los Angeles 11/06 with Last Free Day
                      11/10. <strong>TGBU 551200-4</strong> is not found for your account.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <CallButton variant="line" size="sm" location="logistics_tracking_card">
                    Ask about Cartra Tracking
                  </CallButton>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────── Today vs With Cartra OS ───────── */}
        <section className="lp-section" style={{ paddingTop: 0 }} aria-labelledby="compare-title">
          <div className="lp-wrap">
            <Reveal>
              <p className="lp-tag">What changes</p>
              <h2 id="compare-title" className="lp-statement mt-3 max-w-[22ch]">
                Same team, same e-Freight — without the manual retyping
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <div className="lp-compare mt-10">
                <div className="lp-compare__col lp-compare__col--generic">
                  <p className="lp-compare__head">
                    <span className="lp-mono">Today</span>
                  </p>
                  {COMPARISON_ROWS.map((row) => (
                    <div key={row.area} className="lp-compare__row">
                      <svg viewBox="0 0 16 16" fill="none" aria-hidden className="lp-compare__mark">
                        <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                      <div>
                        <span className="lp-log-cmp-area">{row.area}</span>
                        <span className="block">{row.today}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lp-compare__col lp-compare__col--cartra">
                  <p className="lp-compare__head">
                    <span className="lp-mono">With Cartra OS</span>
                  </p>
                  {COMPARISON_ROWS.map((row) => (
                    <div key={row.area} className="lp-compare__row">
                      <svg viewBox="0 0 16 16" fill="none" aria-hidden className="lp-compare__mark">
                        <path
                          d="M3.5 8.5l3 3 6-7"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div>
                        <span className="lp-log-cmp-area">{row.area}</span>
                        <span className="block">{row.withCartra}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── Owner Control & Hands-On Partnership ───────── */}
        <section className="lp-section" style={{ paddingTop: 0 }} aria-labelledby="control-title">
          <div className="lp-wrap">
            <Reveal>
              <p className="lp-tag">Owner control &amp; partnership</p>
              <h2 id="control-title" className="lp-statement mt-3 max-w-[24ch]">
                You stay in complete control — with our team beside you end to end
              </h2>
            </Reveal>

            <div className="lp-os-controls mt-10">
              {TRUST_CONTROLS.map((c, i) => (
                <Reveal key={c.title} delay={(i % 3) * 70} className="lp-os-control">
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── How We Get You Live ───────── */}
        <section className="lp-section" style={{ paddingTop: 0 }} aria-labelledby="steps-title">
          <div className="lp-wrap">
            <Reveal>
              <p className="lp-tag">How we work together</p>
              <h2 id="steps-title" className="lp-statement mt-3 max-w-[22ch]">
                Set up and tuned by our team, not dropped in your lap
              </h2>
            </Reveal>

            <ol className="lp-product-steps mt-10 lg:mt-12">
              {PARTNERSHIP_STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 90} className="grid">
                  <li className="lp-product-step">
                    <span className="lp-mono" style={{ color: 'var(--lp-orange-ink)' }}>
                      {s.step}
                    </span>
                    <h3 className="lp-h4 mt-5">{s.title}</h3>
                    <p className="lp-small mt-3">{s.body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Pricing (Cartra OS + Hands-On Partnership) ───────── */}
        <section id="pricing" className="lp-section lp-anchor" style={{ paddingTop: 0 }} aria-labelledby="pricing-title">
          <div className="lp-wrap">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end">
              <Reveal>
                <p className="lp-tag">Pricing</p>
                <h2 id="pricing-title" className="lp-statement mt-3 max-w-[22ch]">
                  One Cartra OS partnership, scoped to your volume and workflows
                </h2>
              </Reveal>
              <Reveal delay={80}>
                <p className="lp-lede max-w-[34rem] lg:ml-auto">
                  No nickel-and-diming per script. We size your Cartra OS workspace and hands-on delivery scope to your team,
                  lanes, and monthly shipment volume, and give you a clear quote before setup starts.
                </p>
              </Reveal>
            </div>

            <div className="lp-log-pricing mt-10 lg:mt-12">
              {PRICING_TIERS.map((tier, i) => (
                <Reveal key={tier.name} delay={i * 80} className="grid">
                  <article className="lp-log-tier" data-featured={tier.featured ? 'true' : undefined}>
                    <div className="lp-log-tier__top">
                      <span className="lp-log-tier__tag">{tier.tag}</span>
                      <h3 className="lp-display lp-h3 mt-3">{tier.name}</h3>
                      <p className="lp-small mt-3">{tier.summary}</p>
                      <p className="lp-log-tier__quote mt-5">Custom quote · scoped on a 30-min call</p>
                    </div>

                    <ul className="lp-usecase__does mt-6">
                      {tier.includes.map((item) => (
                        <li key={item}>
                          <CheckIcon />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-8">
                      <CallButton
                        variant={tier.featured ? 'signal' : 'line'}
                        location={`logistics_pricing_${tier.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`}
                        className="w-full"
                      >
                        {tier.ctaLabel}
                      </CallButton>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="lp-log-addon mt-4">
                <div>
                  <p className="lp-mono" style={{ color: 'var(--lp-muted)' }}>
                    Optional add-on for any plan
                  </p>
                  <h3 className="lp-h4 mt-1">Cartra Tracking for your shippers &amp; consignees</h3>
                  <p className="lp-small mt-1.5 max-w-[44rem]">
                    Let your customers ask their own ChatGPT or Claude for real-time status on their shipments only — never
                    exposing your margins, vendors, or internal notes.
                  </p>
                </div>
                <CallButton variant="line" size="sm" location="logistics_pricing_tracking_addon">
                  Ask about Cartra Tracking
                </CallButton>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── Cross-link for non-e-Freight forwarders ───────── */}
        <section className="lp-section" style={{ paddingTop: 0, paddingBottom: 0 }} aria-label="Other freight TMS systems">
          <div className="lp-wrap">
            <Reveal>
              <div className="lp-log-other-tms">
                <p className="lp-small">
                  Running CargoWise, Magaya, Descartes, or McLeod alongside or instead of e-Freight?
                </p>
                <Link href="/industries/logistics" className="lp-link">
                  See all logistics &amp; freight capabilities
                  <Arrow />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <FaqSection faqs={LOGISTICS_FAQS} title="Questions forwarders ask us." />

        <ClosingSection
          title="Ready to see Eva running on your e-Freight workflow?"
          body="Book a 30-minute walkthrough. We’ll look at your Outlook folders and e-Freight screens together and show you what Cartra OS can take off your team’s plate first."
          location="logistics_closing"
          cta={{ label: 'Book a demo', meta: 'Schedule walkthrough' }}
        />
      </main>
    </>
  );
}
