/* 全部手画的 SVG：铅笔线 + 答题卡的粉。人物用零件拼。 */
(function (G) {
  const H = (G.HFI = G.HFI || {});
  const K = '#2a2c33', P = '#e8506f', L = '#fbdce3', W = '#fff', Bl = '#2f5fb3', Y = '#ffd84d', S = '#ffe9d6';
  const svg = (vb, body, label) => `<svg viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

  /* 男生女生各八个发型。back 在头后面，top 在头上，front 垂在肩膀前面 */
  const tie = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${P}"/>`;
  const bangs = `<path d="M27 60q-5-42 33-42t33 42q-3-11-8-16H35q-5 5-8 16z" fill="${K}"/><path d="M48 44v-8M62 44v-9M75 44v-7" stroke="${S}" stroke-width="2"/>`;
  const part = `<path d="M26 62q-5-44 34-44t34 44q-4-17-15-25-13-4-19-13-6 9-19 13-11 8-15 25z" fill="${K}"/>`;
  const swept = `<path d="M27 60q-6-42 33-42t33 42q-3-12-10-18-26 0-38-14-3 16-18 32z" fill="${K}"/>`;
  const locks = `<path d="M27 58q-7 26-3 50 9 5 15-1-4-22-6-41zM93 58q7 26 3 50-9 5-15-1 4-22 6-41z" fill="${K}"/>`;
  const girl = [
    { back: `<path d="M25 48q-7 34 3 46h64q10-12 3-46z" fill="${K}"/>`, top: bangs },
    { back: `<path d="M25 48q-10 40-2 60h74q8-20-2-60z" fill="${K}"/>`, top: part, front: locks },
    { back: `<path d="M84 24q34-4 28 34-3 26-16 34 4-34-16-46z" fill="${K}"/>`, top: swept + tie(89, 28) },
    { back: '', top: part, front: `<g fill="${K}"><ellipse cx="25" cy="72" rx="7" ry="9"/><ellipse cx="22" cy="87" rx="7" ry="9"/><ellipse cx="21" cy="102" rx="6" ry="8"/><ellipse cx="95" cy="72" rx="7" ry="9"/><ellipse cx="98" cy="87" rx="7" ry="9"/><ellipse cx="99" cy="102" rx="6" ry="8"/></g>` + tie(21, 112) + tie(99, 112) },
    { back: `<circle cx="60" cy="13" r="11" fill="${K}"/>`, top: swept + `<path d="M50 20h20" stroke="${P}" stroke-width="5"/>` },
    { back: `<path d="M24 48q-12 14-6 26-6 12 2 22-2 10 8 14h64q10-4 8-14 8-10 2-22 6-12-6-26z" fill="${K}"/>`, top: swept, front: locks },
    { back: `<path d="M22 40q-20 6-16 34 4 14 14 18-2-24 8-38zM98 40q20 6 16 34-4 14-14 18 2-24-8-38z" fill="${K}"/>`, top: bangs + tie(24, 42) + tie(96, 42) },
    { back: `<path d="M25 48q-10 40-2 60h74q8-20-2-60z" fill="${K}"/>`, top: bangs + `<path d="M78 22l-12-7v14zM78 22l12-7v14z" fill="${P}"/>`, front: locks },
  ];
  const boy = [
    `<path d="M29 48q-2-29 31-29t31 29q-3-7-8-10-23-6-46 0-5 3-8 10z" fill="${K}"/>`,
    `<path d="M28 50q-4-33 32-33t32 33l-7-13q-24 1-36-9-7 9-21 22z" fill="${K}"/>`,
    `<path d="M28 48l-3-15 9 2-1-14 13 6 6-15 11 11 11-9 4 13 13-4-2 13 6 2-3 11-8-10-10 4-12-5-12 6-12-5z" fill="${K}"/>`,
    `<path d="M28 53q-5-36 32-36t32 36q-4-13-13-18-13-3-19-10-6 7-19 10-9 5-13 18z" fill="${K}"/>`,
    `<path d="M29 48q-6-10 0-19 9-20 38-17 28 2 24 36l-6-11q-26 0-38-7-9 5-18 18z" fill="${K}"/>`,
    `<path d="M28 51q-5-32 32-33 37 1 32 33-5-5-7-13-11 6-25 3-6 6-14 3-9 2-18 7z" fill="${K}"/><path d="M52 19q-2-10-10-10M64 18q4-9 12-7"/>`,
    `<path d="M28 48q-8-7-1-15-3-10 8-13 3-10 14-7 8-8 17-1 11-4 15 5 11 2 9 13 8 9 2 18-5-6-9-9-8 4-13-1-8 5-15 0-8 5-14 1-7 3-13 9z" fill="${K}"/>`,
    `<path d="M28 51q-4-33 32-33t32 33l-7-9H35z" fill="${K}"/>`,
  ];
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${K}" stroke="none"/>`;
  const faces = {
    blank: dot(47, 58) + dot(73, 58) + `<path d="M54 72h12"/>`,
    smile: dot(47, 58) + dot(73, 58) + `<path d="M51 69q9 9 18 0"/>`,
    grin: `<path d="M43 59q4-6 8 0M69 59q4-6 8 0"/><path d="M49 67h22q-2 12-11 12t-11-12z" fill="${W}"/>`,
    smirk: `<path d="M42 57h10M68 57h10"/>` + dot(49, 60) + dot(75, 60) + `<path d="M55 72q8 1 13-5"/>`,
    sleep: `<path d="M42 58q5 5 10 0M68 58q5 5 10 0"/><path d="M56 72q4 4 8 0"/>`,
    focus: `<path d="M41 50l11 3M79 50l-11 3"/>` + dot(47, 59) + dot(73, 59) + `<path d="M55 73h10"/>`,
    tired: `<path d="M42 57h10M68 57h10"/>` + dot(47, 60) + dot(73, 60) + `<path d="M42 66q5 3 10 0M68 66q5 3 10 0" stroke="${P}" stroke-width="2"/><path d="M55 75q5-3 10 0"/>`,
    sad: dot(47, 60) + dot(73, 60) + `<path d="M41 53l9-3M79 53l-9-3M52 75q8-7 16 0"/><path d="M78 65q5 7 0 9t0-9z" fill="#bcd9ff" stroke-width="2"/>`,
    cry: `<path d="M42 58q5-5 10 0M68 58q5-5 10 0M50 77q10-10 20 0z"/><path d="M45 62v18M75 62v18" stroke="#8fbcf5" stroke-width="5"/>`,
  };
  const props = {
    none: '',
    book: `<g transform="translate(78 88) rotate(8)"><rect width="30" height="24" rx="2" fill="${P}"/><path d="M6 8h16M6 14h11" stroke="${W}"/></g>`,
    pillow: `<path d="M74 92q18-8 36 0q5 12 0 24q-18 6-36 0q-5-12 0-24z" fill="${W}"/><path d="M84 104h14" stroke="${P}"/>`,
    phone: `<g transform="translate(86 80) rotate(12)"><rect width="18" height="31" rx="4" fill="${Bl}"/><path d="M6 25h6" stroke="${W}"/></g>`,
    badge: `<path d="M52 92l8 16 8-16" stroke="${P}"/><rect x="50" y="106" width="20" height="15" rx="2" fill="${Y}"/><path d="M55 113h10" stroke-width="2"/>`,
    noodle: `<path d="M76 98h34l-5 22H81z" fill="${P}"/><path d="M80 98q3-10 8-2q4-10 9-1q5-7 9 3" fill="${Y}"/><path d="M96 92l12-20M101 93l12-18"/>`,
    tea: `<path d="M82 92h22l-4 30H86z" fill="${L}"/><path d="M79 91h28M94 91l5-16"/><g fill="${K}" stroke="none"><circle cx="89" cy="115" r="2.6"/><circle cx="96" cy="116" r="2.6"/><circle cx="92" cy="109" r="2.6"/></g>`,
    cap: '',
  };
  H.HAIRS = 8;
  /* look: sex 'm' 男生 / 'f' 女生，hair 0–7，glasses，prop，cap */
  H.avatar = function (look = {}, face, label) {
    const m = look.sex === 'm', h = (look.hair || 0) % 8, g = girl[h];
    const glasses = look.glasses === 1 ? `<circle cx="47" cy="59" r="9"/><circle cx="73" cy="59" r="9"/><path d="M56 58h8"/>`
      : look.glasses === 2 ? `<path d="M36 53h48" stroke-width="4"/><path d="M38 54h18q0 13-9 13t-9-13zM64 54h18q0 13-9 13t-9-13z" fill="${K}"/>` : '';
    const cap = look.cap ? `<path d="M22 26L60 10l38 16-38 16z" fill="${K}"/><path d="M94 27v20" stroke="${Y}" stroke-width="4"/><circle cx="94" cy="49" r="4" fill="${Y}" stroke="none"/>` : '';
    const f = face || look.face || 'blank';
    const body = m
      ? `<path d="M13 126q0-29 31-33h32q31 4 31 33z" fill="${W}"/><path d="M46 93l14 11 14-11" fill="${W}"/><path d="M60 104l-5 5 3 4-4 13h12l-4-13 3-4z" fill="${Bl}"/>`
      : `<path d="M23 126q0-28 24-32h26q24 4 24 32z" fill="${W}"/><path d="M60 104l-13-8v15zM60 104l13-8v15z" fill="${P}"/>`;
    const head = m
      ? `<circle cx="29" cy="60" r="6" fill="${S}"/><circle cx="91" cy="60" r="6" fill="${S}"/><path d="M29 50q0-26 31-26t31 26v12q0 27-31 27T29 62z" fill="${S}"/>`
      : `<ellipse cx="60" cy="56" rx="31" ry="32" fill="${S}"/>`;
    const brows = m && !['focus', 'sad', 'cry'].includes(f) ? `<path d="M41 49h11M68 49h11" stroke-width="4.5"/>` : '';
    const lash = m || look.glasses || ['sleep', 'cry', 'grin'].includes(f) ? '' : ['smirk', 'tired', 'focus'].includes(f) ? `<path d="M42 57l-3-3M78 57l3-3" stroke-width="2.4"/>`
      : `<path d="M39 53q2 3 3 3 4-6 10-2M81 53q-2 3-3 3-4-6-10-2" stroke-width="2.4"/>`;
    return svg('0 0 120 126', (m ? '' : g.back) + body +
      `<path d="M52 82v12q8 7 16 0V82z" fill="${S}"/>` + head +
      `<path d="M37 69h6M77 69h6" stroke="${P}" stroke-width="4" opacity="${m ? '.3' : '.65'}"/>` +
      (faces[f] || faces.blank) + brows + lash + glasses + (m ? boy[h] : g.top + (g.front || '')) + (props[look.prop] || '') + cap, label);
  };

  const A = {
    gate: `<path d="M14 88V26h72v62" fill="${W}"/><path d="M14 26l36-14 36 14" fill="${P}"/><path d="M8 88h84"/><g fill="${L}"><path d="M24 36h12v10H24zM44 36h12v10H44zM64 36h12v10H64zM24 54h12v10H24zM64 54h12v10H64z"/></g><path d="M42 88V58h16v30" fill="${Y}"/>`,
    badge: `<path d="M34 8l16 30L66 8" stroke="${P}" stroke-width="6"/><rect x="20" y="36" width="60" height="50" rx="5" fill="${W}"/><circle cx="38" cy="56" r="8" fill="${Y}"/><path d="M54 52h16M54 62h12M28 76h42"/>`,
    camel: `<path d="M20 88V60q-4-8 0-14 4-18 13-18 8 0 10 14 4-20 13-20 9 0 12 22 6-2 7-12V22q-1-9 9-10l3-5 4 6q8 1 9 9-1 7-10 7l-3 1v14q-1 16-15 22v22" fill="${Y}"/><path d="M30 88V66M62 88V68M20 56q-8 4-8 14"/>${dot(84, 19)}<path d="M34 42q9 8 24 0l5 16H31z" fill="${P}"/><path d="M96 27q4 6-2 12" stroke="${Bl}"/>`,
    alpaca: `<path d="M30 88V66q-10-4-8-16q14-8 28-2V26q-2-12 10-14l3-7 5 7 5-6 1 9q9 2 8 11q-2 7-12 6v34q0 10-6 12v10" fill="${W}"/><path d="M42 88V70M56 70v18"/>${dot(70, 22)}<path d="M50 40q10 6 20 0" stroke="${P}" stroke-width="7"/><path d="M84 30l8 3M83 36l6 6" stroke="${Bl}"/>`,
    exam: `<rect x="18" y="8" width="58" height="80" rx="2" fill="${W}"/><path d="M28 22h30" stroke="${P}"/><g stroke="${P}" stroke-width="2"><circle cx="32" cy="38" r="5"/><circle cx="47" cy="38" r="5" fill="${K}" stroke="${K}"/><circle cx="62" cy="38" r="5"/><circle cx="32" cy="55" r="5" fill="${K}" stroke="${K}"/><circle cx="47" cy="55" r="5"/><circle cx="62" cy="55" r="5"/><circle cx="32" cy="72" r="5"/><circle cx="47" cy="72" r="5"/></g><path d="M62 82l24-34 8 6-24 33-10 4z" fill="${Y}"/>`,
    sun: `<circle cx="58" cy="34" r="15" fill="${Y}"/><path d="M58 8v5M84 34h5M77 15l-4 4M39 15l4 4M32 34h-5"/><path d="M6 88q22-34 44-12q18-22 44 12z" fill="${L}"/><path d="M20 74q10 4 16-2" stroke="${P}"/>`,
    book: `<path d="M50 26q-18-12-40-6v58q22-6 40 6q18-12 40-6V20q-22-6-40 6z" fill="${W}"/><path d="M50 26v58"/><path d="M20 34q12-2 20 3M20 48q12-2 20 3M60 37q8-5 20-3" stroke="${P}"/><path d="M74 14v26l6-6 6 6V16" fill="${Y}"/>`,
    booth: `<path d="M12 40h76l-8-24H20z" fill="${W}"/><path d="M34 16l-4 24h14l2-24zM56 16l2 24h14l-6-24z" fill="${P}"/><path d="M18 40v48M82 40v48"/><path d="M10 62h80v20H10z" fill="${Y}"/><path d="M34 62q0-12 8-12t8 12M56 62V50h10v12" fill="${W}"/>`,
    letter: `<path d="M10 24h80v54H10z" fill="${W}"/><path d="M10 24l40 32 40-32"/><circle cx="80" cy="24" r="12" fill="${P}"/><path d="M80 18v7M80 30v0" stroke="${W}"/>`,
    list: `<rect x="16" y="14" width="66" height="74" rx="3" fill="${W}"/><path d="M36 14q0-8 13-8t13 8v6H36z" fill="${Y}"/><path d="M42 36h30M42 52h30M42 68h20"/><path d="M24 36l4 4 7-8M24 52l4 4 7-8" stroke="${P}"/><circle cx="29" cy="68" r="4"/>`,
    cap: `<path d="M50 20l44 20-44 20L6 40z" fill="${K}"/><path d="M26 52v20q24 14 48 0V52" fill="${L}"/><path d="M86 44v26" stroke="${P}" stroke-width="4"/><circle cx="86" cy="74" r="5" fill="${Y}"/>`,
    pin: `<path d="M50 88q-28-34-28-50a28 28 0 0156 0q0 16-28 50z" fill="${P}"/><circle cx="50" cy="38" r="12" fill="${W}"/>${dot(46, 37)}${dot(54, 37)}<path d="M46 43q4 3 8 0" stroke-width="2"/><path d="M14 84h10M76 84h10M8 74h6M86 74h6"/>`,
    bag: `<path d="M20 36h60l6 52H14z" fill="${Y}"/><path d="M36 36q0-22 14-22t14 22"/><path d="M42 54q2-8 9-7q8 1 7 8q-1 5-7 7v5M51 76v0" stroke="${P}" stroke-width="5"/>`,
    chat: `<path d="M10 16h54v34H32L20 62V50H10z" fill="${W}"/><path d="M92 44H46v30h26l12 12V74h8z" fill="${L}"/><path d="M22 28h30M22 38h18"/><path d="M58 59h0M69 59h0M80 59h0" stroke-width="6"/>`,
    mic: `<rect x="37" y="8" width="26" height="44" rx="13" fill="${P}"/><path d="M26 38q0 26 24 26t24-26M50 64v20M34 86h32"/><path d="M42 24h16M42 34h16" stroke="${W}"/><path d="M82 14v18M82 14l10-3v16" stroke="${Bl}"/><circle cx="79" cy="33" r="3.5" fill="${Bl}" stroke="${Bl}"/>`,
    moon: `<path d="M8 12h84v76H8z" fill="${K}"/><path d="M60 22a24 24 0 100 44a28 28 0 010-44z" fill="${Y}" stroke="${Y}"/><path d="M24 30h0M34 52h0M78 34h0M74 68h0M20 72h0" stroke="${W}" stroke-width="5"/>`,
    door: `<rect x="26" y="8" width="48" height="80" fill="${L}"/><path d="M12 88h76"/><circle cx="64" cy="50" r="3" fill="${K}"/><rect x="38" y="20" width="24" height="14" fill="${W}"/><path d="M20 82l18-4 4 12-18 4z" fill="${Y}"/>`,
    rice: `<path d="M12 48h76q-2 34-26 38H38Q14 82 12 48z" fill="${P}"/><path d="M16 48q8-24 34-24t34 24z" fill="${W}"/><path d="M26 40q12-12 26-9q4 8-4 13q-14 4-22-4z" fill="#8a4b32"/><circle cx="65" cy="38" r="9" fill="${W}"/><circle cx="65" cy="38" r="4" fill="${Y}" stroke="${Y}"/><path d="M34 16q-4-5 0-10M48 14q-4-5 0-10M62 16q-4-5 0-10" stroke-width="2"/>`,
    bus: `<rect x="8" y="24" width="84" height="50" rx="7" fill="${Y}"/><path d="M16 34h18v16H16zM40 34h18v16H40zM64 34h20v24H64z" fill="${W}"/><path d="M8 62h52" stroke="${P}"/><circle cx="28" cy="76" r="9" fill="${K}"/><circle cx="72" cy="76" r="9" fill="${K}"/>`,
    printer: `<path d="M28 8h44v28H28z" fill="${W}"/><rect x="10" y="34" width="80" height="36" rx="5" fill="${L}"/><path d="M26 58h48v30H26z" fill="${W}"/>${dot(36, 46)}${dot(48, 46)}<path d="M37 53q5-4 10 0" stroke-width="2"/><circle cx="78" cy="45" r="4" fill="${P}" stroke="${P}"/><path d="M36 70h28M36 79h16"/>`,
    ghost: `<path d="M22 88V44a28 30 0 0156 0v44l-10-8-9 8-9-8-9 8-9-8z" fill="${W}"/>${dot(41, 44)}${dot(59, 44)}<ellipse cx="50" cy="57" rx="5" ry="7" fill="${K}"/><path d="M34 26l12-16 12 12" stroke="${P}"/>`,
    assassin: `<path d="M50 8q-26 6-30 80h60Q76 14 50 8z" fill="${K}"/><path d="M34 40q16-14 32 0q-2 18-16 18T34 40z" fill="${S}"/><path d="M40 41l7 3M60 41l-7 3"/><path d="M76 66l18-34" stroke="#9aa0ad" stroke-width="6"/><path d="M70 60l12 7" stroke="${P}" stroke-width="5"/><path d="M42 84V70h10M42 77h8" stroke="${P}" stroke-width="4"/>`,
    tea: `<path d="M28 28h44l-6 60H34z" fill="${L}"/><path d="M22 27h56M54 27l8-21" stroke-width="4"/><g fill="${K}" stroke="none"><circle cx="42" cy="78" r="5"/><circle cx="54" cy="80" r="5"/><circle cx="48" cy="68" r="5"/><circle cx="60" cy="70" r="5"/></g>`,
  };
  H.icon = (k) => (A[k] ? svg('0 0 100 96', A[k]) : '');
  H.icons = A;
})(typeof window === 'undefined' ? globalThis : window);
