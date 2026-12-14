// MECHANICAL PARALLEL DAG & 36-ASSET SPIDERWEB MARKETING GENERATOR
// Produces public/ad-creatives/spiderweb-pack.json for Global K-Saju 100M KRW/Month (/spiderweb).
// Strict GEMINI.md Sec 5 compliance: zero emojis, zero em-dashes, zero text arrows, zero angle quotes.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const APP_ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(APP_ROOT, 'public', 'ad-creatives', 'spiderweb-pack.json');

const BASE_PROD_URL = 'https://polaris-seoul-pillars.theshin22world.workers.dev';
const TARGET_DOMAIN_URL = 'https://lunapillars.com';

const FUNNEL_PATHS = {
  marriage: '/marriage',
  sera: '/sera',
  reunion: '/reunion',
  mzb: '/mzb'
};

function buildSpiderUrl({ funnel, lang, source, campaign, content, refNode }) {
  const base = FUNNEL_PATHS[funnel] || '/';
  const params = new URLSearchParams({
    lang,
    utm_source: source,
    utm_medium: 'spiderweb',
    utm_campaign: campaign,
    utm_content: content,
    ref_node: refNode
  });
  return `${base}?${params.toString()}`;
}

const revenueBlueprint = {
  monthlyTargetKrw: 100000000,
  monthlyTargetUsd: 72000,
  dailyTargetUsd: 2400,
  blendedAovUsd: 19.8,
  dailyPaidOrdersTotal: 122,
  pricingTiers: {
    singleEntryUsd: '14.90 ~ 17.90 (with Welcome Code)',
    dualFullBundleUsd: '26.90 (4-Funnel Complete Destiny Bundle)',
    spiderwebCrossUpsellRate: '28% second-thread conversion via zero-retype birth handoff'
  },
  marketSplit: [
    {
      market: 'US / Tier-1 English (US, CA, UK, AU)',
      locale: 'en',
      dailyOrders: 65,
      dailyGrossUsd: 1287,
      monthlyGrossUsd: 38610,
      localPriceDisplay: '$17.90 Single / $26.90 Bundle (Code: WELCOME3)',
      coreDriver: 'Pinterest evergreen search + Meta/TikTok Guillotine + Reddit value threads'
    },
    {
      market: 'Malaysia & Singapore (MY, SG)',
      locale: 'ms',
      dailyOrders: 32,
      dailyGrossUsd: 618,
      monthlyGrossUsd: 18540,
      localPriceDisplay: 'RM 79 Single / RM 119 Bundle (Code: WELCOME10)',
      coreDriver: 'Xiaohongshu (RED) + Lemon8 MY + Threads MY viral screenshots + FPX/GrabPay'
    },
    {
      market: 'Japan (JP)',
      locale: 'ja',
      dailyOrders: 25,
      dailyGrossUsd: 495,
      monthlyGrossUsd: 14850,
      localPriceDisplay: 'JPY 2,680 Single / JPY 3,980 Bundle (Code: WELCOME400)',
      coreDriver: 'X (Twitter JP) quote-RT threads + note.com/Ameba SEO + Lemon8 JP carousels'
    }
  ]
};

const parallelTracks = [
  {
    trackId: 'TRACK_01',
    name: 'Track 1 : Brand Domain & Cloudflare Edge SSL (lunapillars.com)',
    status: 'CEO_1CLICK_GATE',
    owner: 'Odari Infra + CEO 20,900 KRW Approval',
    summary: 'Cloudflare Workers production edge (polaris-seoul-pillars) is live with HTTPS. Custom brand domain lunapillars.com is queued in MuseGate Approvals (APR-20261215-001) for 1-click registration and instant DNS CNAME binding.',
    deliverables: [
      'Cloudflare Edge Worker HTTPS live across EN, MS, JA, KO',
      'Gabia lunapillars.com ticket staged in MuseGate Firewall (20,900 KRW)',
      'Zero-downtime Worker route alias ready on DNS propagation'
    ]
  },
  {
    trackId: 'TRACK_02',
    name: 'Track 2 : Global PG Live Keys (PayPal / Card MoR / Eximbay FPX+JCB)',
    status: 'CEO_1CLICK_GATE',
    owner: 'CEO Account Auth + Odari Instant Env Binding',
    summary: 'Legal compliance (/legal: 7-day unread refund, corporate disclosure, entertainment notice) and 0.5s instant unblur webhook ledger are complete. Ready to bind live keys the moment PayPal Live Client ID and Eximbay/MoR MID arrive.',
    deliverables: [
      'PG underwriting compliance page (/legal?lang=en) live',
      '0.5s client unblur + Vault persistence + GEM- order prefix active',
      'PayPal Business unlock & Eximbay FPX/JCB live key slot ready'
    ]
  },
  {
    trackId: 'TRACK_03',
    name: 'Track 3 : 4-Core Funnel Cross-Spiderweb & Auto-Birth Handoff',
    status: 'DONE',
    owner: 'Odari Product Engine',
    summary: 'All 4 flagship funnels (Sera Love /sera, MZ Monk /mzb, Reunion /reunion, Fated Marriage /marriage) are wired with public/js/spiderweb-mesh.js. Birth data saves once to luna_birth_profile_v1 and unlocks 1-tap readings across all sibling threads.',
    deliverables: [
      'luna_birth_profile_v1 real-time storage & query handoff across 4 funnels',
      '3-card Connected Destiny Threads rail localized in KO, EN, MS, JA',
      'luna_spider_attr_v1 first-touch, last-touch & hop trail attached to /api/events and /api/checkout'
    ]
  },
  {
    trackId: 'TRACK_04',
    name: 'Track 4 : Paid Social Guillotine Testing (Meta, TikTok, Pinterest, Shorts)',
    status: 'READY_TO_FIRE',
    owner: 'Odari Ad Studio (/ad-kit)',
    summary: '6 rendered 9:16 WebM motion videos and 24 localized 1080x1920 posters (Odari pure hooks + Yongyong #1 winner clones) are staged with strict Guillotine rules ($7 CTR < 1.3% OFF, $18 zero-sale OFF, $25 ROAS >= 160% SCALE).',
    deliverables: [
      'US/MY/JP 9:16 motion videos & posters live in /ad-kit',
      'Competitor gap confirmed: 0 English & 0 Malaysia Meta ads by Yongyong',
      'Guillotine CPA <= $5 kill/scale automation thresholds locked'
    ]
  },
  {
    trackId: 'TRACK_05',
    name: 'Track 5 : Native Local-Site Spiderweb Seeding (US / Malaysia / Japan Portals)',
    status: 'READY_TO_FIRE',
    owner: 'Odari Spiderweb Vault (/spiderweb)',
    summary: '14 high-intent regional platforms mapped across US, Malaysia/SG, and Japan with 36 native value-first posts, threads, carousels, and Q&A scripts pre-wired with unique ref_node and UTM deep links.',
    deliverables: [
      'US: Pinterest Boards, Reddit 7 subreddits, Quora, Substack/Medium, TikTok/Reels',
      'MY/SG: Xiaohongshu (RED), Lemon8 MY, Threads/X MY, LowYat/Cari/Dcard, IG Poll',
      'JP: X Quote-RT threads, note.com & Ameba SEO articles, Lemon8 JP, LINE VOOM'
    ]
  },
  {
    trackId: 'TRACK_06',
    name: 'Track 6 : Retargeting & Abandon-Cart Email / Vault Recovery Mesh',
    status: 'IN_PROGRESS',
    owner: 'Odari CRM & Lead Capture',
    summary: 'Free preview email/contact capture (/api/sera/report, /api/preview-lead) logs birth-chart archetype + UTM source so unpaid visitors receive D+1 Spouse Palace teaser and D+3 Welcome Code reminder links pre-filled with their birth chart.',
    deliverables: [
      'Lead capture JSONL with UTM & spiderAttribution tagging active',
      'Welcome coupons WELCOME3 (-$3), WELCOME10 (-RM 10), WELCOME400 (-JPY 400) live',
      'Pre-filled return deep links restore reading in 1 tap without re-entry'
    ]
  }
];

