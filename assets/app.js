/* فلوسي / My Money / Mein Geld — UI + i18n + local storage */
(function () {
  'use strict';

  var core = window.GeldCore;
  var STORE = 'flousy.v1';

  /* ------------------------------------------------------------------ */
  /* languages                                                          */
  /* ------------------------------------------------------------------ */

  var T = {
    ar: {
      'app.name': 'فلوسي',
      'app.tag': 'ألمانيا ٢٠٢٦',
      'nav.salary': 'الراتب',
      'nav.spend': 'المصاريف',
      'nav.month': 'الشهر',
      'salary.net': 'الصافي في الشهر',
      'salary.netSub': 'من إجمالي {gross} € في الشهر — {annual} € في السنة',
      'salary.gross': 'المرتب الإجمالي في الشهر (Brutto)',
      'salary.taxclass': 'الشريحة الضريبية (Steuerklasse)',
      'salary.state': 'الولاية (Bundesland)',
      'salary.church': 'ضريبة الكنيسة',
      'salary.churchHint': '٨٪ في بافاريا وبادن-فورتمبيرغ، و٩٪ في باقي الولايات، من ضريبة الدخل.',
      'salary.kids': 'عدد الولاد',
      'salary.kidsHint': 'من الطفل التاني التأمين على الرعاية بيقل ٠٫٢٥ نقطة لكل طفل.',
      'salary.zusatz': 'زيادة التأمين الصحي (Zusatzbeitrag)',
      'salary.zusatzHint': 'المتوسط الرسمي ٢٠٢٦ هو ٢٫٩٪. حط نسبة صندوقك لو مختلفة.',
      'salary.breakdown': 'الخصومات واحدة واحدة',
      'salary.net2': 'الصافي',
      'salary.deducted': 'بيتخصم',
      'salary.pctOfGross': 'من الإجمالي',
      'salary.sources': 'الأرقام دي جاية منين؟',
      'salary.why': 'ليه ممكن يختلف عن قسيمة الراتب؟',
      'salary.whyBody': 'لو عندك بدلات إضافية، أو عربية الشركة، أو تأمين تقاعد من الشغل، أو تأمين صحي خاص، أو إعفاءات مسجلة في مكتب الضرايب — الرقم بيتغير. التطبيق بيحسب الحالة العادية: موظف، تأمين صحي قانوني، من غير إضافات.',
      'salary.source1': 'شرايح الضريبة والحد المعفى: § 32a EStG لسنة ٢٠٢٦.',
      'salary.source2': 'التأمينات: ١٤٫٦٪ صحي + ٢٫٩٪ متوسط الزيادة، ٣٫٦٪ رعاية (+٠٫٦٪ لغير المتزوجين اللي مالهمش ولاد)، ١٨٫٦٪ معاش، ٢٫٦٪ بطالة.',
      'salary.source3': 'سقف التأمين ٢٠٢٦: ٦٩٬٧٥٠ € سنوي للصحي والرعاية، و١٠١٬٤٠٠ € للمعاش والبطالة.',
      'salary.source4': 'ضريبة التضامن: ٥٫٥٪، وإعفاء لحد ٢٠٬٣٥٠ € ضريبة في السنة.',
      'salary.source5': 'اتقارن مع حاسبة وزارة المالية الألمانية في ١٩ حالة، وطلع مطابق للقرش.',
      'tax.lst': 'ضريبة الدخل',
      'tax.lstSub': 'Lohnsteuer — § 39b EStG',
      'tax.soli': 'ضريبة التضامن',
      'tax.soliSub': 'Solidaritätszuschlag — ٥٫٥٪',
      'tax.kist': 'ضريبة الكنيسة',
      'tax.kistSub': 'Kirchensteuer — {rate}',
      'tax.kv': 'التأمين الصحي',
      'tax.kvSub': 'Krankenversicherung — {rate}',
      'tax.pv': 'التأمين على الرعاية',
      'tax.pvSub': 'Pflegeversicherung — {rate}',
      'tax.rv': 'تأمين المعاش',
      'tax.rvSub': 'Rentenversicherung — {rate}',
      'tax.av': 'تأمين البطالة',
      'tax.avSub': 'Arbeitslosenversicherung — {rate}',
      'warn.minijob': 'المرتب ده في حدود الـMinijob (٦٠٣ € في الشهر). في الحالة دي مش بتدفع تأمينات ولا ضريبة، والتطبيق مش بيحسبها.',
      'warn.uebergang': 'المرتب بين ٦٠٣ و٢٠٠٠ € بيدخل في Übergangsbereich، والتأمينات بتتقل شوية على الموظف. الصافي الحقيقي بيبقى أعلى شوية من الرقم اللي فوق.',
      'warn.bbg': 'الجزء اللي فوق ٥٬٨١٢٫٥٠ € في الشهر مش عليه تأمين صحي ورعاية، واللي فوق ٨٬٤٥٠ € مش عليه معاش وبطالة.',
      'spend.spent': 'صرفت الشهر ده',
      'spend.allowance': 'مسموحلك في اليوم {day} € — باقي النهارده {left} €',
      'spend.add': 'سجّل مصروف',
      'spend.amount': 'المبلغ',
      'spend.what': 'صرفت في إيه؟ (اختياري)',
      'spend.placeholder': 'مثال: عيش وجبنة',
      'spend.button': 'ضيف المصروف',
      'spend.today': 'مصاريف النهارده',
      'spend.month': 'كل الشهر',
      'spend.empty': 'لسه مفيش حاجة متسجلة.',
      'spend.saved': 'تم. اتسجل {amount} € على {cat}.',
      'spend.needAmount': 'اكتب المبلغ الأول.',
      'spend.privacy': 'البيانات متخزنة على تليفونك بس، مش مرفوعة على أي سيرفر.',
      'month.saved': 'وفرت الشهر ده',
      'month.savedSub': 'من {earned} € دخل — يعني {pct} وفرتهم',
      'month.earned': 'كسبت',
      'month.spent': 'صرفت',
      'month.savedShort': 'وفرت',
      'month.where': 'الفلوس راحت فين',
      'month.fixed': 'مصاريف ثابتة في الشهر',
      'month.fixedHint': 'الإيجار والفواتير اللي بتتدفع مرة واحدة في الشهر.',
      'month.extra': 'دخل إضافي في الشهر (اختياري)',
      'month.extraHint': 'لو عندك شغل تاني أو دخل غير المرتب.',
      'month.incomeLine': 'دخل الشهر: {salary} € من المرتب + {extra} € إضافي',
      'month.good': 'تمام — بتوفر {pct} من دخلك.',
      'month.tight': 'قريب من الصفر. لو المشكلة في المصاريف الثابتة، شوف أكبر بند فوق.',
      'month.over': 'صرفت أكتر من اللي كسبته بـ{amount} €.',
      'month.noIncome': 'لسه محطتش مرتبك في شاشة الراتب.',
      'month.disclaimer': 'التطبيق بيحسب اللي إنت مسجله. مفيش ربط ببنك ولا حساب.',
      'cat.food': 'أكل',
      'cat.transport': 'مواصلات',
      'cat.rent': 'إيجار',
      'cat.bills': 'فواتير',
      'cat.insurance': 'تأمين',
      'cat.other': 'تاني',
      'stkl.1': 'I — عازب',
      'stkl.2': 'II — عازب مع ولاد',
      'stkl.3': 'III — متجوز ودخلك أعلى',
      'stkl.4': 'IV — متجوز ودخلكم زي بعض',
      'stkl.5': 'V — متجوز ودخلك أقل',
      'stkl.6': 'VI — شغل تاني',
      'disc': 'تقدير على قواعد ٢٠٢٦، مش نصيحة ضريبية. الحساب النهائي بيجي من مكتب الضرايب.',
      'install': 'ثبّت التطبيق'
    },

    en: {
      'app.name': 'My Money',
      'app.tag': 'Germany 2026',
      'nav.salary': 'Salary',
      'nav.spend': 'Spending',
      'nav.month': 'Month',
      'salary.net': 'Take-home per month',
      'salary.netSub': 'from {gross} € gross per month — {annual} € a year',
      'salary.gross': 'Gross salary per month',
      'salary.taxclass': 'Tax class',
      'salary.state': 'Federal state',
      'salary.church': 'Church tax',
      'salary.churchHint': '8 % in Bavaria and Baden-Württemberg, 9 % elsewhere, of your income tax.',
      'salary.kids': 'Children',
      'salary.kidsHint': 'From the second child the long-term care rate drops 0.25 points per child.',
      'salary.zusatz': 'Health insurer surcharge',
      'salary.zusatzHint': 'The official 2026 average is 2.9 %. Enter your own insurer rate if it differs.',
      'salary.breakdown': 'Deductions, line by line',
      'salary.net2': 'Take-home',
      'salary.deducted': 'Deducted',
      'salary.pctOfGross': 'of gross',
      'salary.sources': 'Where these figures come from',
      'salary.why': 'Why it can differ from your payslip',
      'salary.whyBody': 'Bonuses, a company car, employer pension contributions, private health insurance or allowances registered with the tax office all change the result. This app calculates the standard case: an employee in statutory health insurance with no extras.',
      'salary.source1': 'Tax brackets and basic allowance: § 32a EStG for 2026.',
      'salary.source2': 'Social insurance: 14.6 % health plus 2.9 % average surcharge, 3.6 % long-term care (+0.6 % if childless), 18.6 % pension, 2.6 % unemployment.',
      'salary.source3': '2026 contribution ceilings: 69,750 € a year for health and care, 101,400 € for pension and unemployment.',
      'salary.source4': 'Solidarity surcharge: 5.5 %, with an exemption up to 20,350 € of income tax a year.',
      'salary.source5': 'Checked against the German finance ministry calculator in 19 cases, matching to the cent.',
      'tax.lst': 'Income tax',
      'tax.lstSub': 'Lohnsteuer — § 39b EStG',
      'tax.soli': 'Solidarity surcharge',
      'tax.soliSub': 'Solidaritätszuschlag — 5.5 %',
      'tax.kist': 'Church tax',
      'tax.kistSub': 'Kirchensteuer — {rate}',
      'tax.kv': 'Health insurance',
      'tax.kvSub': 'Krankenversicherung — {rate}',
      'tax.pv': 'Long-term care',
      'tax.pvSub': 'Pflegeversicherung — {rate}',
      'tax.rv': 'Pension',
      'tax.rvSub': 'Rentenversicherung — {rate}',
      'tax.av': 'Unemployment',
      'tax.avSub': 'Arbeitslosenversicherung — {rate}',
      'warn.minijob': 'This is a Minijob (up to 603 € a month). There are no employee contributions or income tax at that level, and the app does not calculate them.',
      'warn.uebergang': 'Between 603 € and 2,000 € a month the Übergangsbereich applies: your contributions are lower than the standard rate, so the real take-home is a little higher than shown.',
      'warn.bbg': 'Pay above 5,812.50 € a month carries no health or care contributions, and above 8,450 € no pension or unemployment contributions.',
      'spend.spent': 'Spent this month',
      'spend.allowance': 'Daily budget {day} € — {left} € left today',
      'spend.add': 'Add an expense',
      'spend.amount': 'Amount',
      'spend.what': 'What for? (optional)',
      'spend.placeholder': 'e.g. bread and cheese',
      'spend.button': 'Add expense',
      'spend.today': 'Today',
      'spend.month': 'The whole month',
      'spend.empty': 'Nothing added yet.',
      'spend.saved': 'Added {amount} € to {cat}.',
      'spend.needAmount': 'Enter an amount first.',
      'spend.privacy': 'Everything stays on your phone. Nothing is uploaded.',
      'month.saved': 'Saved this month',
      'month.savedSub': 'out of {earned} € income — {pct} kept',
      'month.earned': 'Earned',
      'month.spent': 'Spent',
      'month.savedShort': 'Saved',
      'month.where': 'Where the money went',
      'month.fixed': 'Fixed monthly costs',
      'month.fixedHint': 'Rent and bills that come once a month.',
      'month.extra': 'Extra income per month (optional)',
      'month.extraHint': 'A second job, or income besides your salary.',
      'month.incomeLine': 'This month: {salary} € from salary + {extra} € extra',
      'month.good': 'You are keeping {pct} of your income.',
      'month.tight': 'Close to zero. If the fixed costs are the problem, look at the biggest line above.',
      'month.over': 'You spent {amount} € more than you earned.',
      'month.noIncome': 'Add your salary on the salary screen first.',
      'month.disclaimer': 'The app adds up what you enter. No bank or account is connected.',
      'cat.food': 'Food',
      'cat.transport': 'Transport',
      'cat.rent': 'Rent',
      'cat.bills': 'Bills',
      'cat.insurance': 'Insurance',
      'cat.other': 'Other',
      'stkl.1': 'I — single',
      'stkl.2': 'II — single parent',
      'stkl.3': 'III — married, higher earner',
      'stkl.4': 'IV — married, similar incomes',
      'stkl.5': 'V — married, lower earner',
      'stkl.6': 'VI — second job',
      'disc': 'An estimate under the 2026 rules, not tax advice. Your tax assessment is what counts.',
      'install': 'Install app'
    },

    de: {
      'app.name': 'Mein Geld',
      'app.tag': 'Deutschland 2026',
      'nav.salary': 'Gehalt',
      'nav.spend': 'Ausgaben',
      'nav.month': 'Monat',
      'salary.net': 'Netto im Monat',
      'salary.netSub': 'von {gross} € brutto im Monat — {annual} € im Jahr',
      'salary.gross': 'Bruttogehalt im Monat',
      'salary.taxclass': 'Steuerklasse',
      'salary.state': 'Bundesland',
      'salary.church': 'Kirchensteuer',
      'salary.churchHint': '8 % in Bayern und Baden-Württemberg, sonst 9 % der Lohnsteuer.',
      'salary.kids': 'Kinder',
      'salary.kidsHint': 'Ab dem zweiten Kind sinkt der Pflegeversicherungsbeitrag um 0,25 Punkte je Kind.',
      'salary.zusatz': 'Zusatzbeitrag der Krankenkasse',
      'salary.zusatzHint': 'Der amtliche Durchschnitt 2026 liegt bei 2,9 %. Hier den Satz Ihrer Kasse eintragen.',
      'salary.breakdown': 'Abzüge im Einzelnen',
      'salary.net2': 'Netto',
      'salary.deducted': 'Abzüge',
      'salary.pctOfGross': 'vom Brutto',
      'salary.sources': 'Woher die Zahlen kommen',
      'salary.why': 'Warum das von der Abrechnung abweichen kann',
      'salary.whyBody': 'Einmalzahlungen, Firmenwagen, betriebliche Altersvorsorge, private Krankenversicherung oder beim Finanzamt eingetragene Freibeträge verändern das Ergebnis. Gerechnet wird hier der Normalfall: Angestellte in der gesetzlichen Krankenversicherung ohne Zusätze.',
      'salary.source1': 'Tarif und Grundfreibetrag: § 32a EStG für 2026.',
      'salary.source2': 'Sozialversicherung: 14,6 % Kranken plus 2,9 % durchschnittlicher Zusatzbeitrag, 3,6 % Pflege (+0,6 % für Kinderlose), 18,6 % Rente, 2,6 % Arbeitslosigkeit.',
      'salary.source3': 'Beitragsbemessungsgrenzen 2026: 69.750 € im Jahr für Kranken und Pflege, 101.400 € für Rente und Arbeitslosigkeit.',
      'salary.source4': 'Solidaritätszuschlag: 5,5 %, Freigrenze 20.350 € Lohnsteuer im Jahr.',
      'salary.source5': 'Gegen den Rechner des Bundesfinanzministeriums in 19 Fällen geprüft, Übereinstimmung auf den Cent.',
      'tax.lst': 'Lohnsteuer',
      'tax.lstSub': 'Lohnsteuer — § 39b EStG',
      'tax.soli': 'Solidaritätszuschlag',
      'tax.soliSub': 'Solidaritätszuschlag — 5,5 %',
      'tax.kist': 'Kirchensteuer',
      'tax.kistSub': 'Kirchensteuer — {rate}',
      'tax.kv': 'Krankenversicherung',
      'tax.kvSub': 'Krankenversicherung — {rate}',
      'tax.pv': 'Pflegeversicherung',
      'tax.pvSub': 'Pflegeversicherung — {rate}',
      'tax.rv': 'Rentenversicherung',
      'tax.rvSub': 'Rentenversicherung — {rate}',
      'tax.av': 'Arbeitslosenversicherung',
      'tax.avSub': 'Arbeitslosenversicherung — {rate}',
      'warn.minijob': 'Das ist ein Minijob (bis 603 € im Monat). Dort fallen keine Arbeitnehmerbeiträge und keine Lohnsteuer an; der Rechner bildet das nicht ab.',
      'warn.uebergang': 'Zwischen 603 € und 2.000 € im Monat gilt der Übergangsbereich: Ihre Beiträge liegen unter dem vollen Satz, das echte Netto ist also etwas höher als hier angezeigt.',
      'warn.bbg': 'Entgelt über 5.812,50 € im Monat ist beitragsfrei in Kranken und Pflege, über 8.450 € in Rente und Arbeitslosigkeit.',
      'spend.spent': 'Ausgaben diesen Monat',
      'spend.allowance': 'Tagesbudget {day} € — heute noch {left} €',
      'spend.add': 'Ausgabe eintragen',
      'spend.amount': 'Betrag',
      'spend.what': 'Wofür? (optional)',
      'spend.placeholder': 'z. B. Brot und Käse',
      'spend.button': 'Ausgabe hinzufügen',
      'spend.today': 'Heute',
      'spend.month': 'Der ganze Monat',
      'spend.empty': 'Noch nichts eingetragen.',
      'spend.saved': '{amount} € für {cat} eingetragen.',
      'spend.needAmount': 'Bitte zuerst einen Betrag eingeben.',
      'spend.privacy': 'Alles bleibt auf Ihrem Gerät. Nichts wird hochgeladen.',
      'month.saved': 'Diesen Monat gespart',
      'month.savedSub': 'von {earned} € Einnahmen — {pct} behalten',
      'month.earned': 'Einnahmen',
      'month.spent': 'Ausgaben',
      'month.savedShort': 'Gespart',
      'month.where': 'Wohin das Geld ging',
      'month.fixed': 'Feste Kosten im Monat',
      'month.fixedHint': 'Miete und Rechnungen, die einmal im Monat kommen.',
      'month.extra': 'Zusätzliche Einnahmen im Monat (optional)',
      'month.extraHint': 'Zweiter Job oder Einnahmen neben dem Gehalt.',
      'month.incomeLine': 'Diesen Monat: {salary} € Gehalt + {extra} € zusätzlich',
      'month.good': 'Sie behalten {pct} Ihres Einkommens.',
      'month.tight': 'Knapp bei null. Wenn die festen Kosten das Problem sind, schauen Sie auf den größten Posten oben.',
      'month.over': 'Sie haben {amount} € mehr ausgegeben als eingenommen.',
      'month.noIncome': 'Tragen Sie zuerst Ihr Gehalt im Gehaltsbereich ein.',
      'month.disclaimer': 'Der Rechner addiert, was Sie eintragen. Es ist kein Konto verbunden.',
      'cat.food': 'Lebensmittel',
      'cat.transport': 'Verkehr',
      'cat.rent': 'Miete',
      'cat.bills': 'Rechnungen',
      'cat.insurance': 'Versicherung',
      'cat.other': 'Sonstiges',
      'stkl.1': 'I — ledig',
      'stkl.2': 'II — alleinerziehend',
      'stkl.3': 'III — verheiratet, höheres Einkommen',
      'stkl.4': 'IV — verheiratet, ähnliches Einkommen',
      'stkl.5': 'V — verheiratet, geringeres Einkommen',
      'stkl.6': 'VI — Zweitjob',
      'disc': 'Schätzung nach den Regeln von 2026, keine Steuerberatung. Maßgeblich ist der Steuerbescheid.',
      'install': 'App installieren'
    }
  };

  var LANDS = [
    { c: 'BW', ar: 'بادن-فورتمبيرغ', en: 'Baden-Württemberg', de: 'Baden-Württemberg' },
    { c: 'BY', ar: 'بافاريا', en: 'Bavaria', de: 'Bayern' },
    { c: 'BE', ar: 'برلين', en: 'Berlin', de: 'Berlin' },
    { c: 'BB', ar: 'براندنبورغ', en: 'Brandenburg', de: 'Brandenburg' },
    { c: 'HB', ar: 'بريمن', en: 'Bremen', de: 'Bremen' },
    { c: 'HH', ar: 'هامبورغ', en: 'Hamburg', de: 'Hamburg' },
    { c: 'HE', ar: 'هيسن', en: 'Hesse', de: 'Hessen' },
    { c: 'MV', ar: 'مكلنبورغ-فوربومرن', en: 'Mecklenburg-Western Pomerania', de: 'Mecklenburg-Vorpommern' },
    { c: 'NI', ar: 'ساكسونيا السفلى', en: 'Lower Saxony', de: 'Niedersachsen' },
    { c: 'NW', ar: 'شمال الراين-فستفاليا', en: 'North Rhine-Westphalia', de: 'Nordrhein-Westfalen' },
    { c: 'RP', ar: 'راينلاند-بالاتينات', en: 'Rhineland-Palatinate', de: 'Rheinland-Pfalz' },
    { c: 'SL', ar: 'سارلاند', en: 'Saarland', de: 'Saarland' },
    { c: 'SN', ar: 'ساكسونيا', en: 'Saxony', de: 'Sachsen' },
    { c: 'ST', ar: 'ساكسونيا-أنهالت', en: 'Saxony-Anhalt', de: 'Sachsen-Anhalt' },
    { c: 'SH', ar: 'شليسفيغ-هولشتاين', en: 'Schleswig-Holstein', de: 'Schleswig-Holstein' },
    { c: 'TH', ar: 'تورينغن', en: 'Thuringia', de: 'Thüringen' }
  ];

  var CATS = ['food', 'transport', 'rent', 'bills', 'insurance', 'other'];
  function svg(inner) {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }
  var CAT_ICON = {
    food: svg('<path d="M4 9h16l-1.4 9.2a1 1 0 0 1-1 .8H6.4a1 1 0 0 1-1-.8L4 9z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/>'),
    transport: svg('<rect x="4" y="4" width="16" height="12" rx="2.5"/><path d="M4 11h16"/><circle cx="8" cy="19" r="1.6"/><circle cx="16" cy="19" r="1.6"/>'),
    rent: svg('<path d="M4 11.2 12 4l8 7.2"/><path d="M6.2 10.5V20h11.6v-9.5"/><path d="M10 20v-5h4v5"/>'),
    bills: svg('<path d="M13.2 3 6 13.2h4.6L10 21l7.2-10.4h-4.6L13.2 3z"/>'),
    insurance: svg('<path d="M12 3.5 19 6v5.6c0 4.6-2.9 7.6-7 8.9-4.1-1.3-7-4.3-7-8.9V6l7-2.5z"/><path d="m9 12 2 2 4-4"/>'),
    other: svg('<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>')
  };
  var FIXED = ['rent', 'bills', 'insurance', 'transport', 'other'];

  /* ------------------------------------------------------------------ */
  /* state                                                              */
  /* ------------------------------------------------------------------ */

  function defaults() {
    return {
      lang: 'ar',
      tab: 'salary',
      salary: { gross: 3500, stkl: 1, land: 'NW', kirche: false, kids: 0, zusatz: 2.9 },
      extra: 0,
      fixed: { rent: 0, bills: 0, insurance: 0, transport: 0, food: 0, other: 0 },
      entries: []
    };
  }

  var S = (function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) {
        var parsed = JSON.parse(raw);
        var base = defaults();
        base.salary = Object.assign(base.salary, parsed.salary || {});
        base.fixed = Object.assign(base.fixed, parsed.fixed || {});
        base.entries = Array.isArray(parsed.entries) ? parsed.entries : [];
        base.lang = parsed.lang || base.lang;
        base.tab = parsed.tab || base.tab;
        base.extra = Number(parsed.extra) || 0;
        return base;
      }
    } catch (e) { /* private mode */ }
    return defaults();
  })();

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }

  /* ------------------------------------------------------------------ */
  /* helpers                                                            */
  /* ------------------------------------------------------------------ */

  function t(key, vars) {
    var s = (T[S.lang] && T[S.lang][key]) || (T.en && T.en[key]) || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(vars[k]);
      });
    }
    return s;
  }

  var LOCALE = { ar: 'en-US', en: 'en-US', de: 'de-DE' };
  var DATE_LOCALE = { ar: 'ar-EG-u-nu-latn', en: 'en-GB', de: 'de-DE' };

  function num(v, dec) {
    dec = dec === undefined ? 2 : dec;
    var n = Number(v) || 0;
    return n.toLocaleString(LOCALE[S.lang], { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function eur(v) { return num(v) + ' €'; }

  function pct(v, dec) { return num(v, dec === undefined ? 2 : dec) + '\u00a0%'; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function monthKey() { return todayKey().slice(0, 7); }

  function daysInMonth() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  }

  function dayLabel(key) {
    var parts = key.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString(DATE_LOCALE[S.lang], { day: 'numeric', month: 'short' });
  }

  function landName(code) {
    var found = LANDS.filter(function (l) { return l.c === code; })[0] || LANDS[9];
    return found[S.lang] || found.en;
  }

  function result() {
    return core.computeSalary({
      grossMonthly: Number(S.salary.gross) || 0,
      steuerklasse: Number(S.salary.stkl) || 1,
      bundesland: S.salary.land,
      kirche: !!S.salary.kirche,
      children: Number(S.salary.kids) || 0,
      childrenUnder25: Number(S.salary.kids) || 0,
      zusatzbeitrag: (Number(S.salary.zusatz) || 0) / 100
    });
  }

  function monthEntries() {
    var m = monthKey();
    return S.entries.filter(function (e) { return e.date.slice(0, 7) === m; });
  }

  function fixedTotal() {
    return FIXED.reduce(function (sum, k) { return sum + (Number(S.fixed[k]) || 0); }, 0);
  }

  function money() {
    var r = result();
    var salaryNet = r.monthly.net;
    var extra = Number(S.extra) || 0;
    var income = salaryNet + extra;
    var fixed = fixedTotal();
    var entries = monthEntries();
    var variable = entries.reduce(function (s, e) { return s + (Number(e.amount) || 0); }, 0);
    var spent = fixed + variable;
    return {
      r: r,
      salaryNet: salaryNet,
      extra: extra,
      income: income,
      fixed: fixed,
      variable: variable,
      spent: spent,
      saved: income - spent,
      dayBudget: Math.max(0, (income - fixed)) / daysInMonth(),
      todaySpent: entries.filter(function (e) { return e.date === todayKey(); })
        .reduce(function (s, e) { return s + (Number(e.amount) || 0); }, 0)
    };
  }

  /* ------------------------------------------------------------------ */
  /* shell                                                              */
  /* ------------------------------------------------------------------ */

  var app = document.getElementById('app');
  var tabbar = document.getElementById('tabbar');
  var langSwitch = document.getElementById('langSwitch');
  var appName = document.getElementById('appName');
  var appTag = document.getElementById('appTag');

  function renderTabs() {
    var tabs = [['salary', '€'], ['spend', '＋'], ['month', '▤']];
    tabbar.innerHTML = tabs.map(function (tab) {
      var on = S.tab === tab[0] ? ' is-on' : '';
      return '<button role="tab" class="tab' + on + '" data-screen="' + tab[0] + '" aria-selected="' + (S.tab === tab[0]) + '">' +
        '<span class="ico" aria-hidden="true">' + tab[1] + '</span><span>' + esc(t('nav.' + tab[0])) + '</span></button>';
    }).join('');
  }

  function render() {
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    appName.textContent = t('app.name');
    appTag.textContent = t('app.tag');
    document.title = t('app.name') + ' — ' + t('app.tag');
    Array.prototype.forEach.call(langSwitch.children, function (b) {
      b.classList.toggle('is-on', b.dataset.lang === S.lang);
    });
    renderTabs();
    if (S.tab === 'salary') renderSalary();
    else if (S.tab === 'spend') renderSpend();
    else renderMonth();
    save();
  }

  /* ------------------------------------------------------------------ */
  /* screen 1 — salary                                                  */
  /* ------------------------------------------------------------------ */

  function renderSalary() {
    var r = result();
    var m = money();
    var sk = Number(S.salary.stkl) || 1;

    var stklButtons = [1, 2, 3, 4, 5, 6].map(function (n) {
      return '<button type="button" data-stkl="' + n + '" class="' + (n === sk ? 'is-on' : '') + '" aria-pressed="' + (n === sk) + '">' +
        ['I', 'II', 'III', 'IV', 'V', 'VI'][n - 1] + '</button>';
    }).join('');

    var landOptions = LANDS.map(function (l) {
      return '<option value="' + l.c + '"' + (l.c === S.salary.land ? ' selected' : '') + '>' + esc(landName(l.c)) + '</option>';
    }).join('');

    app.innerHTML =
      '<section class="screen is-active">' +
        '<div class="hero">' +
          '<p class="hero-label">' + esc(t('salary.net')) + '</p>' +
          '<p class="hero-value"><span id="netHero">' + num(r.monthly.net) + '</span> <span class="cur">€</span></p>' +
          '<p class="hero-sub" id="netSub">' + esc(t('salary.netSub', { gross: num(r.monthly.gross), annual: num(r.annual.net) })) + '</p>' +
          '<div class="hero-split">' +
            '<div><span id="dedHero">' + num(r.monthly.deductions) + ' €</span><small>' + esc(t('salary.deducted')) + '</small></div>' +
            '<div><span id="pctHero">' + pct(r.detail.effectiveTotalRate * 100, 1) + '</span><small>' + esc(t('salary.pctOfGross')) + '</small></div>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<label class="field">' +
            '<span class="field-label">' + esc(t('salary.gross')) + '</span>' +
            '<div class="money-input"><input id="gross" type="number" inputmode="decimal" min="0" step="50" value="' + (Number(S.salary.gross) || 0) + '"><span class="suffix">€</span></div>' +
          '</label>' +
          '<div class="field">' +
            '<span class="field-label">' + esc(t('salary.taxclass')) + '</span>' +
            '<div class="segmented" id="stklGroup">' + stklButtons + '</div>' +
            '<p class="hint">' + esc(t('stkl.' + sk)) + '</p>' +
          '</div>' +
          '<label class="field">' +
            '<span class="field-label">' + esc(t('salary.state')) + '</span>' +
            '<select id="land">' + landOptions + '</select>' +
          '</label>' +
          '<div class="field row">' +
            '<div><span class="field-label">' + esc(t('salary.church')) + '</span><p class="hint">' + esc(t('salary.churchHint')) + '</p></div>' +
            '<label class="switch"><input type="checkbox" id="kirche"' + (S.salary.kirche ? ' checked' : '') + '><span></span></label>' +
          '</div>' +
          '<div class="field row">' +
            '<div><span class="field-label">' + esc(t('salary.kids')) + '</span><p class="hint">' + esc(t('salary.kidsHint')) + '</p></div>' +
            '<div class="stepper"><button type="button" id="kidsMinus" aria-label="−">−</button><span id="kidsValue">' + (Number(S.salary.kids) || 0) + '</span><button type="button" id="kidsPlus" aria-label="+">+</button></div>' +
          '</div>' +
          '<label class="field">' +
            '<span class="field-label">' + esc(t('salary.zusatz')) + '</span>' +
            '<div class="money-input small"><input id="zusatz" type="number" inputmode="decimal" min="0" max="10" step="0.1" value="' + (Number(S.salary.zusatz) || 0) + '"><span class="suffix">%</span></div>' +
            '<p class="hint">' + esc(t('salary.zusatzHint')) + '</p>' +
          '</label>' +
        '</div>' +

        '<div class="card"><h2>' + esc(t('salary.breakdown')) + '</h2><ul class="breakdown" id="breakdown"></ul>' +
          '<div class="total-row"><span>' + esc(t('salary.net2')) + '</span><strong><span id="netTotal">' + num(r.monthly.net) + '</span> €</strong></div>' +
        '</div>' +

        '<div class="card muted" id="warnCard" hidden><p id="warnText"></p></div>' +

        '<div class="card"><h2>' + esc(t('salary.why')) + '</h2><p class="hint" style="margin-top:0">' + esc(t('salary.whyBody')) + '</p></div>' +

        '<details class="card sources"><summary>' + esc(t('salary.sources')) + '</summary><ul>' +
          ['salary.source1', 'salary.source2', 'salary.source3', 'salary.source4'].map(function (k) {
            return '<li>' + esc(t(k)) + '</li>';
          }).join('') +
        '</ul><p class="fine">' + esc(t('salary.source5')) + '</p></details>' +

        '<p class="disclaimer">' + esc(t('disc')) + '</p>' +
      '</section>';

    paintBreakdown();
    bindSalary();
  }

  function breakdownRows() {
    var r = result();
    var m = r.monthly;
    var rows = [
      { k: 'lst', v: m.lohnsteuer, sub: t('tax.lstSub') },
      { k: 'soli', v: m.soli, sub: t('tax.soliSub') },
      { k: 'kist', v: m.kirchensteuer, sub: t('tax.kistSub', { rate: pct(r.detail.kirchensteuerSatz * 100, 0) }) },
      { k: 'kv', v: m.kv, sub: t('tax.kvSub', { rate: pct(r.detail.rates.kv * 100) }) },
      { k: 'pv', v: m.pv, sub: t('tax.pvSub', { rate: pct(r.detail.rates.pv * 100) }) },
      { k: 'rv', v: m.rv, sub: t('tax.rvSub', { rate: pct(r.detail.rates.rv * 100) }) },
      { k: 'av', v: m.av, sub: t('tax.avSub', { rate: pct(r.detail.rates.av * 100) }) }
    ];
    return rows.filter(function (row) {
      if (row.k === 'kist') return r.detail.kirchensteuerSatz > 0;
      return true;
    });
  }

  function paintBreakdown() {
    var r = result();
    var gross = r.monthly.gross || 1;
    var ul = document.getElementById('breakdown');
    if (!ul) return;
    ul.innerHTML = breakdownRows().map(function (row) {
      var w = Math.min(100, Math.max(0, (row.v / gross) * 100));
      return '<li>' +
        '<span class="name">' + esc(t('tax.' + row.k)) + '</span>' +
        '<span class="amt' + (row.v < 0.005 ? ' zero' : '') + '">' + num(row.v) + ' €</span>' +
        '<span class="sub">' + esc(row.sub) + '</span>' +
        '<span class="bar"><i style="width:' + w.toFixed(2) + '%"></i></span>' +
      '</li>';
    }).join('');
    var warnCard = document.getElementById('warnCard');
    var warnText = document.getElementById('warnText');
    var msgs = [];
    if (r.flags.minijob) msgs.push(t('warn.minijob'));
    if (r.flags.uebergangsbereich) msgs.push(t('warn.uebergang'));
    if (r.flags.bbgKvReached || r.flags.bbgRvReached) msgs.push(t('warn.bbg'));
    if (warnCard && warnText) {
      warnCard.hidden = msgs.length === 0;
      warnText.textContent = msgs.join(' ');
    }
  }

  function updateSalaryNumbers() {
    var r = result();
    var set = function (id, val) { var el = document.getElementById(id); if (el) el.textContent = val; };
    set('netHero', num(r.monthly.net));
    set('netSub', t('salary.netSub', { gross: num(r.monthly.gross), annual: num(r.annual.net) }));
    set('dedHero', num(r.monthly.deductions) + ' €');
    set('pctHero', pct(r.detail.effectiveTotalRate * 100, 1));
    set('netTotal', num(r.monthly.net));
    paintBreakdown();
  }

  function bindSalary() {
    var gross = document.getElementById('gross');
    if (gross) {
      gross.addEventListener('input', function () {
        S.salary.gross = Math.max(0, Number(gross.value) || 0);
        updateSalaryNumbers();
        save();
      });
    }
    var zusatz = document.getElementById('zusatz');
    if (zusatz) {
      zusatz.addEventListener('input', function () {
        S.salary.zusatz = Math.max(0, Math.min(10, Number(zusatz.value) || 0));
        updateSalaryNumbers();
        save();
      });
    }
    var group = document.getElementById('stklGroup');
    if (group) {
      group.addEventListener('click', function (ev) {
        var b = ev.target.closest('button[data-stkl]');
        if (!b) return;
        S.salary.stkl = Number(b.dataset.stkl);
        render();
      });
    }
    var land = document.getElementById('land');
    if (land) land.addEventListener('change', function () { S.salary.land = land.value; render(); });

    var kirche = document.getElementById('kirche');
    if (kirche) kirche.addEventListener('change', function () { S.salary.kirche = kirche.checked; render(); });

    var minus = document.getElementById('kidsMinus');
    var plus = document.getElementById('kidsPlus');
    if (minus) minus.addEventListener('click', function () {
      S.salary.kids = Math.max(0, (Number(S.salary.kids) || 0) - 1); render();
    });
    if (plus) plus.addEventListener('click', function () {
      S.salary.kids = Math.min(8, (Number(S.salary.kids) || 0) + 1); render();
    });
  }

  /* ------------------------------------------------------------------ */
  /* screen 2 — spending                                                */
  /* ------------------------------------------------------------------ */

  var draft = { cat: 'food' };

  function renderSpend() {
    var m = money();
    var left = m.dayBudget - m.todaySpent;
    var todays = monthEntries().filter(function (e) { return e.date === todayKey(); });

    var chips = CATS.map(function (c) {
      return '<button type="button" data-cat="' + c + '" class="' + (draft.cat === c ? 'is-on' : '') + '">' +
        CAT_ICON[c] + ' ' + esc(t('cat.' + c)) + '</button>';
    }).join('');

    app.innerHTML =
      '<section class="screen is-active">' +
        '<div class="hero compact">' +
          '<p class="hero-label">' + esc(t('spend.spent')) + '</p>' +
          '<p class="hero-value"><span>' + num(m.spent) + '</span> <span class="cur">€</span></p>' +
          '<p class="hero-sub">' + esc(t('spend.allowance', { day: num(m.dayBudget), left: num(left) })) + '</p>' +
        '</div>' +

        '<div class="card">' +
          '<h2>' + esc(t('spend.add')) + '</h2>' +
          '<div class="chips" id="catChips">' + chips + '</div>' +
          '<label class="field"><span class="field-label">' + esc(t('spend.amount')) + '</span>' +
            '<div class="money-input"><input id="amount" type="number" inputmode="decimal" min="0" step="1" placeholder="0"><span class="suffix">€</span></div>' +
          '</label>' +
          '<label class="field"><span class="field-label">' + esc(t('spend.what')) + '</span>' +
            '<input id="note" type="text" maxlength="60" placeholder="' + esc(t('spend.placeholder')) + '">' +
          '</label>' +
          '<button class="primary" id="addEntry" style="margin-bottom:0">' + esc(t('spend.button')) + '</button>' +
          '<p class="hint" id="feedback" aria-live="polite"></p>' +
        '</div>' +

        '<div class="card"><h2>' + esc(t('spend.today')) + '</h2>' + entryList(todays, true) + '</div>' +
        '<div class="card"><h2>' + esc(t('spend.month')) + '</h2>' + entryList(monthEntries(), false) + '</div>' +
        '<p class="disclaimer">' + esc(t('spend.privacy')) + '</p>' +
      '</section>';

    bindSpend();
  }

  function entryList(items, compact) {
    if (!items.length) return '<p class="empty">' + esc(t('spend.empty')) + '</p>';
    var sorted = items.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var html = '';
    var lastDay = null;
    sorted.forEach(function (e) {
      if (!compact && e.date !== lastDay) {
        html += '<li class="daygroup" style="display:block;border:0;padding:8px 0 0"><h3>' + esc(dayLabel(e.date)) + '</h3></li>';
        lastDay = e.date;
      }
      html += '<li>' +
        '<span class="dot">' + CAT_ICON[e.cat] + '</span>' +
        '<span class="txt"><span class="what">' + esc(e.note || t('cat.' + e.cat)) + '</span><span class="when">' + esc(t('cat.' + e.cat)) + '</span></span>' +
        '<span class="val">' + num(e.amount) + ' €</span>' +
        '<button class="del" data-del="' + e.id + '" aria-label="delete">×</button>' +
      '</li>';
    });
    return '<ul class="entries">' + html + '</ul>';
  }

  function bindSpend() {
    var chips = document.getElementById('catChips');
    if (chips) chips.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-cat]');
      if (!b) return;
      draft.cat = b.dataset.cat;
      Array.prototype.forEach.call(chips.children, function (c) { c.classList.toggle('is-on', c === b); });
    });

    var add = document.getElementById('addEntry');
    if (add) add.addEventListener('click', function () {
      var amountEl = document.getElementById('amount');
      var noteEl = document.getElementById('note');
      var amount = Number(amountEl.value);
      var fb = document.getElementById('feedback');
      if (!amount || amount <= 0) {
        fb.textContent = t('spend.needAmount');
        return;
      }
      S.entries.push({
        id: 'e' + Date.now() + Math.random().toString(16).slice(2, 6),
        date: todayKey(),
        amount: Math.round(amount * 100) / 100,
        cat: draft.cat,
        note: (noteEl.value || '').trim().slice(0, 60)
      });
      save();
      render();
      var fb2 = document.getElementById('feedback');
      if (fb2) fb2.textContent = t('spend.saved', { amount: num(amount), cat: t('cat.' + draft.cat) });
    });
  }

  /* ------------------------------------------------------------------ */
  /* screen 3 — month                                                   */
  /* ------------------------------------------------------------------ */

  function renderMonth() {
    var m = money();
    var pctSaved = m.income > 0 ? (m.saved / m.income) * 100 : 0;
    var barW = Math.max(0, Math.min(100, pctSaved));

    var byCat = {};
    CATS.forEach(function (c) { byCat[c] = Number(S.fixed[c]) || 0; });
    monthEntries().forEach(function (e) {
      byCat[e.cat] = (byCat[e.cat] || 0) + (Number(e.amount) || 0);
    });
    var maxCat = Math.max.apply(null, CATS.map(function (c) { return byCat[c]; }).concat([1]));

    var bars = CATS.filter(function (c) { return byCat[c] > 0; })
      .sort(function (a, b) { return byCat[b] - byCat[a]; })
      .map(function (c) {
        return '<li><div class="row"><span>' + CAT_ICON[c] + ' ' + esc(t('cat.' + c)) + '</span><b>' + num(byCat[c]) + ' €</b></div>' +
          '<div class="track"><i style="width:' + ((byCat[c] / maxCat) * 100).toFixed(1) + '%"></i></div></li>';
      }).join('') || '<p class="empty">' + esc(t('spend.empty')) + '</p>';

    var fixedFields = FIXED.map(function (c) {
      return '<div class="fixed-field"><span>' + CAT_ICON[c] + ' ' + esc(t('cat.' + c)) + '</span>' +
        '<input type="number" inputmode="decimal" min="0" step="10" data-fixed="' + c + '" value="' + (Number(S.fixed[c]) || 0) + '" aria-label="' + esc(t('cat.' + c)) + '"></div>';
    }).join('');

    var hint;
    if (m.income <= 0) hint = t('month.noIncome');
    else if (m.saved < 0) hint = t('month.over', { amount: num(Math.abs(m.saved)) });
    else if (pctSaved >= 10) hint = t('month.good', { pct: pct(pctSaved, 1) });
    else hint = t('month.tight');

    app.innerHTML =
      '<section class="screen is-active">' +
        '<div class="hero">' +
          '<p class="hero-label">' + esc(t('month.saved')) + '</p>' +
          '<p class="hero-value"><span>' + num(m.saved) + '</span> <span class="cur">€</span></p>' +
          '<p class="hero-sub">' + esc(t('month.savedSub', { earned: num(m.income), pct: pct(pctSaved, 1) })) + '</p>' +
        '</div>' +

        '<div class="card">' +
          '<div class="stat-row">' +
            '<div class="stat"><small>' + esc(t('month.earned')) + '</small><strong>' + num(m.income) + ' €</strong></div>' +
            '<div class="stat"><small>' + esc(t('month.spent')) + '</small><strong>' + num(m.spent) + ' €</strong></div>' +
            '<div class="stat"><small>' + esc(t('month.savedShort')) + '</small><strong>' + num(m.saved) + ' €</strong></div>' +
          '</div>' +
          '<div class="progress"><span style="width:' + barW.toFixed(1) + '%"></span></div>' +
          '<p class="hint">' + esc(hint) + '</p>' +
        '</div>' +

        '<div class="card"><h2>' + esc(t('month.where')) + '</h2><ul class="bars">' + bars + '</ul></div>' +

        '<div class="card"><h2>' + esc(t('month.fixed')) + '</h2><p class="hint" style="margin-top:0;margin-bottom:10px">' + esc(t('month.fixedHint')) + '</p>' + fixedFields + '</div>' +

        '<div class="card">' +
          '<label class="field"><span class="field-label">' + esc(t('month.extra')) + '</span>' +
            '<div class="money-input small"><input id="extra" type="number" inputmode="decimal" min="0" step="10" value="' + (Number(S.extra) || 0) + '"><span class="suffix">€</span></div>' +
            '<p class="hint">' + esc(t('month.extraHint')) + '</p>' +
          '</label>' +
          '<p class="hint" style="margin-top:0">' + esc(t('month.incomeLine', { salary: num(m.salaryNet), extra: num(m.extra) })) + '</p>' +
        '</div>' +

        '<p class="disclaimer">' + esc(t('month.disclaimer')) + '</p>' +
      '</section>';
  }

  /* ------------------------------------------------------------------ */
  /* wiring                                                             */
  /* ------------------------------------------------------------------ */

  app.addEventListener('click', function (ev) {
    var del = ev.target.closest('[data-del]');
    if (del) {
      S.entries = S.entries.filter(function (e) { return e.id !== del.dataset.del; });
      save();
      render();
    }
  });

  app.addEventListener('input', function (ev) {
    var fixed = ev.target.closest('[data-fixed]');
    if (fixed) {
      S.fixed[fixed.dataset.fixed] = Math.max(0, Number(fixed.value) || 0);
      save();
      return;
    }
    if (ev.target.id === 'extra') {
      S.extra = Math.max(0, Number(ev.target.value) || 0);
      save();
    }
  });

  app.addEventListener('change', function (ev) {
    if (ev.target.closest('[data-fixed]') || ev.target.id === 'extra') render();
  });

  tabbar.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-screen]');
    if (!b) return;
    S.tab = b.dataset.screen;
    render();
  });

  langSwitch.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-lang]');
    if (!b) return;
    S.lang = b.dataset.lang;
    render();
  });

  render();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
