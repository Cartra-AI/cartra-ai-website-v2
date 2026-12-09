/*
 * Shared content architecture for:
 * - /logistics (TMS-agnostic freight forwarding: CargoWise, Descartes, Magaya, GoFreight, e-Freight, custom portals)
 * - /efreight  (e-Freight-specific: official partnership with E-Freight Technology Inc.)
 *
 * Guardrails:
 * - Plain freight operations language (no developer jargon).
 * - 100% synthetic company/shipment examples only (zero real customer PII).
 * - Outcome-based product + service hybrid pricing (zero SaaS tiers, zero invented dollar amounts).
 */

export type DemoChapter = {
  id: string;
  timeSeconds: number;
  timeLabel: string;
  labelEn: string;
  labelZh: string;
};

export type WorksWithItem =
  | { kind: 'icon'; name: string; src: string }
  | { kind: 'wordmark'; name: string; src: string; tall?: boolean }
  | { kind: 'chatgpt'; name: string }
  | { kind: 'claude'; name: string };

export type LogisticsWorkflow = {
  number: string;
  area: string;
  title: string;
  body: string;
  bullets: [string, string, string];
};

export type LogisticsComparisonRow = {
  area: string;
  today: string;
  withCartra: string;
};

export type LogisticsControl = {
  title: string;
  body: string;
};

export type PricingFactor = {
  number: string;
  title: string;
  body: string;
};

export type LogisticsFaq = {
  q: string;
  a: string;
};

export type FreightPageConfig = {
  path: '/logistics' | '/efreight';
  analyticsPrefix: 'logistics' | 'efreight';
  breadcrumbLabel: string;
  seo: {
    title: string;
    description: string;
    serviceName: string;
  };
  hero: {
    eyebrow: string;
    headline: [string, string];
    lede: string;
    worksWith: WorksWithItem[];
    subNote: string;
    crossLink?: { text: string; label: string; href: string };
  };
  demo: {
    title: string;
    badgeEn: string;
    badgeZh: string;
    captionEn: string;
    captionZh: string;
    videoName: string;
    videoDescription: string;
  };
  platformBanner: {
    tag: string;
    title: string;
    body: string;
    chipsHeading: string;
    chips: string[];
    chipsMore: string;
    chipsNote: string;
  };
  workflowsSection: {
    title: string;
    lede: string;
    items: LogisticsWorkflow[];
  };
  companions: {
    title: string;
    lede: string;
    connector: {
      tag: string;
      title: string;
      body: string;
      bullets: [string, string, string];
      exampleBar: string;
      exampleQ: string;
      exampleA: string;
      connectGuideUrl?: string;
    };
    tracking: {
      tag: string;
      badge: string;
      title: string;
      body: string;
      bullets: [string, string, string];
      exampleBar: string;
      exampleQ: string;
      exampleContainer: string;
      exampleDetails: string;
      exampleBlockedContainer: string;
      exampleBlockedText: string;
    };
  };
  comparison: {
    title: string;
    rows: LogisticsComparisonRow[];
  };
  controls: LogisticsControl[];
  partnershipSteps: Array<{ step: string; title: string; body: string }>;
  pricing: {
    title: string;
    lede: string;
    factorsHeading: string;
    factors: PricingFactor[];
    includedHeading: string;
    includedSubtitle: string;
    includes: string[];
    ctaLabel: string;
    ctaNote: string;
    trackingAddonBody: string;
  };
  crossBanner: {
    prompt: string;
    linkLabel: string;
    href: string;
  };
  faqs: LogisticsFaq[];
  closing: {
    title: string;
    body: string;
  };
};

export const CONNECT_GUIDE_URL = 'https://logistics.cartra.ai/connect';

export const DEMO_CHAPTERS: DemoChapter[] = [
  { id: 'overview', timeSeconds: 0, timeLabel: '0:00', labelEn: 'Dedicated workstation', labelZh: '独立工位与账号' },
  { id: 'sorting', timeSeconds: 22.5, timeLabel: '0:22', labelEn: 'Outlook sorting', labelZh: '邮件自动分拣' },
  { id: 'prealert', timeSeconds: 45.6, timeLabel: '0:46', labelEn: 'Pre-alert entry', labelZh: 'Pre-Alert 录单' },
  { id: 'isf', timeSeconds: 67.9, timeLabel: '1:08', labelEn: 'ISF 10+2 filing', labelZh: 'ISF 10+2 申报' },
  { id: 'updates', timeSeconds: 86.3, timeLabel: '1:26', labelEn: 'Updates & demurrage', labelZh: '动态更新与滞箱预警' },
  { id: 'email-eva', timeSeconds: 108.6, timeLabel: '1:49', labelEn: 'Email Eva & Notebook', labelZh: '邮件派单与规则库' },
  { id: 'control', timeSeconds: 126.5, timeLabel: '2:07', labelEn: 'Control & partnership', labelZh: '审批可控与长期陪跑' },
];