const localSiteMap = {
  en: {
    marketTitle: 'United States & Global English (US, CA, UK, AU)',
    dailyGoal: '65 Paid Orders / Day ($1,287/day)',
    nodes: [
      {
        platform: 'Pinterest (Organic Pin Boards + Pinterest Consideration Ads)',
        priority: 'TIER 1 EVERGREEN',
        audienceFit: '#1 highest-intent US search discovery for Future Husband Reading, Soulmate Astrology, Twin Flame, and Manifestation among 20-38 women.',
        bestFunnels: ['Fated Marriage (/marriage)', 'Sera Meet-Cute (/sera)'],
        tactic: 'Pin 9:16 blurred Spouse Palace portraits and 10-scene meet-cute date cards into keyword boards ("Korean Saju Future Spouse", "2027 Love Predictions"). Every Pin links directly to /marriage?lang=en or /sera?lang=en.'
      },
      {
        platform: 'Reddit (Reddit Promoted Posts + Value-First Chart Breakdowns)',
        priority: 'TIER 1 HIGH TRUST',
        audienceFit: 'Massive daily high-intent readers in r/astrologyreadings, r/AskAstrologers, r/tarot, r/twinflames, r/ExNoContact, r/BreakUps, and r/Soulmate.',
        bestFunnels: ['MZ Monk (/mzb)', 'Guardian Reunion (/reunion)', 'Fated Marriage (/marriage)'],
        tactic: 'Publish educational posts explaining why ChatGPT miscalculates BaZi/Saju on solar-term boundaries and why Branch-Clash weeks ruin no-contact texts, with clean attribution links for self-testing.'
      },
      {
        platform: 'TikTok & Instagram Reels (#ksaju #koreanastrology #futurespouse)',
        priority: 'TIER 1 VIRAL',
        audienceFit: 'Impulse short-form discovery driven by K-drama/K-culture curiosity and screen-recorded blurred portrait reveals.',
        bestFunnels: ['Sera Meet-Cute (/sera)', 'Fated Marriage (/marriage)', 'Guardian Reunion (/reunion)'],
        tactic: 'Run 15-second screen-recording hooks showing real-time dialogue typing and blurred marriage peak month, boosted via Spark Ads under the $7/$18/$25 Guillotine rule.'
      },
      {
        platform: 'Substack, Medium & Tumblr Spiritual Publications',
        priority: 'TIER 2 GOOGLE SERP',
        audienceFit: 'Captures high-converting Google organic searches for "Korean Saju reading English", "BaZi future spouse appearance", and "when will my ex text me astrology".',
        bestFunnels: ['Fated Marriage (/marriage)', 'MZ Monk (/mzb)'],
        tactic: 'Publish long-form case studies comparing Western Venus/7th-House placements with Korean Day-Branch Spouse Palace decoding.'
      },
      {
        platform: 'Quora High-Intent Q&A Threads',
        priority: 'TIER 2 EVERGREEN Q&A',
        audienceFit: 'Long-tail searchers comparing Korean fortune-telling (Saju), Chinese BaZi, and birth-time-unknown readings.',
        bestFunnels: ['MZ Monk (/mzb)', 'Sera Meet-Cute (/sera)'],
        tactic: 'Answer top-ranked Four Pillars and Soulmate timing questions with clear astronomical KASI explanations and direct free-preview links.'
      }
    ]
  },
  ms: {
    marketTitle: 'Malaysia & Singapore (MY, SG)',
    dailyGoal: '32 Paid Orders / Day ($618/day)',
    nodes: [
      {
        platform: 'Xiaohongshu (RED / MY & SG Region)',
        priority: 'TIER 1 #1 DISCOVERY',
        audienceFit: 'Absolute #1 search-and-save platform in Malaysia & Singapore for BaZi/Saju, marriage timing, reunion reading, and Korean lifestyle trends.',
        bestFunnels: ['Fated Marriage (/marriage)', 'MZ Monk (/mzb)', 'Guardian Reunion (/reunion)'],
        tactic: 'Post 4-slide visual notes showing Spouse Palace traits + RM 190k+ career radar + KASI solar-term accuracy vs ChatGPT, driving bio/comment traffic to ?lang=ms.'
      },
      {
        platform: 'Lemon8 (Malaysia & Singapore)',
        priority: 'TIER 1 VISUAL VIRAL',
        audienceFit: 'Rapidly growing among 20-34 women in KL, Penang, JB, and Singapore for relationship quizzes, jodoh checklists, and self-discovery carousels.',
        bestFunnels: ['Sera Meet-Cute (/sera)', 'Fated Marriage (/marriage)'],
        tactic: 'Publish clean dark-and-gold 5-card carousels ("Tarikh Tepat & Kawasan Pertemuan Jodoh 2027") with instant birth-date check prompts.'
      },
      {
        platform: 'Threads MY & X (Twitter Malaysia)',
        priority: 'TIER 1 SCREENSHOT VIRAL',
        audienceFit: 'High-velocity Malay/Manglish quote-threads where "meremang bulu roma / accurate gila" reading screenshots go viral overnight.',
        bestFunnels: ['Sera Meet-Cute (/sera)', 'Guardian Reunion (/reunion)', 'MZ Monk (/mzb)'],
        tactic: 'Seed authentic reaction threads highlighting specific street/month hits and 2024 burnout vs 2027 Big Luck curve accuracy.'
      },
      {
        platform: 'TikTok MY & Instagram Reels MY (Poll & Link Sticker)',
        priority: 'TIER 1 PAID + ORGANIC',
        audienceFit: 'Zero competition from Korean Saju incumbents in Bahasa Melayu; ultra-low CPM paired with GrabPay & FPX local checkout.',
        bestFunnels: ['Fated Marriage (/marriage)', 'Sera Meet-Cute (/sera)'],
        tactic: 'Run localized Malay 9:16 posters & Story polls ("Wajah Jodoh vs Tarikh Kahwin") with WELCOME10 (-RM 10) code.'
      },
      {
        platform: 'LowYat Forum (Cupid Corner), Cari Forum & Dcard MY/SG',
        priority: 'TIER 2 COMMUNITY SEED',
        audienceFit: 'Active relationship advice, breakup recovery, and metaphysics discussion boards across KL and Singapore.',
        bestFunnels: ['Guardian Reunion (/reunion)', 'Fated Marriage (/marriage)'],
        tactic: 'Share respectful chart-comparison insights in relationship threads for users asking about breakup timing or marriage readiness.'
      }
    ]
  },
  ja: {
    marketTitle: 'Japan (JP)',
    dailyGoal: '25 Paid Orders / Day ($495/day)',
    nodes: [
      {
        platform: 'X (Twitter Japan)',
        priority: 'TIER 1 #1 VIRAL ENGINE',
        audienceFit: 'Japan #1 viral engine for Korean Saju (韓国四柱推命), fortune-telling screenshots, and reunion reading quote-retweets.',
        bestFunnels: ['Fated Marriage (/marriage)', 'Sera Meet-Cute (/sera)', 'Guardian Reunion (/reunion)'],
        tactic: 'Post punchy 2-image screenshot threads ("曖昧な点数じゃなくて出会う日付と結婚相手の年収レンジまで出て鳥肌") with direct reply link.'
      },
      {
        platform: 'note.com & Ameba Blog (アメブロ)',
        priority: 'TIER 1 SEO & LONG-FORM',
        audienceFit: 'Dominant Japanese fortune-telling, reunion (復縁), and marriage-timing (婚期) reading ecosystem ranking at the top of Yahoo! Japan and Google JP.',
        bestFunnels: ['Fated Marriage (/marriage)', 'Guardian Reunion (/reunion)', 'MZ Monk (/mzb)'],
        tactic: 'Publish deep 2,000-char articles explaining Day-Branch Spouse Palace (日支配偶者宮) and 5-stage Ex Heart Thermometer with embedded free-preview links.'
      },
      {
        platform: 'Lemon8 JP & Instagram JP Discovery Tab (発見タブ)',
        priority: 'TIER 1 VISUAL CAROUSEL',
        audienceFit: 'Primary visual fortune discovery feed for 20s-30s Japanese women interested in Korean beauty, K-culture, and love compatibility.',
        bestFunnels: ['Fated Marriage (/marriage)', 'Sera Meet-Cute (/sera)'],
        tactic: 'Deploy 5-slide magazine-style carousels ("保存版・生年月日だけでわかる未来の結婚相手プロファイル") with WELCOME400 (-JPY 400).'
      },
      {
        platform: 'LINE VOOM / Yahoo! Chiebukuro & GirlsChannel Hooks',
        priority: 'TIER 2 CULTURAL TRUST',
        audienceFit: 'High-retention mobile readers seeking private late-night reassurance on no-contact exes and birth-time-unknown accuracy.',
        bestFunnels: ['Guardian Reunion (/reunion)', 'MZ Monk (/mzb)'],
        tactic: 'Deliver empathetic midnight clinic diagnostics and PayPay/LINE-friendly instant mobile reading handoffs.'
      }
    ]
  }
};

