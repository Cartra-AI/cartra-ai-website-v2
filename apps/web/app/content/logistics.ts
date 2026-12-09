/*
 * Content for /logistics: Cartra OS for freight forwarders on e-Freight.
 *
 * Guardrails:
 * - Plain freight operations language (no developer jargon).
 * - 100% synthetic company/shipment examples only (zero real customer PII).
 * - No unapproved dollar amounts in pricing; structure is custom-quoted.
 */

export type DemoChapter = {
  id: string;
  timeSeconds: number;
  timeLabel: string;
  labelEn: string;
  labelZh: string;
};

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

export type LogisticsPricingTier = {
  name: string;
  tag: string;
  featured?: boolean;
  summary: string;
  includes: string[];
  ctaLabel: string;
};

export type LogisticsFaq = {
  q: string;
  a: string;
};

export const LOGISTICS_PATH = '/logistics';

export const LOGISTICS_SEO = {
  title: 'Cartra OS for Logistics & e-Freight | Cartra',
  description:
    'Cartra OS gives freight forwarders on e-Freight an AI operations coordinator with her own computer and e-Freight login — handling Outlook sorting, pre-alerts, ISF 10+2, shipment updates, ChatGPT & Claude lookups, and customer tracking.',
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

export const EFREIGHT_MODULES = ['OI', 'OE', 'AI', 'AE', 'Domestic', 'A/R', 'A/P'] as const;

export const LOGISTICS_WORKFLOWS: LogisticsWorkflow[] = [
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
];

export const COMPARISON_ROWS: LogisticsComparisonRow[] = [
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
];

export const TRUST_CONTROLS: LogisticsControl[] = [
  {
    title: 'Never emails customers without approval',
    body: 'External customer mail stays locked unless you approve it. Eva drafts or asks for sign-off inside Cartra OS before anything goes outside your company.',
  },
  {
    title: 'Full audit trail on every file touched',
    body: 'Because Eva works under her own e-Freight login and inside Cartra OS, every file created, field updated, document uploaded, and email sorted is logged.',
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

export const PARTNERSHIP_STEPS = [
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
];

export const PRICING_TIERS: LogisticsPricingTier[] = [
  {
    name: 'Core Operations Desk',
    tag: 'Start on your primary lane',
    summary:
      'For forwarders putting Eva to work inside e-Freight on their highest-volume daily desk, backed by Cartra’s setup and support team.',
    includes: [
      'Cartra OS workspace with Eva’s dedicated computer and own e-Freight login',
      '100% configurable Outlook or Gmail email sorting & exception flagging',
      'Core automated workflows configured for your desk (e.g., Pre-Alert entry & live ETA/LFD updates)',
      'ChatGPT & Claude connector included for quick read-only e-Freight lookups',
      'Bilingual English & Mandarin Chinese operations support',
      'Hands-on onboarding, daily ops summary, and ongoing support from Cartra’s team',
    ],
    ctaLabel: 'Request a quote',
  },
  {
    name: 'Full-Service Operations',
    tag: 'Most common',
    featured: true,
    summary:
      'End-to-end automated shipment operations across import, export, and back-office desks with ongoing customization.',
    includes: [
      'Everything in Core Operations Desk',
      'Expanded e-Freight workflows across OI, OE, AI, AE, Domestic, A/R, and A/P',
      'ISF 10+2 extraction, bond check, CBP transmission, and acceptance tracking',
      'Proactive demurrage risk alerts (port omissions, arrived containers missing LFD)',
      'Ad-hoc email tasks and standing rules saved to Eva’s Notebook',
      'Ongoing Cartra engineering partner continuously adding and tuning workflows',
    ],
    ctaLabel: 'Book a demo',
  },
  {
    name: 'Enterprise & Multi-Office',
    tag: 'Multi-branch forwarders',
    summary:
      'Tailored for multi-office forwarders coordinating U.S. and overseas teams with custom approval rules and customer-facing tracking.',
    includes: [
      'Everything in Full-Service Operations',
      'Multi-office and multi-lane configurations across U.S. and overseas branches',
      'Custom approval hierarchies, audit reporting, and role permissions in Cartra OS',
      'Cartra Tracking add-on for self-serve shipper & consignee shipment lookup',
      'Dedicated implementation lead and priority SLA support',
    ],
    ctaLabel: 'Talk to our team',
  },
];

export const LOGISTICS_FAQS: LogisticsFaq[] = [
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
    q: 'How is pricing structured?',
    a: 'Every forwarder has different shipment volumes, lanes, and workflows, so we tailor pricing after a 30-minute discovery call rather than forcing a rigid per-script price list. We agree on scope, deliverables, and a clear price before any setup begins.',
  },
];
