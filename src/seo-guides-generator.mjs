// SEOUL PILLARS: 12 High-Intent English SEO Authority Guides + Sitemap + Robots Generator
// Generates static edge-cached HTML pages under work/app/public/guides/ with Rule-17 UTM attribution.
// Zero emojis, zero em-dashes, zero text arrows, zero angle-bracket quotes (strictly GEMINI.md Sec 5 compliant).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const GUIDES_DIR = path.join(PUBLIC_DIR, 'guides');
const SITE_ORIGIN = process.env.PUBLIC_SITE_ORIGIN || 'https://polaris-seoul-pillars.pages.dev';

const GUIDES = [
  {
    slug: 'what-is-korean-saju-four-pillars',
    hook: 'h1',
    keyword: 'Korean Saju Four Pillars Calculator',
    title: 'What Is Korean Saju: Why Solar Longitude Changes Your Four Pillars Chart',
    lead: 'Most generic chatbots miscalculate Korean Four Pillars because they split years on January 1 or Lunar New Year instead of exact Ipchun solar longitude (315.0 degrees).',
    sections: [
      {
        h: '01. Why Solar Ephemeris Matters More Than Calendar Dates',
        p: 'Authentic Korean Saju (Manse-ryeok) tracks the apparent ecliptic longitude of the sun across twenty-four seasonal nodes (Jeolgi). If you were born on February 3 or early February 4, a standard AI prompt routinely assigns the wrong Year Pillar and distorts your entire compatibility reading.',
      },
      {
        h: '02. Historical Korean Daylight Saving Time and True Solar Time',
        p: 'Between 1948 and 1988, Korea enforced Daylight Saving Time across specific summers and shifted its standard meridian between 127.5E and 135.0E. Accurate Saju calibration subtracts those historical offsets automatically and supports global birth cities from New York to London and Singapore.',
      },
      {
        h: '03. Calculating Your Chart Even Without Birth Time',
        p: 'Roughly forty percent of international readers do not know their exact birth minute. Three-Pillar solar calibration isolates your Year, Month, and Day Master (Ilju) cleanly without inventing a fake birth hour.',
      },
    ],
  },
  {
    slug: 'dohwasal-peach-blossom-luck-test',
    hook: 'h3',
    keyword: 'Dohwasal Peach Blossom Luck Test',
    title: 'Dohwasal (Peach Blossom Star) in Korean Saju: Measuring Unspoken Magnetism',
    lead: 'In classical Korean Four Pillars, Dohwasal is not superficial vanity. It measures how strongly your elemental aura pulls attention, romantic projection, and emotional fixation without effort.',
    sections: [
      {
        h: '01. The Four Peach Blossom Branches: Ja, O, Myo, Yu',
        p: 'Dohwasal activates around the four cardinal earthly branches (Rat, Horse, Rabbit, Rooster). Depending on whether the branch sits inside your Year/Month pillars (external public spotlight) or Day/Hour pillars (walled-garden private intimacy), your attraction pattern operates in completely different ways.',
      },
      {
        h: '02. Why High Dohwasal Attracts Intensity and Sudden Pullbacks',
        p: 'When strong Peach Blossom energy collides with an unbalanced Spouse Palace, admirers project idealized fantasies onto you early, creating rapid chemistry followed by week-three friction unless your complementary element grounds the bond.',
      },
    ],
  },
  {
    slug: 'hongyeon-red-thread-compatibility',
    hook: 'h4',
    keyword: 'Korean Red Thread Compatibility Saju',
    title: 'Hongyeon Red-Thread Compatibility: Heavenly Stem Union vs Spouse Palace Clash',
    lead: 'Western zodiac sign matching compares only birth months. Korean Hongyeon analysis cross-examines two people across Day Masters, Spouse Palaces, and mutual Five-Element deficiencies.',
    sections: [
      {
        h: '01. Day Master Chemistry (Cheongan-Hap)',
        p: 'Your Day Stem represents your core psychological nervous system, while the Day Branch underneath holds your Spouse Palace. Two charts experience magnetic Red-Thread lock when one person naturally supplies the exact regulating element missing in the other chart.',
      },
      {
        h: '02. Identifying Your Repeating Conflict Trigger Before It Breaks Trust',
        p: 'Branch clashes (Chung) and tensions (Hyeong) inside the Spouse Palace reveal whether silent withdrawal, control battles, or pacing mismatches trigger arguments under stress, and how to defuse them.',
      },
    ],
  },
  {
    slug: '2027-jeong-mi-year-love-forecast',
    hook: 'h5',
    keyword: '2027 Korean Saju Love Forecast',
    title: '2027 Jeong-Mi (Yin Fire Sheep) Romantic Transit: Peak Attraction Months',
    lead: 'On February 4, 2027 at Ipchun, the annual pillar shifts into Jeong-Mi (Yin Fire over Earth Sheep), rearranging romantic timing, commitment windows, and Spouse Palace pressure across all sixty Day Pillars.',
    sections: [
      {
        h: '01. Who Experiences Spouse Palace Activation in 2027',
        p: 'Charts carrying Horse (O), Rabbit (Myo), Pig (Hae), or Ox (Chuk) in their Day Branch experience direct harmonic fusion or catalytic movement during the 2027 Jeong-Mi cycle, marking decisive turning points for dating, reconciliation, or commitment.',
      },
      {
        h: '02. Mapping Peak Months vs High-Friction Months Ahead of Valentine Season',
        p: 'Rather than guessing blindly, mapping your twelve solar months in 2027 highlights when your Dohwasal visibility peaks and which months demand emotional restraint.',
      },
    ],
  },
  {
    slug: '60-gapja-day-pillar-archetypes',
    hook: 'h1',
    keyword: '60 Gapja Day Pillar Meaning English',
    title: 'The 60-Gapja Day Pillar Guide: Finding Your Core Korean Soul Archetype',
    lead: 'Every day cycles through sixty distinct combinations of ten Heavenly Stems and twelve Earthly Branches, forming your Ilju (Day Pillar), the single most accurate signature of your personality and relationship wiring.',
    sections: [
      {
        h: '01. Ten Heavenly Stems Across Wood, Fire, Earth, Metal, and Water',
        p: 'Each element splits into Yang and Yin polarity: towering pine vs supple vine, solar blaze vs midnight candle, mountain ridge vs fertile garden, forged blade vs polished jewel, ocean wave vs velvet rain.',
      },
      {
        h: '02. Why Identical Birth Years Can Have Opposite Romantic Styles',
        p: 'Two people born in the same year share only an outer social shell. Their Day Pillars govern private intimacy, attachment security, and the exact partner traits they respect long term.',
      },
    ],
  },
  {
    slug: 'saju-without-birth-time-three-pillars',
    hook: 'h3',
    keyword: 'Saju Calculator Without Birth Time',
    title: 'How to Read Korean Saju When You Do Not Know Their Birth Time',
    lead: 'When checking compatibility with a crush or partner, asking for their exact birth minute often feels awkward. Three-Pillar solar calibration solves this cleanly.',
    sections: [
      {
        h: '01. Seventy-Five Percent of Compatibility Lives in the First Six Characters',
        p: 'Your Day Master and Spouse Palace sit entirely inside the Day Pillar, while seasonal elemental temperature lives in the Month Pillar. That means core romantic chemistry and clash triggers remain fully readable without the Hour Pillar.',
      },
      {
        h: '02. Honest Uncertainty Bounds Instead of Fabricated Noon Defaults',
        p: 'Many online calculators silently plug in 12:00 PM and corrupt your element ratios. Seoul Pillars marks unknown hours transparently and weights your six confirmed characters with astronomical precision.',
      },
    ],
  },
  {
    slug: 'why-chatgpt-gets-korean-saju-wrong',
    hook: 'h1',
    keyword: 'ChatGPT Korean Saju Accuracy Test',
    title: 'Why Generic AI Chatbots Miscalculate Korean Saju Birth Charts',
    lead: 'Language models predict probable words rather than computing astronomical solar longitude. On boundary dates, historical DST years, and late-night Jasi hours, unassisted chatbots frequently output the wrong pillars.',
    sections: [
      {
        h: '01. Three Dates Where Standard Prompts Fail Immediately',
        p: 'Births between January 1 and February 4, summer births in Seoul during 1987-1988 Olympic Daylight Saving Time, and births between 23:00 and 00:30 local time routinely break text-only AI readings.',
      },
      {
        h: '02. Combining Deterministic Ephemeris Math With Editorial Interpretation',
        p: 'Accurate Korean Saju requires an astronomical calculation kernel verified against 200 reference cases first, followed by structured clinical interpretation anchored strictly to those verified pillars.',
      },
    ],
  },
  {
    slug: 'why-partners-pull-away-week-three-saju',
    hook: 'h2',
    keyword: 'Spouse Palace Clash Korean Astrology',
    title: 'The Week-Three Pullback Pattern: Reading Spouse Palace Friction in Saju',
    lead: 'If intense early attraction repeatedly cools around week three, Korean Four Pillars inspects the structural gap between your outer Month Pillar persona and your inner Day Branch Spouse Palace.',
    sections: [
      {
        h: '01. Outer Aura vs Inner Intimacy Needs',
        p: 'When your public stems project cool self-sufficiency while your hidden Day Branch craves deep reassurance, early dates select for avoidant partners who retreat the moment real vulnerability surfaces.',
      },
      {
        h: '02. Filtering for Nervous-System Compatibility Early',
        p: 'Knowing which elemental structure stabilizes your Spouse Palace lets you spot sustainable reciprocity within the first two conversations rather than repeating the same exhausting loop.',
      },
    ],
  },
  {
    slug: 'five-elements-oheng-relationship-balance',
    hook: 'h4',
    keyword: 'Five Elements Oheng Love Compatibility',
    title: 'Five Elements (Oheng) in Love: What Your Missing Element Reveals About Who You Chase',
    lead: 'In Korean Saju, people rarely fall hardest for someone identical to them. We instinctively chase the element conspicuously absent or overheated in our own natal chart.',
    sections: [
      {
        h: '01. Overheated Fire vs Frozen Water Charts',
        p: 'A chartborn in mid-summer bursting with Fire craves the calm emotional containment of Water and Metal, whereas a winter-born Water chart seeks the decisive warmth of Fire to unlock momentum.',
      },
      {
        h: '02. Distinguishing Healing Complementarity From Draining Control Cycles',
        p: 'When one partner supplies your missing regulator element at healthy strength, presence feels effortless. When their strongest element attacks your Day Master without a bridge element, attraction turns into chronic exhaustion.',
      },
    ],
  },
  {
    slug: 'korean-saju-vs-western-birth-chart',
    hook: 'h1',
    keyword: 'Korean Saju vs Western Astrology',
    title: 'Korean Saju vs Western Birth Charts: Two Different Maps of Timing and Chemistry',
    lead: 'Western astrology maps planetary angles across zodiac houses, while Korean Saju models seasonal thermal balance, earthly timing cycles, and interpersonal elemental physics.',
    sections: [
      {
        h: '01. Seasonal Climate Over Constellation Myths',
        p: 'Saju asks a concrete physical question: if you are a Yin Fire flame born in a windy autumn month, what shelter, fuel, and timing allow you to burn steadily without burning out?',
      },
      {
        h: '02. Ten-Year Luck Pillars (Daeun) and Annual Shifts (Seun)',
        p: 'Because Saju pairs natal structure with moving ten-year and annual pillars, it pinpoints why a person who felt closed off to commitment for years suddenly commits within months during a Spouse Palace union year.',
      },
    ],
  },
  {
    slug: 'signs-of-soulmate-union-cheongan-hap',
    hook: 'h4',
    keyword: 'Cheongan Hap Soulmate Signs Saju',
    title: 'Cheongan-Hap and Jiji-Yukhap: The Five Classical Union Signals in Couple Saju',
    lead: 'Classical Korean compatibility evaluates five Heavenly Stem unions and six Earthly Branch harmonies to distinguish lasting devotion from short-lived physical spark.',
    sections: [
      {
        h: '01. Why High Spark Without Branch Stability Burns Out Fast',
        p: 'Stem attraction creates instant mental rapport and conversation flow, while Branch harmony governs daily rhythm, conflict recovery, and domestic peace.',
      },
      {
        h: '02. Testing Your Exact Two Birth Dates in Sixty Seconds',
        p: 'Running both solar birth dates side by side scores Stem union, Spouse Palace harmony, and 2027 shared transit alignment in a single structured matrix.',
      },
    ],
  },
  {
    slug: 'lunar-new-year-valentine-saju-gift-guide',
    hook: 'h5',
    keyword: 'Korean Saju Compatibility Report Gift',
    title: '2027 Lunar New Year and Valentine Season: Checking Couple Saju Coordinates Together',
    lead: 'With Lunar New Year (February 2027) and Valentine Day converging within a single week, sharing personalized 60-Gapja cards and Red-Thread compatibility scores has become a favorite ritual.',
    sections: [
      {
        h: '01. Dual Perspective Readings: Your Chart and Their Half-Price Mirror Link',
        p: 'Every Seoul Pillars dossier generates a shareable coordinate link and 1080x1350 editorial card so your partner or close friend can compare their own Day Pillar dynamics directly.',
      },
      {
        h: '02. Instant On-Screen Unlock With Zero Waiting',
        p: 'No three-day manual queue or generic horoscope fluff: astronomical solar calculation runs immediately and unlocks your complete dossier on screen within half a second.',
      },
    ],
  },
];