const SHARED_CONTROLS: LogisticsControl[] = [
  {
    title: 'Never emails customers without approval',
    body: 'External customer mail stays locked unless you approve it. Eva drafts or asks for sign-off inside Cartra OS before anything goes outside your company.',
  },
  {
    title: 'Full audit trail on every file touched',
    body: 'Because Eva works under her own TMS user login and inside Cartra OS, every file created, field updated, document uploaded, and email sorted is logged.',
  },
  {
    title: 'Daily operations summary & approval inbox',
    body: 'Managers get a clean daily summary of shipments entered, filings accepted, and exceptions caught — plus one place in Cartra OS to approve new capabilities.',
  },
  {
    title: 'Sensitive items flagged, never guessed',
    body: 'Missing data, billing disputes, port omissions, or anything outside your standing rules is paused and routed to your team with full context.',
  },
  {
    title: 'Isolated workspace & full data ownership',
    body: 'Each forwarder runs in its own isolated Cartra OS environment. Your shipment data, rules, and Notebook belong to you and are never used to train AI models.',
  },
  {
    title: 'Hands-on partner, not DIY software',
    body: 'You are never left to configure prompts or scripts alone. Cartra’s team customizes every workflow to your desk, supports your staff regularly, and delivers end to end.',
  },
];

/* ─────────────────────────────────────────────────────────────────────────── *
 * /efreight — Dedicated Cartra OS × e-Freight Page
 * ─────────────────────────────────────────────────────────────────────────── */

