/* Auskommen - header menu and the five extra tools.
   Elterngeld: BEEG §§ 2, 2a, 4a. Severance: § 34 EStG. Mini/midi: SGB IV § 20, DRV 2026.
   Contracts: § 309 Nr. 9 BGB. Every figure carries its source; nothing promises an amount. */
(function () {
  'use strict';
  var G = window.GeldCore;
  var I = window.AUSKOMMEN_T2 || {};

  function t(lang, k) {
    var p = I[lang] || I.en;
    if (p && p[k] !== undefined) return p[k];
    return (I.en && I.en[k]) || k;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(lang, v, dec) {
    if (dec === undefined) dec = 2;
    return (Number(v) || 0).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US',
      { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function pct(lang, v, dec) {
    return num(lang, v, dec === undefined ? 1 : dec) + '\u00a0%';
  }
  function eur(lang, v) { return num(lang, v) + '\u00a0\u20ac'; }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function addDaysISO(iso, days) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function addMonthsISO(iso, months) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1 + months, p[2]);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function daysBetween(a, b) {
    return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
  }
  function dateLabel(lang, iso) {
    if (!iso) return '';
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return d.toLocaleDateString(lang === 'de' ? 'de-DE' : (lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB'),
      { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function salaryOpts(state) {
    var s = state.salary || {};
    return {
      steuerklasse: Number(s.stkl) || 1,
      bundesland: s.land || 'NW',
      kirche: !!s.kirche,
      children: Number(s.kids) || 0,
      childrenUnder25: Number(s.kids) || 0,
      zusatzbeitrag: (Number(s.zusatz) || 0) / 100
    };
  }

  /* ---------------- menu ---------------- */

  function menuItem(lang, screen, icon, label, tag) {
    return '<button class="toolcard" data-go="' + screen + '">' +
      '<span class="ticon">' + icon + '</span>' +
      '<span class="tbody"><span class="tname">' + esc(label) + '</span>' +
      (tag ? '<span class="ttag">' + esc(tag) + '</span>' : '') + '</span>' +
      '<span class="chev">\u203a</span></button>';
  }

  function renderMenu(ctx) {
    var lang = ctx.lang;
    var nav = window.AUSKOMMEN_NAV || {};
    function n(k) { return (nav[lang] && nav[lang][k]) || (nav.en && nav.en[k]) || k; }
    var glyph = { salary: '\u20ac', spend: '\u25a4', overview: '\u25a6', tools: '\u2699', law: '\u2696',
      nebenkosten: '\u00a7', pension: '\u20ac', tax: '\u00a7\u20ac', elterngeld: '\u263a',
      wunsch: '\u2197', abfindung: '\u2193', minijob: '\u00bd', vertraege: '\u23f1' };
    var core = ['salary', 'spend', 'overview'].map(function (s) {
      return menuItem(lang, s, glyph[s], n('nav.' + s), '');
    }).join('');
    var tools = [
      ['tools', 'tools'],
      ['nebenkosten', 'nbName'], ['pension', 'rvName'], ['tax', 'taxName'],
      ['elterngeld', 'elName'], ['wunsch', 'wnName'], ['abfindung', 'abName'],
      ['minijob', 'mjName'], ['vertraege', 'ctName']
    ].map(function (row) {
      var label = n('nav.' + row[0]) !== 'nav.' + row[0] ? n('nav.' + row[0]) : t(lang, row[1]);
      if (row[0] === 'nebenkosten' || row[0] === 'pension' || row[0] === 'tax') {
        label = (window.AUSKOMMEN_MODULES ? window.AUSKOMMEN_MODULES.t(lang, row[1]) : t(lang, row[1]));
      }
      return menuItem(lang, row[0], glyph[row[0]] || '\u00a7', label, '');
    }).join('');
    var law = menuItem(lang, 'law', glyph.law, n('nav.law'), '');

    return '<section class="screen is-active">' +
      '<div class="card" style="margin-top:6px">' +
        '<h2 style="margin-bottom:4px">' + esc(t(lang, 'menu')) + '</h2>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'menuSub')) + '</p>' +
      '</div>' +
      '<h4 class="txgroup">' + esc(t(lang, 'groupNav')) + '</h4>' + core +
      '<h4 class="txgroup">' + esc(t(lang, 'groupTools')) + '</h4>' + tools +
      '<h4 class="txgroup">' + esc(t(lang, 'groupLaw')) + '</h4>' + law +
      '<button class="btn ghost" data-go="' + (ctx.state.tab || 'salary') + '" style="margin:14px 0 24px">' +
        esc(t(lang, 'close')) + '</button>' +
      '</section>';
  }

  /* ---------------- Elterngeld ---------------- */

  function elterngeld(lang, st) {
    var net = Number(st.net) || 0;
    var rate;
    if (net <= 0) rate = 0;
    else if (net < 1000) rate = Math.min(100, 67 + (1000 - net) / 20);
    else if (net <= 1200) rate = 67;
    else rate = Math.max(65, 67 - 0.1 * ((net - 1200) / 2));
    var raw = net * rate / 100;
    var amount = Math.max(300, Math.min(1800, raw));
    var bonus = st.sib ? Math.max(75, amount * 0.1) : 0;
    var base = amount + bonus;
    var plus = Math.max(150, Math.min(900, amount / 2));
    var plusBonus = st.sib ? Math.max(37.5, bonus / 2) : 0;
    return { rate: rate, raw: raw, amount: amount, bonus: bonus, base: base, plus: plus, plusBonus: plusBonus };
  }

  function renderElterngeld(ctx) {
    var lang = ctx.lang, st = (ctx.state && ctx.state.el) || {};
    var r = elterngeld(lang, st);
    var plus = !!st.plus;
    var shown = plus ? r.plus : r.amount;
    var shownBonus = plus ? r.plusBonus : r.bonus;
    return '<section class="screen is-active">' +
      '<div class="card" style="margin-top:6px">' +
        '<h2 style="margin-bottom:4px">' + esc(t(lang, 'elName')) + '</h2>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'elSub')) + '</p>' +
        '<label class="field"><span>' + esc(t(lang, 'elNet')) + '</span>' +
          '<input id="elNet" data-t2="el.net" type="number" inputmode="decimal" step="10" min="0" value="' + esc(st.net || '') + '"></label>' +
        '<label class="chk"><input type="checkbox" data-t2="el.sib"' + (st.sib ? ' checked' : '') + '> ' + esc(t(lang, 'elSib')) + '</label>' +
        '<label class="chk"><input type="checkbox" data-t2="el.plus"' + (plus ? ' checked' : '') + '> ' + esc(t(lang, 'elPlus')) + '</label>' +
      '</div>' +
      '<div class="card">' +
        '<div class="bigamt"><span class="lbl">' + esc(plus ? 'ElterngeldPlus' : t(lang, 'elBase')) + '</span>' +
          '<strong>' + esc(eur(lang, shown + shownBonus)) + '</strong>' +
          '<span class="sub">' + esc(t(lang, 'elAmount')) + '</span></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'elRate')) + '</span><b>' + esc(pct(lang, r.rate)) + '</b></div>' +
        (shownBonus > 0 ? '<div class="txkv"><span>' + esc(t(lang, 'elBonus')) + '</span><b>' + esc(eur(lang, shownBonus)) + '</b></div>' : '') +
        '<div class="txkv"><span>' + esc(t(lang, 'elMin')) + '</span><b>' +
          esc(plus ? '150 \u2013 900 \u20ac' : '300 \u2013 1.800 \u20ac') + '</b></div>' +
      '</div>' +
      '<div class="card">' +
        '<h3>' + esc(t(lang, 'elCalc')) + '</h3>' +
        '<div class="formula">' + esc(eur(lang, Number(st.net) || 0)) + ' \u00d7 ' + esc(pct(lang, r.rate)) +
          ' = ' + esc(eur(lang, r.raw)) + '</div>' +
        '<p class="hint">' + esc(t(lang, plus ? 'elMinPlus' : 'elMinBase')) + '</p>' +
        '<a class="txsrc" href="https://www.gesetze-im-internet.de/beeg/__2.html" target="_blank" rel="noopener">\u00a7 2 BEEG \u2197</a> ' +
        '<a class="txsrc" href="https://www.gesetze-im-internet.de/beeg/__4a.html" target="_blank" rel="noopener">\u00a7 4a BEEG \u2197</a>' +
      '</div>' +
      '<div class="card">' +
        '<h3>' + esc(t(lang, 'elLimit')) + '</h3>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'elLimitTxt')) + '</p>' +
        '<p class="txlegal">' + esc(t(lang, 'elNote')) + '</p>' +
      '</div>' +
      '</section>';
  }

  /* ---------------- Wunsch-Netto ---------------- */

  function wunschNetto(state, target) {
    var lo = 0, hi = 30000, mid, best = 0, bestDiff = 1e9;
    for (var i = 0; i < 60; i++) {
      mid = (lo + hi) / 2;
      var r = G.computeSalary(Object.assign({ grossMonthly: mid }, salaryOpts(state)));
      var d = r.monthly.net - target;
      if (Math.abs(d) < bestDiff) { bestDiff = Math.abs(d); best = mid; }
      if (d < 0) lo = mid; else hi = mid;
    }
    return Math.round(best);
  }

  function renderWunsch(ctx) {
    var lang = ctx.lang, state = ctx.state || {};
    var st = state.wn || {};
    var target = Number(st.target) || 0;
    var gross = target > 0 ? wunschNetto(state, target) : 0;
    var check = gross > 0 ? G.computeSalary(Object.assign({ grossMonthly: gross }, salaryOpts(state))) : null;
    return '<section class="screen is-active">' +
      '<div class="card" style="margin-top:6px">' +
        '<h2 style="margin-bottom:4px">' + esc(t(lang, 'wnName')) + '</h2>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'wnSub')) + '</p>' +
        '<label class="field"><span>' + esc(t(lang, 'wnTarget')) + '</span>' +
          '<input data-t2="wn.target" type="number" inputmode="decimal" step="50" min="0" value="' + esc(st.target || '') + '"></label>' +
      '</div>' +
      '<div class="card">' +
        '<div class="bigamt"><span class="lbl">' + esc(t(lang, 'wnGross')) + '</span>' +
          '<strong>' + esc(eur(lang, gross)) + '</strong>' +
          (check ? '<span class="sub">' + esc(t(lang, 'wnTarget')) + ': ' + esc(eur(lang, check.monthly.net)) + '</span>' : '') +
        '</div>' +
        (check ? '<div class="txkv"><span>' + esc(t(lang, 'lblTax')) + '</span><b>' + esc(eur(lang, check.monthly.lohnsteuer)) + '</b></div>' +
          '<div class="txkv"><span>' + esc(t(lang, 'lblSV')) + '</span><b>' + esc(eur(lang, check.monthly.socialTotal)) + '</b></div>' +
          '<div class="txkv"><span>' + esc(t(lang, 'lblNet')) + '</span><b>' + esc(eur(lang, check.monthly.net)) + '</b></div>' : '') +
      '</div>' +
      '<div class="card"><p class="txlegal">' + esc(t(lang, 'wnNote')) + '</p>' +
        '<a class="txsrc" href="https://www.gesetze-im-internet.de/estg/__32a.html" target="_blank" rel="noopener">\u00a7 32a EStG \u2197</a></div>' +
      '</section>';
  }

  /* ---------------- Abfindung ---------------- */

  function abfindung(state, amount, annualGross) {
    var opts = salaryOpts(state);
    var split = Number(opts.steuerklasse) === 3;
    var f = split ? G.tariffSplitting : G.tariff;
    var base = G.lohnsteuerJahr(annualGross, opts);
    var zve = base.zvjb;
    var L0 = base.jahresLohnsteuer;
    var taxNo = f(Math.floor(zve + amount));
    var taxFifth = L0 + 5 * (f(Math.floor(zve + amount / 5)) - L0);
    return {
      zve: zve, L0: L0, taxNo: taxNo, taxFifth: taxFifth,
      saving: taxNo - taxFifth, fifthBase: f(Math.floor(zve + amount / 5))
    };
  }

  function renderAbfindung(ctx) {
    var lang = ctx.lang, state = ctx.state || {};
    var st = state.ab || {};
    var amount = Number(st.amount) || 0;
    var annual = Number(st.salary) || (Number((state.salary || {}).gross) || 0) * 12;
    var r = amount > 0 && annual > 0 ? abfindung(state, amount, annual) : null;
    return '<section class="screen is-active">' +
      '<div class="card" style="margin-top:6px">' +
        '<h2 style="margin-bottom:4px">' + esc(t(lang, 'abName')) + '</h2>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'abSub')) + '</p>' +
        '<label class="field"><span>' + esc(t(lang, 'abAmount')) + '</span>' +
          '<input data-t2="ab.amount" type="number" inputmode="decimal" step="500" min="0" value="' + esc(st.amount || '') + '"></label>' +
        '<label class="field"><span>' + esc(t(lang, 'abSalary')) + '</span>' +
          '<input data-t2="ab.salary" type="number" inputmode="decimal" step="1000" min="0" value="' + esc(st.salary || '') + '"></label>' +
      '</div>' +
      (r ? '<div class="card">' +
        '<div class="txkv"><span>' + esc(t(lang, 'abWithout')) + '</span><b>' + esc(eur(lang, r.taxNo)) + '</b></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'abWith')) + '</span><b>' + esc(eur(lang, r.taxFifth)) + '</b></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'abSave')) + '</span><b>' + esc(eur(lang, r.saving)) + '</b></div>' +
        '<h3 style="margin-top:14px">' + esc(t(lang, 'abCalc')) + '</h3>' +
        '<div class="formula">' + esc(t(lang, 'abZve')) + ' ' + esc(eur(lang, r.zve)) + '<br>' +
          esc(t(lang, 'abTaxOn')) + ' ' + esc(eur(lang, r.L0)) + '<br>' +
          esc(t(lang, 'abPlusFifth')) + ': ' + esc(eur(lang, amount / 5)) + ' \u2192 ' + esc(eur(lang, r.fifthBase)) + '<br>' +
          esc(t(lang, 'abDiff')) + ' ' + esc(eur(lang, r.fifthBase - r.L0)) + ' \u00d7 5 = ' + esc(eur(lang, r.taxFifth - r.L0)) + '</div>' +
        '<a class="txsrc" href="https://www.gesetze-im-internet.de/estg/__34.html" target="_blank" rel="noopener">\u00a7 34 EStG \u2197</a>' +
      '</div>' : '') +
      '<div class="card"><h3>' + esc(t(lang, 'abLimit')) + '</h3>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'abLimitTxt')) + '</p></div>' +
      '</section>';
  }

  /* ---------------- Minijob / Midijob ---------------- */

  var MINI = 603, MIDI_LOW = 603.01, MIDI_HIGH = 2000;

  function midijob(gross) {
    var r = G.computeSalary({ grossMonthly: gross, steuerklasse: 1, bundesland: 'NW', kirche: false, children: 0, childrenUnder25: 0, zusatzbeitrag: 0.029 });
    var factor = 1 - (MIDI_HIGH - gross) / (MIDI_HIGH - MIDI_LOW);
    factor = Math.max(0, Math.min(1, factor));
    var svFull = r.monthly.socialTotal;
    var sv = svFull * factor;
    var tax = r.monthly.lohnsteuer + r.monthly.soli;
    return { factor: factor, sv: sv, svFull: svFull, tax: tax, net: gross - sv - tax };
  }

  function renderMinijob(ctx) {
    var lang = ctx.lang, state = ctx.state || {};
    var st = state.mj || {};
    var gross = Number(st.gross) || 0;
    var zone, body;
    if (gross <= 0) { zone = ''; body = ''; }
    else if (gross <= MINI) {
      zone = t(lang, 'mjZoneMini');
      var rvOpt = gross * 0.036;
      body = '<div class="txkv"><span>' + esc(t(lang, 'mjTake')) + '</span><b>' + esc(eur(lang, gross)) + '</b></div>' +
        '<p class="hint">' + esc(t(lang, 'mjMiniNote').split('{x}').join(eur(lang, rvOpt))) + '</p>';
    } else if (gross <= MIDI_HIGH) {
      var m = midijob(gross);
      zone = t(lang, 'mjZoneMid');
      body = '<div class="txkv"><span>' + esc(t(lang, 'mjFactor')) + '</span><b>' + esc(pct(lang, m.factor * 100)) + '</b></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'lblSV')) + '</span><b>' + esc(eur(lang, m.sv)) + '</b></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'lblTax')) + '</span><b>' + esc(eur(lang, m.tax)) + '</b></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'mjTake')) + '</span><b>' + esc(eur(lang, m.net)) + '</b></div>';
    } else {
      var n = G.computeSalary({ grossMonthly: gross, steuerklasse: 1, bundesland: 'NW', kirche: false, children: 0, childrenUnder25: 0, zusatzbeitrag: 0.029 });
      zone = t(lang, 'mjZoneNorm');
      body = '<div class="txkv"><span>' + esc(t(lang, 'lblSV')) + '</span><b>' + esc(eur(lang, n.monthly.socialTotal)) + '</b></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'lblTax')) + '</span><b>' + esc(eur(lang, n.monthly.lohnsteuer)) + '</b></div>' +
        '<div class="txkv"><span>' + esc(t(lang, 'mjTake')) + '</span><b>' + esc(eur(lang, n.monthly.net)) + '</b></div>';
    }
    return '<section class="screen is-active">' +
      '<div class="card" style="margin-top:6px">' +
        '<h2 style="margin-bottom:4px">' + esc(t(lang, 'mjName')) + '</h2>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'mjSub')) + '</p>' +
        '<label class="field"><span>' + esc(t(lang, 'mjGross')) + '</span>' +
          '<input data-t2="mj.gross" type="number" inputmode="decimal" step="50" min="0" value="' + esc(st.gross || '') + '"></label>' +
      '</div>' +
      (zone ? '<div class="card"><div class="bigamt"><span class="lbl">' + esc(zone) + '</span>' +
        '<span class="sub" dir="ltr">603 \u20ac \u00b7 603,01\u20132.000 \u20ac \u00b7 2.000+ \u20ac</span></div>' + body + '</div>' : '') +
      '<div class="card"><p class="txlegal">' + esc(t(lang, 'mjNote')) + '</p>' +
        '<a class="txsrc" href="https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Presse/Meldungen/2026/260223-minijob-midijob-verdienstgrenzen-steigen" target="_blank" rel="noopener">Deutsche Rentenversicherung 2026 \u2197</a></div>' +
      '</section>';
  }

  /* ---------------- Vertragsfristen ---------------- */

  function nextDeadline(c) {
    var start = c.start, months = Number(c.months) || 12, noticeDays = Math.round((Number(c.notice) || 4) * 7);
    var today = todayISO();
    if (!c.auto) {
      var end = addMonthsISO(start, months);
      return addDaysISO(end, -noticeDays);
    }
    for (var k = 1; k <= 40; k++) {
      var end2 = addMonthsISO(start, months * k);
      var dl = addDaysISO(end2, -noticeDays);
      if (daysBetween(today, dl) >= 0) return dl;
    }
    return '';
  }

  function renderVertraege(ctx) {
    var lang = ctx.lang, state = ctx.state || {};
    var list = state.ct || [];
    var today = todayISO();
    var rows = list.map(function (c) {
      var dl = nextDeadline(c);
      var left = dl ? daysBetween(today, dl) : null;
      return '<div class="ctrow">' +
        '<div class="ctmain"><b>' + esc(c.name || '—') + '</b>' +
        '<span>' + esc(t(lang, 'ctNext')) + ': ' + esc(dateLabel(lang, dl)) + '</span></div>' +
        '<div class="ctbadge">' + (left !== null ? left + ' ' + esc(t(lang, 'ctDays')) : '—') + '</div>' +
        '<button class="ctdel" data-ctdel="' + esc(c.id) + '" aria-label="' + esc(t(lang, 'ctDel')) + '">\u00d7</button>' +
        '</div>';
    }).join('');
    return '<section class="screen is-active">' +
      '<div class="card" style="margin-top:6px">' +
        '<h2 style="margin-bottom:4px">' + esc(t(lang, 'ctName')) + '</h2>' +
        '<p class="hint" style="margin-top:0">' + esc(t(lang, 'ctSub')) + '</p>' +
        '<div class="grid2">' +
          '<label class="field"><span>' + esc(t(lang, 'ctStart')) + '</span><input id="ctStart" type="date" value="' + today + '"></label>' +
          '<label class="field"><span>' + esc(t(lang, 'ctMonths')) + '</span><input id="ctMonths" type="number" min="1" step="1" value="12"></label>' +
          '<label class="field"><span>' + esc(t(lang, 'ctNotice')) + '</span><input id="ctNotice" type="number" min="0" step="1" value="4"></label>' +
          '<label class="chk"><input id="ctAuto" type="checkbox" checked> ' + esc(t(lang, 'ctAuto')) + '</label>' +
        '</div>' +
        '<label class="field"><span>' + esc(t(lang, 'ctNameLbl')) + '</span><input id="ctName" type="text" maxlength="40" placeholder="' + esc(t(lang, 'ctNamePh')) + '"></label>' +
        '<button class="btn" id="ctAdd">' + esc(t(lang, 'ctAdd')) + '</button>' +
      '</div>' +
      '<div class="card">' + (rows || '<p class="hint">' + esc(t(lang, 'ctEmpty')) + '</p>') + '</div>' +
      '<div class="card"><p class="hint" style="margin-top:0">' + esc(t(lang, 'ctLaw')) + '</p>' +
        '<a class="txsrc" href="https://www.gesetze-im-internet.de/bgb/__309.html" target="_blank" rel="noopener">\u00a7 309 BGB \u2197</a></div>' +
      '</section>';
  }

  /* ---------------- card on the overview screen ---------------- */

  function deadlineCard(lang, state) {
    var list = (state.ct || []).map(function (c) {
      var dl = nextDeadline(c);
      return { c: c, dl: dl, left: dl ? daysBetween(todayISO(), dl) : null };
    }).filter(function (x) { return x.left !== null && x.left <= 90; })
      .sort(function (a, b) { return a.left - b.left; });
    var body = list.length
      ? list.map(function (x) {
          return '<div class="ctrow"><div class="ctmain"><b>' + esc(x.c.name || '—') + '</b>' +
            '<span>' + esc(dateLabel(lang, x.dl)) + '</span></div>' +
            '<div class="ctbadge">' + x.left + ' ' + esc(t(lang, 'ctDays')) + '</div></div>';
        }).join('')
      : '<p class="hint" style="margin:0">' + esc(t(lang, 'ctNone')) + '</p>';
    return '<div class="card dlcard"><h3>' + esc(t(lang, 'ct90')) + '</h3>' + body + '</div>';
  }

  window.AUSKOMMEN_T2UI = {
    renderMenu: renderMenu,
    renderElterngeld: renderElterngeld,
    renderWunsch: renderWunsch,
    renderAbfindung: renderAbfindung,
    renderMinijob: renderMinijob,
    renderVertraege: renderVertraege,
    deadlineCard: deadlineCard,
    elterngeld: elterngeld,
    abfindung: abfindung,
    nextDeadline: nextDeadline,
    midijob: midijob
  };
})();
