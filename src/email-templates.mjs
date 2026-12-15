// D+1 and D+3 Abandoned-Preview Email Recovery & Post-Purchase Backup Templates
// Zero emojis, zero em-dashes, zero text arrows, zero angle-bracket quotes.

export function buildBackupReceiptEmail({ name, archetypeTitle, score, reportUrl }) {
  return {
    subject: `Your Soul by Seoul Archive: ${archetypeTitle} (${score}/100)`,
    text: [
      `${name},`,
      '',
      `Your full astronomical Four Pillars dossier (${archetypeTitle}, Dohwasal/Red-Thread Index ${score}/100) is permanently unlocked.`,
      `Access your private archive link anytime: ${reportUrl}`,
      '',
      'Partner Viral Pass: Share the invite link at the bottom of your report with a partner or crush so they can unlock mutual Hongyeon Red-Thread compatibility at 50% off ($6.45).',
      '',
      'SOUL BY SEOUL · soulbyseoul.com',
    ].join('\n'),
  };
}

export function buildD1RecoveryEmail({ name, archetypeTitle, score, unlockUrl }) {
  return {
    subject: `${name}, Section 03 of your ${archetypeTitle} chart is still locked`,
    text: [
      `${name},`,
      '',
      `Yesterday you calculated your astronomical Four Pillars chart (${archetypeTitle}, Dohwasal Index ${score}/100).`,
      'Your free preview revealed your opening attraction paradox, but Section 03 (the specific week-three attachment blind spot that quietly drains your romantic leverage) and your 2027 peak window remain blurred.',
      '',
      `Unblur all 4 clinical sections in 0.5 seconds here: ${unlockUrl}`,
      '',
      'SOUL BY SEOUL · soulbyseoul.com',
    ].join('\n'),
  };
}

export function buildD3FinalPrivilegeEmail({ name, archetypeTitle, discountedUrl }) {
  return {
    subject: `24-Hour Archive Notice: $2.00 privilege credit on your ${archetypeTitle} dossier`,
    text: [
      `${name},`,
      '',
      `Your temporary Four Pillars calculation (${archetypeTitle}) expires from our rapid cache in 24 hours.`,
      'Before it clears, you can unlock the complete Dohwasal & 2027 Jeong-Mi Timing Dossier for $7.90 (instant $2.00 archive credit applied):',
      '',
      discountedUrl,
      '',
      'Unlocks on screen in 0.5 seconds with permanent email backup.',
      '',
      'SOUL BY SEOUL · soulbyseoul.com',
    ].join('\n'),
  };
}