const rawAssets = [
  // ==================== US / GLOBAL ENGLISH (12 ASSETS) ====================
  {
    id: 'US-01',
    market: 'en',
    platform: 'Pinterest Pin',
    subChannel: 'Board: Future Husband & Soulmate Astrology',
    funnel: 'marriage',
    funnelLabel: 'Fated Marriage (/marriage)',
    source: 'pinterest',
    campaign: 'us_sw_pin_spouse_face',
    content: 'pin_01_spouse_palace',
    headline: 'What Does Your Future Spouse Actually Look Like? (Korean Four-Pillars Spouse Palace)',
    body: 'Forget vague sun-sign compatibility. In Korean Saju (Four Pillars of Destiny), your Day Branch holds your exact Spouse Palace: their facial aura, 3-year age gap, career field, income band, and the exact 2027-2028 month your marriage luck peaks. Birth time is optional. Run your free astronomical preview and unblur your future partner profile. Welcome code: WELCOME3 (-$3.00).'
  },
  {
    id: 'US-02',
    market: 'en',
    platform: 'Pinterest Pin',
    subChannel: 'Board: 2027 Love Predictions & Manifestation',
    funnel: 'sera',
    funnelLabel: 'Sera Love VN (/sera)',
    source: 'pinterest',
    campaign: 'us_sw_pin_meetcute_date',
    content: 'pin_02_exact_date_novel',
    headline: 'The Exact Calendar Date & District Your Next Real Relationship Starts',
    body: 'Tired of horoscopes saying "someone special is coming soon"? Sera calculates your KASI astronomical Peach-Blossom and Day-Branch union down to the exact opening month, calendar night, city district, first dialogue vibe, and your partner first initial across a 10-scene prophetic story. Check your date in 30 seconds (birth time optional).'
  },
  {
    id: 'US-03',
    market: 'en',
    platform: 'Pinterest Pin',
    subChannel: 'Board: No Contact & Ex Back Timing',
    funnel: 'reunion',
    funnelLabel: 'Guardian Reunion (/reunion)',
    source: 'pinterest',
    campaign: 'us_sw_pin_reunion_window',
    content: 'pin_03_ex_thermometer',
    headline: 'Before You Break No Contact: Check Their 5-Stage Hidden Heart Thermometer',
    body: 'Sending an emotional text during a Branch-Clash week pushes a guarded ex further away. Enter both birthdates (no birth time needed) to measure their true Day-Master emotional temperature, see where your 8 characters attract or clash, and unlock the exact 5-day Golden Window in the next 90 days when their pride drops.'
  },
  {
    id: 'US-04',
    market: 'en',
    platform: 'Reddit Value Post',
    subChannel: 'r/astrologyreadings & r/AskAstrologers',
    funnel: 'mzb',
    funnelLabel: 'MZ Monk Master (/mzb)',
    source: 'reddit',
    campaign: 'us_sw_reddit_kasi_accuracy',
    content: 'rd_04_chatgpt_jeolgi_fix',
    headline: 'PSA if you tried reading your Korean Saju / BaZi in ChatGPT: check your Solar-Term (Jeolgi) boundary first',
    body: 'I kept seeing people get completely different Day Masters and Month Pillars from generic AI prompts, so here is why: Four Pillars does not switch months on the 1st of the Gregorian or Lunar month. It switches at the exact astronomical solar longitude minute (Ipchun, Gyeongchip, etc.), plus historical meridian/DST offsets. We built an astronomical KASI-calibrated 4-pillar engine that handles birth-time-unknown charts honestly and maps your 5-element overload, 2027 wealth surge month, and 10-year luck curve. You can test your raw natal pillars free here.'
  },
  {
    id: 'US-05',
    market: 'en',
    platform: 'Reddit Value Post',
    subChannel: 'r/ExNoContact & r/BreakUps',
    funnel: 'reunion',
    funnelLabel: 'Guardian Reunion (/reunion)',
    source: 'reddit',
    campaign: 'us_sw_reddit_nocontact_clash',
    content: 'rd_05_clash_week_rx',
    headline: 'How Korean Four-Pillars (Saju) explains why certain weeks trigger 2 AM urges to text your ex',
    body: 'In classical Korean Myeongri, breakups rarely feel linear because transiting daily/monthly branches form either Harmonic Unions (Hap) or direct Clashes (Chung) against your Day Pillar (Spouse Palace). Texting during a Clash transit hits a wall of ego, whereas waiting for the 5-day Union window changes how even a casual one-liner lands. If you want to cross-check both birthdates and see whether your chart points to reunion or a cleaner 2027 new partner, run the 2-chart clinic preview.'
  },
  {
    id: 'US-06',
    market: 'en',
    platform: 'Reddit Value Post',
    subChannel: 'r/Soulmate & r/twinflames',
    funnel: 'marriage',
    funnelLabel: 'Fated Marriage (/marriage)',
    source: 'reddit',
    campaign: 'us_sw_reddit_passing_lovers',
    content: 'rd_06_passing_vs_spouse',
    headline: 'Passing Karmic Lovers vs. True Spouse Palace Match in Korean Saju',
    body: 'One of my favorite concepts in Korean marriage Saju is that intense chemistry often comes from temporary elemental friction ("passing lovers" who shake your Day Branch and leave), while your actual marriage partner stabilizes your Yongsin (guardian element). This reading maps both: the 6 passing lover archetypes you must not settle for, and the facial impression, career band, and peak wedding year of your true Spouse Palace match.'
  },
  {
    id: 'US-07',
    market: 'en',
    platform: 'Quora Answer',
    subChannel: 'Topic: Four Pillars of Destiny & Love Timing',
    funnel: 'sera',
    funnelLabel: 'Sera Love VN (/sera)',
    source: 'quora',
    campaign: 'us_sw_quora_love_date',
    content: 'qr_07_when_meet_partner',
    headline: 'Can Korean Saju really pinpoint when and where you will meet your next partner?',
    body: 'Unlike daily sun-sign horoscopes that divide 8 billion people into 12 buckets, Korean Saju cross-references your exact Day Master and Day Branch (Spouse Palace) against 60-cycle solar-lunar transits. When a transiting stem/branch locks into union with your natal Spouse Palace, attraction opportunities spike in specific directional environments and weeks. Sera Midnight Salon translates that astronomical calculation into your next opening date, partner initial, and attachment blind spot.'
  },
  {
    id: 'US-08',
    market: 'en',
    platform: 'Quora Answer',
    subChannel: 'Topic: BaZi Wealth & 10-Year Luck Cycles',
    funnel: 'mzb',
    funnelLabel: 'MZ Monk Master (/mzb)',
    source: 'quora',
    campaign: 'us_sw_quora_big_luck',
    content: 'qr_08_wealth_daeun_curve',
    headline: 'What makes Korean Saju 10-Year Big Luck (Dae-un) different from a Western birth chart?',
    body: 'A Western natal chart focuses heavily on psychological blueprint, whereas Korean Saju treats timing as half of destiny: even a strong chart struggles during a 10-year winter cycle and surges when its guardian element (Yongsin) arrives. The MZ Monk 10-chapter temple audit plots your 2026-2029 risk & wealth curve, identifies your strongest money-making element, and flags exact months to avoid bad contracts.'
  },
  {
    id: 'US-09',
    market: 'en',
    platform: 'Substack / Medium Article',
    subChannel: 'K-Culture & Modern Astrology Digest',
    funnel: 'marriage',
    funnelLabel: 'Fated Marriage (/marriage)',
    source: 'substack',
    campaign: 'us_sw_substack_spouse_palace',
    content: 'ed_09_korea_viral_marriage_saju',
    headline: 'Why Korean Gen-Z Women Replaced Dating Apps With "Spouse Palace" Saju Dossiers',
    body: 'Across Seoul, millions of 20s and 30s readers run a 6-chapter Spouse Palace audit before committing to a relationship. Instead of vague reassurance, it decodes the Day Branch into concrete signals: your future spouse facial vibe, age difference, 5-axis financial & responsibility radar, and exact marriage peak months between 2026 and 2030. Try the English localized edition with your birth date.'
  },
  {
    id: 'US-10',
    market: 'en',
    platform: 'TikTok / IG Reels Script',
    subChannel: '15s Screen-Reveal Hook (#ksaju #koreanastrology)',
    funnel: 'sera',
    funnelLabel: 'Sera Love VN (/sera)',
    source: 'tiktok',
    campaign: 'us_sw_tt_oct14_meetcute',
    content: 'tt_10_pov_exact_date',
    headline: 'POV: You tried the brutal Korean Saju reader that refuses to comfort you and just drops the exact date your next love starts',
    body: 'On-screen text: "I put my birthday into Korea viral midnight Saju salon (no birth time needed) expecting generic fluff... and it literally mapped my past relationship attachment scar, the neighborhood direction I meet them, their first initial, and the exact week to stay home during a Spouse-Palace clash." Caption: Link in bio + code WELCOME3 for $3 off full 13-chapter dossier.'
  },
  {
    id: 'US-11',
    market: 'en',
    platform: 'TikTok / IG Reels Script',
    subChannel: '15s Midnight Ex Hook (#nocontact #bazi)',
    funnel: 'reunion',
    funnelLabel: 'Guardian Reunion (/reunion)',
    source: 'instagram',
    campaign: 'us_sw_ig_2am_clash_stop',
    content: 'ig_11_stop_2am_text',
    headline: 'Put your phone down at 2 AM until you check if tonight is a Branch-Clash week',
    body: 'On-screen text: "In Korean Saju, texting an ex during a Clash transit triggers instant defensiveness, even if their hidden longing thermometer is still at 78%. Wait for the 5-day Golden Window when transits unlock their Day Master." Caption: Check both birthdates in 30 seconds via link + code WELCOME3.'
  },
  {
    id: 'US-12',
    market: 'en',
    platform: 'TikTok / IG Reels Script',
    subChannel: '15s Friend DM Reaction (#fourpillars #2027luck)',
    funnel: 'mzb',
    funnelLabel: 'MZ Monk Master (/mzb)',
    source: 'tiktok',
    campaign: 'us_sw_tt_burnout_bigluck',
    content: 'tt_12_2024_burnout_2027_peak',
    headline: 'Wait I actually got chills: it nailed my worst burnout year AND the exact 2027 month my Big Luck flips',
    body: 'On-screen text: "ChatGPT got my Korean Saju pillar off by a full day, so I ran the KASI temple audit instead. Watching the 4-year crisis & wealth curve explain why 2024 drained me and when my 2027 money surge hits gave me instant peace." Caption: Run your free natal chart check + code WELCOME3.'
  },

  // ==================== MALAYSIA & SINGAPORE (12 ASSETS) ====================
  {
    id: 'MY-01',
    market: 'ms',
    platform: 'Xiaohongshu (RED MY/SG)',
    subChannel: 'KL & SG K-Trend / Metaphysics Note',
    funnel: 'marriage',
    funnelLabel: 'Saju Perkahwinan (/marriage?lang=ms)',
    source: 'xiaohongshu',
    campaign: 'my_sw_xhs_wajah_jodoh',
    content: 'xhs_01_spouse_palace_my',
    headline: 'Gadis KL & SG Tengah Cuba Saju Perkahwinan Korea Ini: Bayangan Wajah Jodoh, Kerjaya & Tahun Kahwin 2027!',
    body: 'Bukan tilik nasib kabur yang cakap "jodoh hampir tiba". Saju Empat Tiang Korea (Istana Pasangan) ini baca terus daripada tarikh lahir anda (tak tahu waktu lahir pun boleh!): aura wajah bakal pasangan, beza umur 3 tahun, bidang kerjaya & radar pendapatan RM 190k+, serta 6 jenis cinta sementara yang wajib dielakkan sebelum kahwin. Guna kod WELCOME10 untuk diskaun RM 10!'
  },
  {
    id: 'MY-02',
    market: 'ms',
    platform: 'Xiaohongshu (RED MY/SG)',
    subChannel: 'Career & 2027 Rezeki Audit Note',
    funnel: 'mzb',
    funnelLabel: 'Sami MZ Saju Asli (/mzb?lang=ms)',
    source: 'xiaohongshu',
    campaign: 'my_sw_xhs_chatgpt_saju_fix',
    content: 'xhs_02_kasi_10bab_rezeki',
    headline: 'Kenapa Kira BaZi / Saju Guna ChatGPT Selalu Lari Sehari? Cuba Enjin Astronomi KASI 10-Bab Ini!',
    body: 'Ramai tak perasan pertukaran bulan Saju ikut minit tepat kalendar suria (Jeolgi), sebab tu ChatGPT selalu salah Tiang Hari. Audit 10-Bab Sami MZ ini kira tepat keseimbangan 5 Elemen anda, bulan lonjakan rezeki 2027, kelemahan tersembunyi, dan graf risiko 2026 hingga 2029. Semak carta asas percuma sekarang (Kod: WELCOME10).'
  },
  {
    id: 'MY-03',
    market: 'ms',
    platform: 'Xiaohongshu (RED MY/SG)',
    subChannel: 'Relationship & Breakup Clinic Note',
    funnel: 'reunion',
    funnelLabel: 'Saju Pertemuan Semula (/reunion?lang=ms)',
    source: 'xiaohongshu',
    campaign: 'my_sw_xhs_reunion_clinic',
    content: 'xhs_03_termometer_rindu',
    headline: 'Jangan Mesej Ex Masa Minggu Pertembungan (Clash)! Semak Dulu Suhu Rindu 5 Tahap Si Dia',
    body: 'Kalau hantar mesej panjang masa 8 aksara tengah bertembung, memang dia makin menjauh. Masukkan kedua-dua tarikh lahir untuk tengok sama ada hati si dia masih di tahap Rindu Mendalam, berapa peratus peluang kembali bersama, dan 5 hari Waktu Keemasan dalam 90 hari akan datang bila ego dia turun. Kod diskaun: WELCOME10 (-RM 10).'
  },
  {
    id: 'MY-04',
    market: 'ms',
    platform: 'Lemon8 MY / SG',
    subChannel: '5-Slide Visual Love Carousel',
    funnel: 'sera',
    funnelLabel: 'Saju Cinta Sera (/sera?lang=ms)',
    source: 'lemon8',
    campaign: 'my_sw_lemon8_tarikh_jodoh',
    content: 'lm8_04_meetcute_kl',
    headline: 'Bila Cinta Sebenar Bermula? Saju Korea Sera Tunjuk Tarikh Malam, Kawasan Pertemuan & Huruf Awal Nama!',
    body: 'Penat baca ramalan bintang umum? Salon Midnight Sera kira terus gabungan Bunga Pic (Dohwasal) dan Istana Pasangan anda dalam bentuk cerita 10 babak: bulan dan hari pintu cinta terbuka, arah lokasi malam di bandar, huruf awal nama pasangan, serta tabiat lama yang perlu dijaga. Cuba pratonton percuma tanpa perlu daftar kad!'
  },
  {
    id: 'MY-05',
    market: 'ms',
    platform: 'Lemon8 MY / SG',
    subChannel: '6-Card Marriage Blueprint Carousel',
    funnel: 'marriage',
    funnelLabel: 'Saju Perkahwinan (/marriage?lang=ms)',
    source: 'lemon8',
    campaign: 'my_sw_lemon8_6bab_kahwin',
    content: 'lm8_05_6bab_istana_pasangan',
    headline: '6 Rahsia Dalam Istana Pasangan Tarikh Lahir Anda: Wajah, Gaji, Tanggungjawab & Bulan Puncak Kahwin',
    body: 'Slide 1: Aura wajah & personaliti pasangan. Slide 2: Corak perkahwinan carta lahir anda. Slide 3: Radar 5 paksi aset & indeks tanggungjawab keluarga. Slide 4: Graf puncak perkahwinan 2026-2030. Slide 5: 6 jenis cinta sementara sebelum jumpa jodoh sebenar. Klik pautan untuk buka carta peribadi anda!'
  },
  {
    id: 'MY-06',
    market: 'ms',
    platform: 'Threads MY',
    subChannel: 'Viral Screenshot Reaction Thread',
    funnel: 'sera',
    funnelLabel: 'Saju Cinta Sera (/sera?lang=ms)',
    source: 'threads',
    campaign: 'my_sw_threads_meremang_sera',
    content: 'th_06_accurate_gila_date',
    headline: 'Weh serius meremang bulu roma. Saju Korea ni bukan bagi ayat manis tapi terus petik tarikh & huruf awal nama!',
    body: 'Ingatkan macam kuiz biasa, sekali masukkan tarikh lahir dekat Sera Love Saju ni dia huraikan tepat kenapa hubungan lepas dingin masuk minggu ke-3, lepas tu siap bagi tarikh pintu cinta 2027 terbuka dengan kawasan pertemuan pertama. Tak tahu waktu lahir pun boleh kira 3 tiang dengan jujur. Korang cubalah sendiri dekat pautan ni.'
  },
  {
    id: 'MY-07',
    market: 'ms',
    platform: 'Threads MY / X Malaysia',
    subChannel: 'Late-Night Relationship Thread',
    funnel: 'reunion',
    funnelLabel: 'Saju Pertemuan Semula (/reunion?lang=ms)',
    source: 'twitter_x',
    campaign: 'my_sw_x_tahan_teks_ex',
    content: 'x_07_2am_nocontact_my',
    headline: 'Untuk sesiapa yang tengah tahan diri daripada mesej ex pukul 2 pagi ni: semak dulu minggu ni Clash atau Golden Window',
    body: 'Kadang-kadang bukan dia dah lupakan kau, tapi Tiang Hari dia jenis Logam/Air yang perlukan alasan praktikal dan waktu transit yang betul untuk turunkan ego. Dekat Saju Pertemuan Semula ni siap keluar matriks mana 8 aksara korang serasi, mana yang berlaga, dan ayat pembuka 1 baris yang paling selamat.'
  },
  {
    id: 'MY-08',
    market: 'ms',
    platform: 'Threads MY / X Malaysia',
    subChannel: 'Big Luck & Burnout Recovery Thread',
    funnel: 'mzb',
    funnelLabel: 'Sami MZ Saju Asli (/mzb?lang=ms)',
    source: 'threads',
    campaign: 'my_sw_threads_bigluck_2027',
    content: 'th_08_2024_penat_2027_naik',
    headline: 'Patutlah tahun 2024-2025 rasa penat macam kayuh seorang diri. Tengok graf 4 tahun Sami MZ ni baru faham aliran elemen!',
    body: 'Dia tunjuk elemen apa yang terlebih sampai buat kita cepat burnout, bulan bila rezeki 2027 melonjak, dan siapa jenis kawan atau rakan kongsi yang patut kita jarakkan. Bahasa dia terus terang tapi sangat tepat dengan apa yang jadi. Boleh semak carta 4 tiang percuma dulu.'
  },
  {
    id: 'MY-09',
    market: 'ms',
    platform: 'LowYat Forum / Dcard MY',
    subChannel: 'Cupid Corner & Relationship Board',
    funnel: 'marriage',
    funnelLabel: 'Saju Perkahwinan (/marriage?lang=ms)',
    source: 'lowyat_dcard',
    campaign: 'my_sw_forum_marriage_timing',
    content: 'fm_09_jodoh_timing_test',
    headline: 'Tested Korean Four Pillars (Saju Perkahwinan) for marriage timing & partner profile without birth time',
    body: 'Sharing for anyone curious about Korean Saju vs regular Chinese BaZi apps: this engine uses KASI solar longitude and supports Bahasa Melayu / English + FPX/GrabPay. What stood out most was Chapter 5 filtering "passing lovers" vs your actual Spouse Palace stabilizing element, so you stop wasting years on high-drama matches.'
  },
  {
    id: 'MY-10',
    market: 'ms',
    platform: 'Cari Forum / Metaphysics MY',
    subChannel: 'Five-Element & Career Timing Discussion',
    funnel: 'mzb',
    funnelLabel: 'Sami MZ Saju Asli (/mzb?lang=ms)',
    source: 'cari_forum',
    campaign: 'my_sw_cari_5elemen_2027',
    content: 'cr_10_astronomi_kasi',
    headline: 'Analisis Empat Tiang Korea Berasaskan 3 Kitab Klasik & Astronomi KASI (Semakan 5 Elemen & Kerjaya 2027)',
    body: 'Bagi yang suka kaji keseimbangan Kayu, Api, Tanah, Logam, dan Air: platform ini memaparkan pecahan peratusan elemen serta garis masa risiko dan peluang kewangan 2026 hingga 2029 tanpa ralat sempadan kalendar suria. Sesuai untuk rancang pertukaran kerja atau bisnes sebelum masuk kitaran 2027.'
  },
  {
    id: 'MY-11',
    market: 'ms',
    platform: 'Instagram Story Poll MY',
    subChannel: '2-Option Poll + Link Sticker',
    funnel: 'sera',
    funnelLabel: 'Saju Cinta Sera (/sera?lang=ms)',
    source: 'instagram',
    campaign: 'my_sw_ig_poll_cinta',
    content: 'ig_11_story_poll_my',
    headline: 'undi cepat: Korang lagi nak tahu TARIKH TEPAT jumpa cinta baru atau WAJAH & GAJI bakal pasangan kahwin?',
    body: 'Lepas masukkan tarikh lahir sekali sahaja, sistem 거미줄 (Spiderweb) terus pautkan kedua-dua bacaan tanpa perlu taip semula! Klik pautan di bawah untuk mula dengan Saju Cinta Sera + tebus kod WELCOME10 (-RM 10).'
  },
  {
    id: 'MY-12',
    market: 'ms',
    platform: 'TikTok MY Script',
    subChannel: '15s Vertical Hook (#sajukorea #jodohmalaysia)',
    funnel: 'reunion',
    funnelLabel: 'Saju Pertemuan Semula (/reunion?lang=ms)',
    source: 'tiktok',
    campaign: 'my_sw_tt_minggu_ego_jatuh',
    content: 'tt_12_ex_mesej_dulu',
    headline: 'POV: Bila kau semak Saju Pertemuan Semula Korea dan nampak minggu tepat bila ego si dia jatuh & teringat kau semula',
    body: 'Teks skrin: "Kami tak bagi markah kabur 85% serasi. Terus keluar: 1) Sebab sebenar hati dia masih tertarik, 2) Ketakutan rahsia yang tahan dia malam ni, 3) 5 hari Waktu Keemasan untuk buka balik komunikasi." Kapsyen: Klik pautan bio + kod WELCOME10.'
  },

  // ==================== JAPAN (12 ASSETS) ====================
  {
    id: 'JP-01',
    market: 'ja',
    platform: 'X (Twitter Japan)',
    subChannel: 'Quote-RT Viral Screenshot Thread',
    funnel: 'marriage',
    funnelLabel: '運命の結婚四柱推命 (/marriage?lang=ja)',
    source: 'twitter_x',
    campaign: 'jp_sw_x_spouse_face_spec',
    content: 'x_01_marriage_birdskin',
    headline: '韓国で話題の"運命の結婚四柱推命"をやってみたら、結婚相手の顔立ち印象・年齢差・年収レンジまで出て鳥肌立った',
    body: '"いつか良い人と結婚できます"みたいなふわっとした占いじゃなくて、日支（配偶者宮）から結婚相手の雰囲気・職業ジャンル・5軸の資産ポートフォリオ・入籍ピーク年月、さらには結婚前に通り過ぎる注意すべき異性6タイプまで全部言語化される。出生時間が不明でも三柱で精密に読めるのがありがたい。初回コード：WELCOME400（400円引き）'
  },
  {
    id: 'JP-02',
    market: 'ja',
    platform: 'X (Twitter Japan)',
    subChannel: 'Midnight Love Prophecy Thread',
    funnel: 'sera',
    funnelLabel: 'セラの直球恋愛四柱 (/sera?lang=ja)',
    source: 'twitter_x',
    campaign: 'jp_sw_x_sera_exact_date',
    content: 'x_02_sera_no_comfort_date',
    headline: '"慰めは他でもらって。私は次の恋が始まる日付だけ言うから"で始まる韓国の恋愛四柱推命セラ、解像度が凄すぎる',
    body: '生年月日を入れると、過去の恋愛でなぜ心が疲弊したかの防衛機制から、次の相手と出会う年月・街の方角・第一声のシチュエーション・苗字イニシャルまで全13章で直球鑑定してくれる。しかも一度入力すると結婚四柱や総合運にもワンタップで命式が引き継がれる設計。'
  },
  {
    id: 'JP-03',
    market: 'ja',
    platform: 'X (Twitter Japan)',
    subChannel: 'Late-Night Reunion Advice Thread',
    funnel: 'reunion',
    funnelLabel: '私を守る復縁四柱 (/reunion?lang=ja)',
    source: 'twitter_x',
    campaign: 'jp_sw_x_reunion_clash_week',
    content: 'x_03_reunion_golden_5days',
    headline: '復縁したい人にこれだけは伝えたい。二人の命式が"衝（衝突）"に入っている週に連絡するのは一番もったいない',
    body: '韓国正統四柱推命の復縁クリニックでは、二人の生年月日から①あの人に今残っている5段階の未練温度、②八字が引き合う場所とぶつかる急所、③今後90日で相手の警戒心が一番緩む5日間のゴールデンタイムと最初の一文まで処方してくれる。夜中に衝動でLINEする前に30秒でチェックしてみて。'
  },
  {
    id: 'JP-04',
    market: 'ja',
    platform: 'X (Twitter Japan)',
    subChannel: 'AI Accuracy Comparison Thread',
    funnel: 'mzb',
    funnelLabel: 'MZ法師 正統四柱 (/mzb?lang=ja)',
    source: 'twitter_x',
    campaign: 'jp_sw_x_chatgpt_setsuiri',
    content: 'x_04_mzb_2024_2027_curve',
    headline: 'ChatGPTで四柱推命やると"節入り日"の境界で命式が丸一日ズレることがあるって知ってた？',
    body: '韓国天文台（KASI）太陽黄経基準で計算する"MZ法師 正統四柱"で自分の命式を出したら、一番しんどかった2024年の消耗期と2027年に金運・大運が跳ねる月がそのままグラフに出てきて納得しかなかった。良いことばかり言わず、避けるべき契約月や人間関係もハッキリ言ってくれる全10章。'
  },
  {
    id: 'JP-05',
    market: 'ja',
    platform: 'note.com Article',
    subChannel: '韓国四柱推命・婚期＆配偶者宮コラム',
    funnel: 'marriage',
    funnelLabel: '運命の結婚四柱推命 (/marriage?lang=ja)',
    source: 'note_com',
    campaign: 'jp_sw_note_spouse_palace_seo',
    content: 'nt_05_nisshi_marriage_guide',
    headline: '[韓国四柱推命]なぜ"日支（配偶者宮）"を見ると結婚相手の顔立ち・職業・婚期ピークまで分かるのか？',
    body: '日本の一般的な星座占いや血液型相性と異なり、四柱推命では生まれた日の干支（日柱）の下段にある"日支"を配偶者宮として読み解きます。ここに位置する十星と用神（自分を生かす守護五行）を掛け合わせることで、結婚相手の気質・年齢差・経済観念・2026〜2030年の入籍適齢期が立体的に浮かび上がります。無料プレビューでご自身の配偶者宮を確認してみてください。'
  },
  {
    id: 'JP-06',
    market: 'ja',
    platform: 'note.com / Ameba Blog',
    subChannel: '復縁・音信不通の四柱推命処方箋',
    funnel: 'reunion',
    funnelLabel: '私を守る復縁四柱 (/reunion?lang=ja)',
    source: 'ameba_note',
    campaign: 'jp_sw_ameba_reunion_rx',
    content: 'am_06_silent_night_rx',
    headline: '既読スルー・音信不通の夜に確認したい"相手の日干別・未練温度計"と連絡再開ゴールデンタイムの調べ方',
    body: '別れた直後は冷たく見えても、相手の日干（甲〜癸の10タイプ）によって"プライドで連絡できないだけ"なのか"本当に整理がついた"のかは全く異なります。二人の八字を交差分析し、無理に追って傷つくのを防ぎながら最も返信率が高まる5日間と1行メッセージを導き出す韓国式復縁四柱推命の活用ガイドです。'
  },
  {
    id: 'JP-07',
    market: 'ja',
    platform: 'Ameba Blog (アメブロ)',
    subChannel: '2027年大運・金運＆仕事運レビュー',
    funnel: 'mzb',
    funnelLabel: 'MZ法師 正統四柱 (/mzb?lang=ja)',
    source: 'ameba_blog',
    campaign: 'jp_sw_ameba_mzb_review',
    content: 'am_07_mzb_10chapters_review',
    headline: '[体験レビュー]韓国Z世代で話題の毒舌"MZ法師"正統四柱推命で五行バランスと2027年の金運急上昇月を占ってみた',
    body: '子平真詮・窮通宝鑑・滴天髄の三大古典をベースに、耳の痛い弱点から財運の器、2026〜2029年の危機回避チャートまで全10章で解説してくれる本格派。PayPayやカードで即座に全章アンロックでき、一度生年月日を入れれば恋愛運や結婚運にもデータ連携されるので読み応え抜群です（クーポン：WELCOME400）。'
  },
  {
    id: 'JP-08',
    market: 'ja',
    platform: 'Lemon8 JP Carousel',
    subChannel: '保存版5枚カルーセル（結婚相手プロファイル）',
    funnel: 'marriage',
    funnelLabel: '運命の結婚四柱推命 (/marriage?lang=ja)',
    source: 'lemon8',
    campaign: 'jp_sw_lemon8_future_spouse',
    content: 'lm8_08_spouse_profile_5slides',
    headline: '[保存版]生年月日だけでわかる"未来の結婚相手"6つの精密プロファイル（出生時間不明OK）',
    body: '1枚目：私が結婚する相手はどんな顔？ 2枚目：日支配偶者宮から読む年齢差と第一印象 3枚目：相手の職業ジャンルと年収・資産5軸レーダー 4枚目：2026〜2030年の婚期ピーク曲線 5枚目：結婚前に通り過ぎる"要注意なご縁"6選。プロフィールのリンクから自分の命式で今すぐチェック！'
  },
  {
    id: 'JP-09',
    market: 'ja',
    platform: 'Lemon8 JP / IG Discovery',
    subChannel: '10シーン恋愛予言カルーセル',
    funnel: 'sera',
    funnelLabel: 'セラの直球恋愛四柱 (/sera?lang=ja)',
    source: 'instagram',
    campaign: 'jp_sw_ig_discover_sera10',
    content: 'ig_09_meetcute_10scenes_jp',
    headline: '次の恋が始まる"正確な日付・街の方角・相手のイニシャル"まで特定する韓国ミッドナイト四柱推命',
    body: '"春頃に出会うかも"のような曖昧な表現は卒業。あなたの桃花殺と配偶者宮の合が重なるXデー、出会いの夜の会話、恋の空白期にやってはいけないNG行動まで全13章のストーリー形式で解読します。初回限定コード WELCOME400 で400円OFF。'
  },
  {
    id: 'JP-10',
    market: 'ja',
    platform: 'LINE VOOM / LINE Push',
    subChannel: '深夜の30秒復縁セルフチェック',
    funnel: 'reunion',
    funnelLabel: '私を守る復縁四柱 (/reunion?lang=ja)',
    source: 'line_voom',
    campaign: 'jp_sw_line_reunion_check',
    content: 'ln_10_midnight_clinic_jp',
    headline: '今夜LINEを送る前に30秒だけ確認：二人の命式の"引き合い（合）"と"ぶつかり（衝）"診断',
    body: '相手の本音温度計（整理・無関心・未練・恋しさ・復縁希望の5段階）と、次に連絡の扉が開く5日間のゴールデンタイムを精密算出。復縁すべきか、すでに近づいている新しい良縁へ進むべきか迷っている方のための深夜四柱クリニックです。'
  },
  {
    id: 'JP-11',
    market: 'ja',
    platform: 'Yahoo! Chiebukuro / Q&A Hook',
    subChannel: '出生時間不明・三柱推命の精度解説',
    funnel: 'sera',
    funnelLabel: 'セラの直球恋愛四柱 (/sera?lang=ja)',
    source: 'chiebukuro_qa',
    campaign: 'jp_sw_qa_notime_accuracy',
    content: 'qa_11_birth_time_unknown_jp',
    headline: '母子手帳が手元になく出生時間が分からない場合でも、韓国四柱推命で恋愛時期や結婚相手は占えますか？',
    body: 'はい、無理に仮の時柱を当てはめるのではなく、年柱・月柱（月令）・日柱（日干と配偶者宮）の三柱と太陽黄経の節入り時刻を正確に計算することで、恋愛開始ピーク月や配偶者宮の気質を高精度に読み解くことが可能です。"時間不明"を選択してそのまま無料プレビューをお試しいただけます。'
  },
  {
    id: 'JP-12',
    market: 'ja',
    platform: 'TikTok JP / Shorts Script',
    subChannel: '15秒大運グラフ的中フック (#韓国四柱推命 #占い)',
    funnel: 'mzb',
    funnelLabel: 'MZ法師 正統四柱 (/mzb?lang=ja)',
    source: 'tiktok',
    campaign: 'jp_sw_tt_bigluck_graph_jp',
    content: 'tt_12_line_friend_shock_jp',
    headline: '親友にスクショ送った韓国の正統四柱推命：しんどかった底の年と2027年に運気が跳ねる月がグラフで丸わかり',
    body: '画面テキスト："生年月日を入れただけで五行の偏り・自分の隠れた弱点・今後4年間の危機＆金運急上昇カレンダーが一気に出てきて鳥肌。しかもそのまま結婚相手の顔立ち鑑定にもワンタップで飛べる！"キャプション：リンク＆初回コード WELCOME400（400円OFF）'
  }
];