export const EFREIGHT_PAGE_DATA: FreightPageConfig = {
  path: '/efreight',
  analyticsPrefix: 'efreight',
  breadcrumbLabel: 'Cartra OS × e-Freight',
  seo: {
    title: 'Cartra OS for e-Freight | Cartra',
    description:
      'The official AI operations platform for freight forwarders on e-Freight. Eva runs on her own computer with her own e-Freight login — handling Outlook sorting, pre-alerts, ISF 10+2, ETA/LFD updates, ChatGPT & Claude lookups, and customer tracking.',
    serviceName: 'Cartra OS for e-Freight',
  },
  hero: {
    eyebrow: 'Built for forwarders on e-Freight',
    headline: ['Your AI operations coordinator,', 'running inside e-Freight.'],
    lede: 'With Cartra OS, your AI coordinator Eva gets her own dedicated computer and her own e-Freight login — sorting Outlook, entering pre-alerts and eDocs, filing ISF 10+2, updating ETAs and LFDs, and flagging demurrage risks — backed by Cartra’s team as your ongoing hands-on partner.',
    worksWith: [
      { kind: 'icon', name: 'e-Freight', src: '/integrations/efreight.png' },
      { kind: 'icon', name: 'Outlook', src: '/integrations/microsoftoutlook.svg' },
      { kind: 'icon', name: 'Gmail', src: '/integrations/gmail.svg' },
      { kind: 'chatgpt', name: 'ChatGPT' },
      { kind: 'claude', name: 'Claude' },
    ],
    subNote:
      'The official AI platform for e-Freight, built by Cartra AI in partnership with E-Freight Technology Inc. · English & 中文 supported.',
  },
  demo: {
    title: 'Cartra OS × e-Freight',
    badgeEn: '2:40 walkthrough · English narration',
    badgeZh: '2:40 完整演示 · 中文普通话配音',
    captionEn: 'Watch Eva work end to end inside Outlook, e-Freight, and Cartra OS (100% synthetic freight data).',
    captionZh: '观看 Eva 在 Outlook、e-Freight 与 Cartra OS 中的全流程演示（全部为演示数据，不含真实客户信息）。',
    videoName: 'Cartra OS × e-Freight Demo Walkthrough',
    videoDescription:
      'See Eva, an AI operations coordinator on Cartra OS, sort Outlook folders, enter Pre-Alerts and eDocs in e-Freight, file ISF 10+2 to CBP, catch demurrage risks, and learn new rules by email.',
  },
  platformBanner: {
    tag: 'One central operating platform',
    title: 'Not disconnected scripts. One coordinator working across your whole e-Freight desk.',
    body: 'Instead of brittle one-off automations that break whenever a carrier changes a PDF, Eva works inside Cartra OS on her own computer with her own e-Freight login — covering every module your team uses today.',
    chipsHeading: 'Works across e-Freight modules',
    chips: ['OI', 'OE', 'AI', 'AE', 'Domestic', 'A/R', 'A/P'],
    chipsMore: 'eDocs · ISF · Logs',
    chipsNote:
      'Pre-alerts, ISF, and arrival updates are concrete examples — not hard limits. Tell our team which workflow slows your desk down and we configure Eva around it.',
  },
  workflowsSection: {
    title: 'Built around how e-Freight desks actually run',
    lede: 'Every workflow shown in the demo runs directly inside Outlook and e-Freight, configured to your company’s folders, filing habits, and approval rules.',
    items: [
      {
        number: '01',
        area: 'Cartra OS workstation',
        title: 'Her own computer and her own e-Freight login',
        body: 'Eva is not a rigid one-off script. She runs inside Cartra OS on a dedicated computer with her own e-Freight user account, working across OI, OE, AI, AE, Domestic, A/R, and A/P just like a real coordinator. Pre-alerts, ISF, and updates are examples, not hard limits.',
        bullets: [
          'Works directly inside your live e-Freight screens',
          'Separate login so every action shows under Eva’s user ID',
          'Configurable to any lane, branch, or e-Freight workflow',
        ],
      },
      {
        number: '02',
        area: 'Outlook & Gmail',
        title: '100% configurable email sorting',
        body: 'Every incoming message is read and routed into your Outlook folders according to your company’s own SOPs — whether that is pre-alerts, arrival notices, ISF sheets, carrier updates, or billing. Sensitive or unusual items, like a billing dispute, are flagged for your team instead of guessed.',
        bullets: [
          'Folders, categories, and escalation rules tailored to your desk',
          'Urgent holds and demurrage risks surfaced right away',
          'Ambiguous or sensitive threads held for CS review',
        ],
      },
      {
        number: '03',
        area: 'Ocean & air imports',
        title: 'End-to-end Pre-Alert entry in under a minute',
        body: 'When an overseas agent emails a pre-alert, Eva reads the email and every PDF attachment, checks e-Freight for duplicates, verifies shipper and consignee records, creates both the Master and House files, and uploads the HBL, Commercial Invoice, and Packing List directly to eDocs.',
        bullets: [
          'Duplicate check and party matching before creating files',
          'Master and House entered with zero manual retyping',
          'HBL, Commercial Invoice, and Packing List filed to eDocs',
        ],
      },
      {
        number: '04',
        area: 'Customs compliance',
        title: 'ISF 10+2 filing before the 24-hour cut-off',
        body: 'Eva extracts all 10+2 fields directly from the ISF sheet, fills out the ISF filing screen inside e-Freight, verifies the importer bond on file, transmits to CBP ahead of the 24-hour cut-off, and tracks acceptance automatically — alerting your team immediately if anything is missing.',
        bullets: [
          'Extracts 10+2 fields straight from emailed ISF sheets',
          'Verifies importer bond and transmits to CBP on time',
          'Tracks ISF ACCEPTED status and flags missing details',
        ],
      },
      {
        number: '05',
        area: 'Live shipment tracking',
        title: 'Shipment updates and demurrage exception catching',
        body: 'Shipments keep moving after entry. Eva syncs revised ETAs, Last Free Days, carrier notes, and arrival notices straight into the e-Freight file and eDocs. If a vessel omits a port or a container arrives with no Last Free Day on file, she alerts your team before demurrage starts.',
        bullets: [
          'Keeps ETAs, LFDs, and carrier notes current automatically',
          'Attaches arrival notices directly to the shipment’s eDocs',
          'Flags port omissions and arrived containers missing an LFD',
        ],
      },
      {
        number: '06',
        area: 'Zero new software to learn',
        title: 'Email Eva like any other coworker',
        body: 'Your customer service team does not have to learn another tool. They simply email Eva to hand off a one-off shipment or teach her a new standing rule — such as always filing commercial invoices at the house level. She completes the job, saves the rule in her Notebook, and replies right inside the thread.',
        bullets: [
          'Assign one-off tasks directly from Outlook or Gmail',
          'Teach standing rules in plain English or Chinese',
          'Rules saved in Eva’s Notebook and applied next time',
        ],
      },
    ],
  },
  companions: {
    title: 'Instant e-Freight answers for your team — and self-serve tracking for your customers',
    lede: 'Alongside Eva working inside Cartra OS, the same e-Freight connection powers live read-only lookups in ChatGPT and Claude for your staff, plus scoped self-serve tracking for your shippers and consignees.',
    connector: {
      tag: 'For your internal team · Included',
      title: 'e-Freight right inside ChatGPT and Claude',
      body: 'Give sales, ops, and accounting quick, read-only answers from e-Freight in the ChatGPT or Claude window they already keep open — set up in minutes with each person’s own Cartra sign-in.',
      bullets: [
        'Each staff member signs in with their own Cartra account and access level',
        'Read-only lookup across shipments, arrivals, invoices, and vendor bills',
        'Works in English and Chinese; pairs seamlessly with Eva on Cartra OS',
      ],
      exampleBar: 'ChatGPT / Claude · Cartra Logistics connector',
      exampleQ:
        '“Which air exports leave LAX tomorrow, and which October invoices are still open for Redwood Outfitters?”',
      exampleA:
        '4 air export files depart LAX tomorrow (63 pcs · 2,315 kg). Redwood Outfitters has 2 open October invoices — ready to draft a warehouse cut-off reminder or customer statement.',
      connectGuideUrl: CONNECT_GUIDE_URL,
    },
    tracking: {
      tag: 'For your customers · Cartra Tracking',
      badge: 'Customer add-on',
      title: 'Let shippers and consignees track their own freight',
      body: 'Your customers connect Cartra Tracking to their own ChatGPT or Claude and check shipment status, vessel or flight, arrival, customs release, Last Free Day, and delivery anytime — cutting “where is my container?” emails to your desk.',
      bullets: [
        'Scoped strictly to shipments where they are the shipper or consignee',
        'Never exposes your buy costs, vendor bills, internal notes, or other accounts',
        'Optionally share their own customer invoices on a per-account basis',
      ],
      exampleBar: 'Shipper’s ChatGPT · Cartra Tracking',
      exampleQ: '“Where is container CRTU 104233-7? And what about TGBU 551200-4?”',
      exampleContainer: 'CRTU 104233-7',
      exampleDetails: 'is on PACIFIC HARMONY 024E, arriving Los Angeles 11/06 with Last Free Day 11/10.',
      exampleBlockedContainer: 'TGBU 551200-4',
      exampleBlockedText: 'is not found for your account.',
    },
  },
  comparison: {
    title: 'Same team, same e-Freight — without the manual retyping',
    rows: [
      {
        area: 'Morning inbox',
        today: 'Hundreds of pre-alerts, arrival notices, and disputes piled into shared inboxes.',
        withCartra: 'Every email sorted into your Outlook folders by your rules, with sensitive disputes flagged for CS.',
      },
      {
        area: 'Pre-alert entry',
        today: 'Coordinators spend hours retyping MBLs, HBLs, containers, and parties from PDFs into e-Freight.',
        withCartra: 'Eva checks duplicates, creates Master and House files, and uploads HBL, CI, and PL to eDocs in under a minute.',
      },
      {
        area: 'ISF 10+2 filing',
        today: 'Manual 10+2 keying and bond checks under tight 24-hour cut-off pressure.',
        withCartra: 'Eva extracts 10+2 fields, verifies the bond, files to CBP, tracks ISF ACCEPTED, and alerts on gaps.',
      },
      {
        area: 'Post-entry changes',
        today: 'ETA slips, revised LFDs, and port omissions get buried until storage or demurrage hits.',
        withCartra: 'Eva updates ETAs, LFDs, and arrival notices automatically and flags demurrage risks immediately.',
      },
      {
        area: 'Team habits & SOPs',
        today: 'Customer-specific filing rules live in senior coordinators’ heads.',
        withCartra: 'Email Eva a standing rule once; she saves it to her Notebook and follows it on every future shipment.',
      },
      {
        area: 'Customer “where is it?” emails',
        today: 'CS stops mid-task to look up containers in e-Freight and write status replies all day.',
        withCartra: 'Staff get instant answers in ChatGPT/Claude, and shippers check their own shipments with Cartra Tracking.',
      },
    ],
  },
  controls: SHARED_CONTROLS,
  partnershipSteps: [
    {
      step: 'Step 1',
      title: 'Walk us through your desk',
      body: 'A 30-minute call on your e-Freight lanes, Outlook folders, and the daily entry and follow-up work slowing your coordinators down.',
    },
    {
      step: 'Step 2',
      title: 'We set up Cartra OS & Eva with you',
      body: 'Our team provisions Eva’s dedicated computer, connects her e-Freight login and your inboxes, configures your sorting and filing rules, and tests on real files with your team.',
    },
    {
      step: 'Step 3',
      title: 'Ongoing partner as your freight grows',
      body: 'Your coordinators email Eva like a coworker while you review daily summaries in Cartra OS. Our team stays on with you to tune rules and add new workflows.',
    },
  ],
  pricing: {
    title: 'Operational capacity delivered — not self-service software seats',
    lede: 'Cartra is a product + service hybrid: you get Eva on Cartra OS backed by our engineering team delivering finished shipment work inside e-Freight. Pricing is scoped around operational outcomes and capacity — never per-seat DIY software or nickel-and-diming per script.',
    factorsHeading: 'What factors into your monthly quote',
    factors: [
      {
        number: '01',
        title: 'Monthly shipment & email volume',
        body: 'The number of ocean and air files, pre-alerts, arrival notices, ISF filings, and status updates Eva handles for your team each month.',
      },
      {
        number: '02',
        title: 'Workflow scope & complexity',
        body: 'Which desks and end-to-end tasks Eva owns — Outlook sorting, pre-alert entry, ISF 10+2 filing, ETA/LFD updates, eDocs, A/R & A/P checks, or custom exception rules.',
      },
      {
        number: '03',
        title: 'Systems & offices connected',
        body: 'Your e-Freight setup, Outlook or Gmail mailboxes, ChatGPT & Claude connector access, and how many branches or trade lanes are live.',
      },
      {
        number: '04',
        title: 'Ongoing customization & support',
        body: 'Hands-on onboarding, weekly tuning as carriers or customer SOPs change, and rolling out new workflows as your volume grows.',
      },
    ],
    includedHeading: 'Every Cartra OS engagement includes',
    includedSubtitle: 'Product + hands-on engineering partnership',
    includes: [
      'Dedicated Cartra OS workspace with Eva’s own computer and own e-Freight login',
      'Full setup and workflow configuration by Cartra engineers (zero DIY)',
      'Ongoing partnership: regular tuning, edge-case handling, and direct team support',
      'Owner approvals, external-mail lock, daily ops summary, and complete audit trail',
      'ChatGPT & Claude connector for internal e-Freight lookups',
      'Bilingual English & Mandarin Chinese operations support',
    ],
    ctaLabel: 'Book a 30-min scoping call',
    ctaNote:
      'Walk us through your desk — we’ll map what Eva can take off your plate and give you a clear monthly quote before setup begins.',
    trackingAddonBody:
      'Available on any engagement: let your shippers and consignees check their own shipment status in ChatGPT or Claude — never exposing your margins, vendors, or internal notes.',
  },
  crossBanner: {
    prompt: 'Also running CargoWise, Descartes, Magaya, GoFreight, or another TMS alongside e-Freight?',
    linkLabel: 'See Cartra OS for any freight TMS',
    href: '/logistics',
  },
  faqs: [
    {
      q: 'How is Cartra OS different from generic freight scripts or chatbots?',
      a: 'Instead of piecing together fragile single-purpose automations, Cartra OS gives your company an AI operations coordinator (Eva) with her own dedicated computer and her own e-Freight login — plus Cartra’s team as your ongoing partner. Pre-alerts, ISF 10+2, and arrival updates are concrete starting workflows, and we customize new ones as your operations evolve.',
    },
    {
      q: 'What is the difference between Eva in Cartra OS and the ChatGPT & Claude connector?',
      a: 'Eva is your full AI operations coordinator running on Cartra OS: she sorts Outlook folders, enters Master/House files and eDocs in e-Freight, files ISF 10+2, updates ETAs and LFDs, learns standing rules in her Notebook, and runs daily summaries. The ChatGPT & Claude connector gives your staff quick, read-only e-Freight answers right inside the ChatGPT or Claude windows they already use. Both work together on the same platform.',
    },
    {
      q: 'Do my coordinators have to learn new software?',
      a: 'No. e-Freight and Outlook stay where your team works every day. Staff can email Eva directly like any coworker to assign a one-off shipment or teach her a new standing rule, and she replies right inside the thread. Managers use Cartra OS for visibility, daily summaries, and approvals.',
    },
    {
      q: 'Will Eva ever email our customers or guess on a billing dispute?',
      a: 'Never without your permission. External customer emails stay locked until you approve them inside Cartra OS, and anything sensitive or ambiguous — such as a billing dispute or missing ISF field — is flagged for your team instead of guessed.',
    },
    {
      q: 'How does Cartra Tracking keep our costs and other customers private?',
      a: 'Shippers and consignees who connect Cartra Tracking to their own ChatGPT or Claude can only see shipments where they are listed as the shipper or consignee. Your buy rates, vendor bills, internal notes, and other customers’ shipments are never accessible.',
    },
    {
      q: 'Does it work in both English and Chinese?',
      a: 'Yes. Your U.S. and overseas teams can email Eva, teach rules, and review updates in English or Mandarin Chinese — and you can watch both language versions of our walkthrough video right at the top of this page.',
    },
    {
      q: 'How does pricing work?',
      a: 'Cartra is priced like managed operational capacity rather than per-seat software. After a 30-minute scoping call on your monthly shipment volume, workflows, and offices, we give you a clear monthly quote covering Cartra OS, Eva, setup, and ongoing engineering support.',
    },
  ],
  closing: {
    title: 'Ready to see Eva running on your e-Freight workflow?',
    body: 'Book a 30-minute scoping call. We’ll look at your Outlook folders and e-Freight screens together and show you what Cartra OS can take off your team’s plate first.',
  },
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * /logistics — TMS-Agnostic Freight Forwarding Page
 * ─────────────────────────────────────────────────────────────────────────── */

export const LOGISTICS_PAGE_DATA: FreightPageConfig = {
  path: '/logistics',
  analyticsPrefix: 'logistics',
  breadcrumbLabel: 'Logistics & Freight Forwarding',
  seo: {
    title: 'Cartra OS for Freight Forwarders & Logistics | Cartra',
    description:
      'Cartra OS gives freight forwarders an AI operations coordinator running on her own computer with her own login inside CargoWise, Descartes, Magaya, GoFreight, e-Freight, or custom TMS portals — backed by Cartra’s engineering team.',
    serviceName: 'Cartra OS for Freight Forwarders',
  },
  hero: {
    eyebrow: 'Built for freight forwarders on any TMS',
    headline: ['Your AI operations coordinator,', 'running inside your TMS.'],
    lede: 'With Cartra OS, your AI coordinator Eva gets her own dedicated computer and her own login to CargoWise, Descartes, Magaya, GoFreight, e-Freight, or your custom portal — sorting Outlook, entering pre-alerts and documents, filing ISF 10+2, updating ETAs and LFDs, and flagging demurrage risks — backed by Cartra’s team as your ongoing hands-on partner.',
    worksWith: [
      { kind: 'wordmark', name: 'CargoWise', src: '/integrations/cargowise.svg', tall: true },
      { kind: 'wordmark', name: 'Descartes', src: '/integrations/descartes.png' },
      { kind: 'wordmark', name: 'Magaya', src: '/integrations/magaya.png' },
      { kind: 'icon', name: 'e-Freight', src: '/integrations/efreight.png' },
      { kind: 'icon', name: 'Outlook', src: '/integrations/microsoftoutlook.svg' },
      { kind: 'icon', name: 'Gmail', src: '/integrations/gmail.svg' },
      { kind: 'chatgpt', name: 'ChatGPT' },
      { kind: 'claude', name: 'Claude' },
    ],
    subNote:
      'Works across CargoWise, Descartes, Magaya, GoFreight, e-Freight, and custom or legacy web portals — no migration required. · English & 中文 supported.',
    crossLink: {
      text: 'Using e-Freight?',
      label: 'See our dedicated e-Freight page',
      href: '/efreight',
    },
  },
  demo: {
    title: 'Cartra OS × Freight Operations',
    badgeEn: '2:40 walkthrough · Shown inside e-Freight',
    badgeZh: '2:40 完整演示 · 以 e-Freight 界面为例',
    captionEn:
      'Shown inside e-Freight — Eva works the same way inside CargoWise, Descartes, Magaya, GoFreight, or your TMS (100% synthetic freight data).',
    captionZh:
      '演示以 e-Freight 界面为例——Eva 同样适用于 CargoWise、Descartes、Magaya、GoFreight 或贵司自建系统（全部为演示数据，不含真实客户信息）。',
    videoName: 'Cartra OS Freight Operations Demo Walkthrough',
    videoDescription:
      'See Eva, an AI operations coordinator on Cartra OS, sort Outlook folders, enter Pre-Alerts and shipment documents, file ISF 10+2, catch demurrage risks, and learn new rules by email — shown inside e-Freight and built for any freight TMS.',
  },
  platformBanner: {
    tag: 'Why it works with any TMS',
    title: 'Her own computer, her own TMS login — zero waiting on custom IT integrations.',
    body: 'Most freight tools stall waiting for vendor APIs or fragile middleware. Because Eva runs on a dedicated computer inside Cartra OS, she operates directly inside your TMS browser or desktop screens — and uses APIs wherever available — so switching between CargoWise, Descartes, Magaya, GoFreight, e-Freight, or custom portals never slows you down.',
    chipsHeading: 'Works inside the TMS you already run',
    chips: ['CargoWise', 'Descartes', 'Magaya', 'GoFreight', 'e-Freight', 'Custom portals'],
    chipsMore: 'Browser + APIs where available',
    chipsNote:
      'Pre-alerts, ISF, and arrival updates are concrete examples — not hard limits. Show our team the screens your coordinators repeat every morning and we configure Eva around them.',
  },
  workflowsSection: {
    title: 'Built around how freight forwarders actually run',
    lede: 'Every workflow shown in the walkthrough runs directly inside Outlook and your TMS, tailored to your company’s folders, filing habits, and approval rules.',
    items: [
      {
        number: '01',
        area: 'Any TMS · Browser + API',
        title: 'Her own computer and her own TMS login',
        body: 'Eva is not a brittle one-off script. She runs inside Cartra OS on a dedicated computer with her own user login to CargoWise, Descartes, Magaya, GoFreight, e-Freight, or your custom portal — working across Ocean, Air, Domestic, Customs, A/R, and A/P just like a real coordinator.',
        bullets: [
          'Operates directly in your TMS screens, plus APIs where available',
          'Separate login so every action shows under Eva’s user ID',
          'No TMS migration or IT integration backlog required',
        ],
      },
      {
        number: '02',
        area: 'Outlook & Gmail',
        title: '100% configurable email sorting',
        body: 'Every incoming message is read and routed into your Outlook folders according to your company’s own SOPs — whether that is pre-alerts, arrival notices, ISF sheets, carrier updates, or billing. Sensitive or unusual items, like a billing dispute, are flagged for your team instead of guessed.',
        bullets: [
          'Folders, categories, and escalation rules tailored to your desk',
          'Urgent holds and demurrage risks surfaced right away',
          'Ambiguous or sensitive threads held for CS review',
        ],
      },
      {
        number: '03',
        area: 'Ocean & air imports',
        title: 'End-to-end Pre-Alert entry in under a minute',
        body: 'When an overseas agent emails a pre-alert, Eva reads the email and every PDF attachment, checks your TMS for duplicates, verifies shipper and consignee records, creates both the Master and House files, and uploads the HBL, Commercial Invoice, and Packing List directly into your document tab.',
        bullets: [
          'Duplicate check and party matching before creating files',
          'Master and House entered with zero manual retyping',
          'HBL, Commercial Invoice, and Packing List filed automatically',
        ],
      },
      {
        number: '04',
        area: 'Customs compliance',
        title: 'ISF 10+2 filing before the 24-hour cut-off',
        body: 'Eva extracts all 10+2 fields directly from the ISF sheet, completes the filing screen inside your TMS or customs portal, verifies the importer bond on file, transmits ahead of the 24-hour cut-off, and tracks acceptance automatically — alerting your team immediately if anything is missing.',
        bullets: [
          'Extracts 10+2 fields straight from emailed ISF sheets',
          'Verifies importer bond and transmits before cut-off',
          'Tracks acceptance status and flags missing details',
        ],
      },
      {
        number: '05',
        area: 'Live shipment tracking',
        title: 'Shipment updates and demurrage exception catching',
        body: 'Shipments keep moving after entry. Eva syncs revised ETAs, Last Free Days, carrier notes, and arrival notices straight into the shipment file. If a vessel omits a port or a container arrives with no Last Free Day on file, she alerts your team before demurrage starts.',
        bullets: [
          'Keeps ETAs, LFDs, and carrier notes current automatically',
          'Attaches arrival notices directly to the shipment record',
          'Flags port omissions and arrived containers missing an LFD',
        ],
      },
      {
        number: '06',
        area: 'Zero new software to learn',
        title: 'Email Eva like any other coworker',
        body: 'Your customer service team does not have to learn another tool. They simply email Eva to hand off a one-off shipment or teach her a new standing rule — such as always filing commercial invoices at the house level. She completes the job, saves the rule in her Notebook, and replies right inside the thread.',
        bullets: [
          'Assign one-off tasks directly from Outlook or Gmail',
          'Teach standing rules in plain English or Chinese',
          'Rules saved in Eva’s Notebook and applied next time',
        ],
      },
    ],
  },
  companions: {
    title: 'Instant shipment answers in ChatGPT & Claude — plus self-serve tracking for your customers',
    lede: 'Configured during onboarding alongside Eva on Cartra OS, your TMS connection powers read-only answers right inside ChatGPT and Claude for your staff, plus scoped self-serve tracking for your shippers and consignees.',
    connector: {
      tag: 'For your internal team · Configured during onboarding',
      title: 'Your TMS right inside ChatGPT and Claude',
      body: 'Give sales, ops, and accounting quick, read-only answers from your TMS in the ChatGPT or Claude window they already use — connected by our team during onboarding with each person’s own sign-in.',
      bullets: [
        'Configured for your TMS during Cartra OS onboarding',
        'Read-only lookup across shipments, arrivals, invoices, and vendor bills',
        'Works in English and Chinese; pairs seamlessly with Eva on Cartra OS',
      ],
      exampleBar: 'ChatGPT / Claude · Cartra TMS connector',
      exampleQ:
        '“Which air exports leave LAX tomorrow, and which October invoices are still open for Redwood Outfitters?”',
      exampleA:
        '4 air export files depart LAX tomorrow (63 pcs · 2,315 kg). Redwood Outfitters has 2 open October invoices — ready to draft a warehouse cut-off reminder or customer statement.',
    },
    tracking: {
      tag: 'For your customers · Cartra Tracking',
      badge: 'Customer add-on',
      title: 'Let shippers and consignees track their own freight',
      body: 'Configured on your TMS connection during onboarding, Cartra Tracking lets your customers ask their own ChatGPT or Claude for status, vessel or flight, arrival, customs release, Last Free Day, and delivery anytime — cutting “where is my container?” emails.',
      bullets: [
        'Scoped strictly to shipments where they are the shipper or consignee',
        'Never exposes your buy costs, vendor bills, internal notes, or other accounts',
        'Optionally share their own customer invoices on a per-account basis',
      ],
      exampleBar: 'Shipper’s ChatGPT · Cartra Tracking',
      exampleQ: '“Where is container CRTU 104233-7? And what about TGBU 551200-4?”',
      exampleContainer: 'CRTU 104233-7',
      exampleDetails: 'is on PACIFIC HARMONY 024E, arriving Los Angeles 11/06 with Last Free Day 11/10.',
      exampleBlockedContainer: 'TGBU 551200-4',
      exampleBlockedText: 'is not found for your account.',
    },
  },
  comparison: {
    title: 'Same team, same TMS — without the manual retyping',
    rows: [
      {
        area: 'Morning inbox',
        today: 'Hundreds of pre-alerts, arrival notices, and disputes piled into shared inboxes.',
        withCartra: 'Every email sorted into your Outlook folders by your rules, with sensitive disputes flagged for CS.',
      },
      {
        area: 'Pre-alert entry',
        today: 'Coordinators spend hours retyping MBLs, HBLs, containers, and parties from PDFs into your TMS.',
        withCartra: 'Eva checks duplicates, creates Master and House files, and uploads HBL, CI, and PL in under a minute.',
      },
      {
        area: 'ISF 10+2 filing',
        today: 'Manual 10+2 keying and bond checks under tight 24-hour cut-off pressure.',
        withCartra: 'Eva extracts 10+2 fields, verifies the bond, transmits before cut-off, tracks acceptance, and alerts on gaps.',
      },
      {
        area: 'Post-entry changes',
        today: 'ETA slips, revised LFDs, and port omissions get buried until storage or demurrage hits.',
        withCartra: 'Eva updates ETAs, LFDs, and arrival notices automatically and flags demurrage risks immediately.',
      },
      {
        area: 'Team habits & SOPs',
        today: 'Customer-specific filing rules live in senior coordinators’ heads.',
        withCartra: 'Email Eva a standing rule once; she saves it to her Notebook and follows it on every future shipment.',
      },
      {
        area: 'Customer “where is it?” emails',
        today: 'CS stops mid-task to look up containers in the TMS and write status replies all day.',
        withCartra: 'Staff get instant answers in ChatGPT/Claude, and shippers check their own shipments with Cartra Tracking.',
      },
    ],
  },
  controls: SHARED_CONTROLS,
  partnershipSteps: [
    {
      step: 'Step 1',
      title: 'Walk us through your desk',
      body: 'A 30-minute call on your TMS, Outlook folders, and the daily entry and follow-up work slowing your coordinators down.',
    },
    {
      step: 'Step 2',
      title: 'We set up Cartra OS & Eva with you',
      body: 'Our team provisions Eva’s dedicated computer, connects her TMS login and your inboxes, configures your sorting and filing rules, and tests on real files with your team.',
    },
    {
      step: 'Step 3',
      title: 'Ongoing partner as your freight grows',
      body: 'Your coordinators email Eva like a coworker while you review daily summaries in Cartra OS. Our team stays on with you to tune rules and add new workflows.',
    },
  ],
  pricing: {
    title: 'Operational capacity delivered — not self-service software seats',
    lede: 'Cartra is a product + service hybrid: you get Eva on Cartra OS backed by our engineering team delivering finished shipment work inside your TMS. Pricing is scoped around operational outcomes and capacity — never per-seat DIY software or nickel-and-diming per script.',
    factorsHeading: 'What factors into your monthly quote',
    factors: [
      {
        number: '01',
        title: 'Monthly shipment & email volume',
        body: 'The number of ocean and air files, pre-alerts, arrival notices, ISF filings, and status updates Eva handles for your team each month.',
      },
      {
        number: '02',
        title: 'Workflow scope & complexity',
        body: 'Which desks and end-to-end tasks Eva owns — inbox triage, pre-alert entry, ISF 10+2 filing, ETA/LFD updates, billing & documents, or custom exception rules.',
      },
      {
        number: '03',
        title: 'Systems & offices connected',
        body: 'Your TMS (CargoWise, Descartes, Magaya, GoFreight, e-Freight, or custom portals), mailboxes, and how many branches or trade lanes are live.',
      },
      {
        number: '04',
        title: 'Ongoing customization & support',
        body: 'Hands-on onboarding, regular tuning as carriers or customer SOPs change, and rolling out new automations as your desk grows.',
      },
    ],
    includedHeading: 'Every Cartra OS engagement includes',
    includedSubtitle: 'Product + hands-on engineering partnership',
    includes: [
      'Dedicated Cartra OS workspace with Eva’s own computer and own TMS login',
      'Full setup and workflow configuration by Cartra engineers (zero DIY)',
      'Ongoing partnership: weekly tuning, edge-case handling, and direct team support',
      'Owner approvals, external-mail lock, daily ops summary, and complete audit trail',
      'ChatGPT & Claude TMS lookups configured during onboarding',
      'Bilingual English & Mandarin Chinese operations support',
    ],
    ctaLabel: 'Book a 30-min scoping call',
    ctaNote:
      'Walk us through your desk — we’ll map what Eva can take off your plate and give you a clear monthly quote before setup begins.',
    trackingAddonBody:
      'Available on any engagement: let your shippers and consignees check their own shipment status in ChatGPT or Claude — never exposing your margins, vendors, or internal notes.',
  },
  crossBanner: {
    prompt: 'Running on e-Freight? See our dedicated e-Freight partnership page, module coverage, and setup guide.',
    linkLabel: 'Go to Cartra OS × e-Freight',
    href: '/efreight',
  },
  faqs: [
    {
      q: 'Does Cartra OS work with our TMS if we do not have an open API?',
      a: 'Yes. Eva runs on her own dedicated computer with her own TMS login and operates directly inside the browser or screens your team already uses — plus APIs wherever available. That is why Cartra OS works across CargoWise, Descartes, Magaya, GoFreight, e-Freight, and custom or legacy portals without waiting on IT integrations.',
    },
    {
      q: 'Why is the walkthrough video shown inside e-Freight?',
      a: 'e-Freight is one of our deepest native deployments, and it is a clear way to show every step end to end: Outlook sorting, Master/House pre-alert entry, eDocs upload, ISF 10+2 filing, ETA/LFD updates, demurrage alerts, and teaching Eva rules by email. Eva follows the exact same approach inside CargoWise, Descartes, Magaya, GoFreight, or your custom TMS.',
    },
    {
      q: 'Do my coordinators have to learn new software?',
      a: 'No. Your TMS and Outlook stay where your team works every day. Staff email Eva directly like any coworker to assign a one-off shipment or teach her a new standing rule, and she replies right inside the thread. Managers use Cartra OS for visibility, daily summaries, and approvals.',
    },
    {
      q: 'Will Eva ever email our customers or guess on a billing dispute?',
      a: 'Never without your permission. External customer emails stay locked until you approve them inside Cartra OS, and anything sensitive or ambiguous — such as a billing dispute or missing ISF field — is flagged for your team instead of guessed.',
    },
    {
      q: 'How does Cartra Tracking keep our costs and other customers private?',
      a: 'Shippers and consignees who connect Cartra Tracking to their own ChatGPT or Claude can only see shipments where they are listed as the shipper or consignee. Your buy rates, vendor bills, internal notes, and other customers’ shipments are never accessible.',
    },
    {
      q: 'Does it work in both English and Chinese?',
      a: 'Yes. Your U.S. and overseas offices can email Eva, teach standing rules, and review updates in English or Mandarin Chinese — and you can watch both language versions of our walkthrough right at the top of this page.',
    },
    {
      q: 'How does pricing work?',
      a: 'Cartra is a product + service hybrid priced like managed operational capacity rather than per-seat software. After a 30-minute scoping call on your monthly shipment volume, workflows, TMS, and offices, we give you a clear monthly quote covering Cartra OS, Eva, setup, and ongoing engineering support.',
    },
  ],
  closing: {
    title: 'Ready to see Eva running on your TMS workflow?',
    body: 'Book a 30-minute scoping call. We’ll look at your Outlook folders and TMS screens together and show you what Cartra OS can take off your team’s plate first.',
  },
};
