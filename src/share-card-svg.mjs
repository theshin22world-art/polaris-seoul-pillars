// Zero-Cost Editorial SVG Poster Generator (1080x1350 4:5 Ratio for Instagram Stories / Reels / TikTok / X)
// Generates crisp Black-and-White architectural 60-Gapja & Dohwasal share cards on the fly ($0 image API cost).

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderShareCardSvg(chart, ownerName = 'YOUR CHART') {
  const p = chart.pillars;
  const cols = [
    { label: 'HOUR', val: p.hour ? p.hour.hanja : '未詳', sub: p.hour ? p.hour.en : '3-Pillar' },
    { label: 'DAY MASTER', val: p.day.hanja, sub: p.day.en },
    { label: 'MONTH', val: p.month.hanja, sub: p.month.en },
    { label: 'YEAR', val: p.year.hanja, sub: p.year.en },
  ];

  const colBoxes = cols
    .map((c, i) => {
      const x = 90 + i * 225;
      return `
        <g transform="translate(${x}, 670)">
          <rect x="0" y="0" width="225" height="230" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5"/>
          <text x="112.5" y="42" text-anchor="middle" font-size="16" font-weight="700" letter-spacing="3" fill="#737373">${esc(c.label)}</text>
          <text x="112.5" y="132" text-anchor="middle" font-size="64" font-weight="700" fill="#0A0A0A">${esc(c.val)}</text>
          <text x="112.5" y="186" text-anchor="middle" font-size="22" font-weight="600" fill="#0A0A0A">${esc(c.sub)}</text>
        </g>
      `;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" font-family="-apple-system, BlinkMacSystemFont, Inter, Helvetica Neue, Arial, sans-serif">
  <rect width="1080" height="1350" fill="#FFFFFF"/>
  <rect x="48" y="48" width="984" height="1254" fill="none" stroke="#0A0A0A" stroke-width="2"/>

  <rect x="90" y="96" width="38" height="38" fill="none" stroke="#B91C1C" stroke-width="2.5"/>
  <text x="109" y="122" text-anchor="middle" font-size="20" font-weight="700" fill="#B91C1C">印</text>
  <text x="146" y="122" font-size="22" font-weight="700" letter-spacing="5" fill="#0A0A0A">SOUL BY SEOUL</text>
  <text x="990" y="121" text-anchor="end" font-size="16" font-weight="600" letter-spacing="2" fill="#737373">SOLAR LON ${esc(chart.meta.solarLongitude)} DEG</text>
  <line x1="90" y1="164" x2="990" y2="164" stroke="#E5E5E5" stroke-width="1.5"/>

  <text x="90" y="232" font-size="18" font-weight="700" letter-spacing="4" fill="#737373">${esc(ownerName.toUpperCase())} : 60-GAPJA SIGNATURE</text>
  <text x="90" y="318" font-size="56" font-weight="700" fill="#0A0A0A">${esc(chart.archetype.title)}</text>
  <text x="90" y="374" font-size="25" font-weight="400" fill="#525252">${esc(chart.archetype.tagline)}</text>

  <rect x="90" y="432" width="900" height="178" fill="#FAFAFA" stroke="#0A0A0A" stroke-width="1.5"/>
  <text x="130" y="486" font-size="17" font-weight="700" letter-spacing="3" fill="#737373">DOHWASAL ATTRACTION FIELD</text>
  <text x="130" y="542" font-size="30" font-weight="700" fill="#0A0A0A">${esc(chart.dohwasal.type)}</text>
  <text x="130" y="580" font-size="20" fill="#525252">2027 Peak Window: ${esc(chart.dohwasal.peak2027Window)}</text>
  <text x="946" y="536" text-anchor="end" font-size="82" font-weight="700" fill="#0A0A0A">${esc(chart.dohwasal.score)}</text>
  <text x="946" y="576" text-anchor="end" font-size="16" font-weight="700" letter-spacing="3" fill="#B91C1C">INDEX / 100</text>

  <text x="90" y="650" font-size="16" font-weight="700" letter-spacing="3" fill="#737373">ASTRONOMICAL FOUR PILLARS MATRIX</text>
  ${colBoxes}

  <line x1="90" y1="964" x2="990" y2="964" stroke="#E5E5E5" stroke-width="1.5"/>
  <text x="90" y="1024" font-size="18" font-weight="700" letter-spacing="3" fill="#0A0A0A">HONGYEON RED-THREAD CHALLENGE</text>
  <text x="90" y="1074" font-size="26" fill="#262626">Compare your Day Pillar (${esc(p.day.en)}) against mine</text>
  <text x="90" y="1114" font-size="26" fill="#262626">to verify whether our charts lock into Cheon-Ji Harmony.</text>

  <rect x="90" y="1168" width="900" height="76" fill="#0A0A0A"/>
  <text x="540" y="1215" text-anchor="middle" font-size="21" font-weight="700" letter-spacing="4" fill="#FFFFFF">SOULBYSEOUL.COM : KASI EPHEMERIS CALIBRATED</text>
</svg>`;
}