const copyVault = rawAssets.map((item) => {
  const refNode = `sw_${item.id.toLowerCase().replace('-', '_')}`;
  const relativePath = buildSpiderUrl({
    funnel: item.funnel,
    lang: item.market,
    source: item.source,
    campaign: item.campaign,
    content: item.content,
    refNode
  });
  return {
    ...item,
    refNode,
    relativePath,
    liveProdUrl: `${BASE_PROD_URL}${relativePath}`,
    brandDomainUrl: `${TARGET_DOMAIN_URL}${relativePath}`
  };
});

const pack = {
  version: '1.0.0',
  generatedAt: new Date().toISOString(),
  title: 'Global K-Saju 100M KRW/Month Parallel DAG & Spiderweb Marketing Pack',
  baseProdUrl: BASE_PROD_URL,
  targetBrandDomain: TARGET_DOMAIN_URL,
  revenueBlueprint,
  parallelTracks,
  localSiteMap,
  counts: {
    parallelTracks: parallelTracks.length,
    localPlatformNodes:
      localSiteMap.en.nodes.length + localSiteMap.ms.nodes.length + localSiteMap.ja.nodes.length,
    totalCopyAssets: copyVault.length,
    byMarket: {
      en: copyVault.filter((x) => x.market === 'en').length,
      ms: copyVault.filter((x) => x.market === 'ms').length,
      ja: copyVault.filter((x) => x.market === 'ja').length
    }
  },
  copyVault
};

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(pack, null, 2) + '\n', 'utf8');
console.log(
  JSON.stringify(
    {
      ok: true,
      outFile: OUT_FILE,
      counts: pack.counts
    },
    null,
    2
  )
);