function renderGuideHtml(g) {
  const ctaHref = `/?hook=${g.hook}&utm_source=google&utm_medium=organic&utm_campaign=gem-seoulpillars-d1&utm_content=seo-${g.slug}`;
  const related = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 4);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${g.title} | SEOUL PILLARS</title>
  <meta name="description" content="${g.lead}">
  <link rel="canonical" href="${SITE_ORIGIN}/guides/${g.slug}.html">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #FFFFFF; color: #0A0A0A; font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif; font-size: 14px; line-height: 1.7; -webkit-font-smoothing: antialiased; }
    .container { max-width: 720px; margin: 0 auto; padding: 32px 20px 72px; }
    .nav { display: flex; justify-content: space-between; align-items: center; padding-bottom: 16px; border-bottom: 1px solid #0A0A0A; margin-bottom: 32px; }
    .brand { font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-decoration: none; color: #0A0A0A; text-transform: uppercase; }
    .nav-cta { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; color: #FFFFFF; background: #B91C1C; padding: 7px 12px; }
    .eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #525252; margin-bottom: 10px; }
    h1 { font-size: 28px; line-height: 1.25; letter-spacing: -0.02em; margin: 0 0 14px; font-weight: 700; }
    .lead { font-size: 16px; line-height: 1.6; color: #525252; margin: 0 0 32px; padding-bottom: 24px; border-bottom: 1px solid #E5E5E5; }
    h2 { font-size: 18px; line-height: 1.4; margin: 28px 0 10px; font-weight: 700; }
    p { font-size: 14px; color: #0A0A0A; margin: 0 0 16px; }
    .cta-panel { margin: 36px 0; padding: 24px; border: 1px solid #0A0A0A; background: #FAFAFA; }
    .cta-title { font-size: 18px; font-weight: 700; margin: 0 0 8px; }
    .cta-sub { font-size: 13px; color: #525252; margin: 0 0 16px; }
    .cta-btn { display: inline-block; background: #B91C1C; color: #FFFFFF; text-decoration: none; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 13px 22px; }
    .related { margin-top: 40px; padding-top: 24px; border-top: 1px solid #E5E5E5; }
    .related ul { list-style: none; padding: 0; margin: 12px 0 0; }
    .related li { padding: 8px 0; border-bottom: 1px solid #E5E5E5; }
    .related a { color: #0A0A0A; text-decoration: none; font-size: 13px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <div class="nav">
      <a class="brand" href="${ctaHref}">SEOUL PILLARS</a>
      <a class="nav-cta" href="${ctaHref}">60-Second Free Chart</a>
    </div>
    <div class="eyebrow">KOREAN FOUR PILLARS EDITORIAL ARCHIVE / ${g.keyword.toUpperCase()}</div>
    <h1>${g.title}</h1>
    <p class="lead">${g.lead}</p>
    ${g.sections.map((s) => `<h2>${s.h}</h2><p>${s.p}</p>`).join('\n    ')}
    <div class="cta-panel">
      <div class="eyebrow">ASTRONOMICAL KASI SOLAR CALIBRATION</div>
      <div class="cta-title">Run Your Exact 60-Gapja Archetype and Dohwasal Score Free</div>
      <p class="cta-sub">Supports global birth cities, historical Daylight Saving Time correction, and unknown birth time mode in 60 seconds.</p>
      <a class="cta-btn" href="${ctaHref}">Calculate My Four Pillars Now</a>
    </div>
    <div class="related">
      <div class="eyebrow">MORE KOREAN SAJU RESEARCH GUIDES</div>
      <ul>
        ${related.map((r) => `<li><a href="/guides/${r.slug}.html">${r.title}</a></li>`).join('\n        ')}
        <li><a href="/guides/index.html">View All 12 Korean Saju Editorial Guides</a></li>
      </ul>
    </div>
  </div>
</body>
</html>
`;
}

export function buildAllSeoGuides() {
  fs.mkdirSync(GUIDES_DIR, { recursive: true });
  for (const g of GUIDES) {
    fs.writeFileSync(path.join(GUIDES_DIR, `${g.slug}.html`), renderGuideHtml(g), 'utf8');
  }

  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Korean Saju, Dohwasal &amp; Red-Thread Compatibility Guides | SEOUL PILLARS</title>
  <meta name="description" content="Twelve astronomical Korean Four Pillars (Saju) guides covering Dohwasal Peach Blossom magnetism, Hongyeon Red-Thread compatibility, 60-Gapja archetypes, and 2027 forecasts.">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #FFFFFF; color: #0A0A0A; font-family: -apple-system, BlinkMacSystemFont, "Inter", sans-serif; font-size: 14px; line-height: 1.6; }
    .container { max-width: 760px; margin: 0 auto; padding: 32px 20px 72px; }
    .nav { display: flex; justify-content: space-between; align-items: center; padding-bottom: 16px; border-bottom: 1px solid #0A0A0A; margin-bottom: 28px; }
    .brand { font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-decoration: none; color: #0A0A0A; }
    .cta { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; background: #B91C1C; color: #FFFFFF; text-decoration: none; padding: 7px 12px; }
    .eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #525252; margin-bottom: 8px; }
    h1 { font-size: 28px; margin: 0 0 24px; letter-spacing: -0.02em; }
    .item { padding: 18px 0; border-bottom: 1px solid #E5E5E5; }
    .item a { font-size: 18px; font-weight: 700; color: #0A0A0A; text-decoration: none; display: block; margin-bottom: 6px; }
    .item p { margin: 0; font-size: 13px; color: #525252; }
  </style>
</head>
<body>
  <div class="container">
    <div class="nav">
      <a class="brand" href="/?utm_source=google&amp;utm_medium=organic&amp;utm_campaign=gem-seoulpillars-d1&amp;utm_content=seo-index">SEOUL PILLARS</a>
      <a class="cta" href="/?utm_source=google&amp;utm_medium=organic&amp;utm_campaign=gem-seoulpillars-d1&amp;utm_content=seo-index">Run 60-Second Chart</a>
    </div>
    <div class="eyebrow">ORGANIC EDITORIAL INDEX / 12 GUIDES</div>
    <h1>Korean Four Pillars, Dohwasal &amp; Red-Thread Research Library</h1>
    ${GUIDES.map((g) => `<div class="item"><a href="/guides/${g.slug}.html">${g.title}</a><p>${g.lead}</p></div>`).join('\n    ')}
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(GUIDES_DIR, 'index.html'), indexHtml, 'utf8');

  const urls = [
    `${SITE_ORIGIN}/`,
    `${SITE_ORIGIN}/guides/index.html`,
    ...GUIDES.map((g) => `${SITE_ORIGIN}/guides/${g.slug}.html`),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`, 'utf8');
  return { count: GUIDES.length, slugs: GUIDES.map((g) => g.slug) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(buildAllSeoGuides()));
}
