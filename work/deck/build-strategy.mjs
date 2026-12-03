import PptxGenJS from "pptxgenjs";

const W = 13.333, H = 7.5;
const R = 12.433, L = 0.9;
const CW = R - L;

const C = {
  deep: "071633", deepSoft: "0F2450", navy: "00256F",
  gold: "F4BD0D", goldSoft: "FFF6DC",
  cream: "F7F8FB", white: "FFFFFF",
  ink: "0B1220", body: "3D4A61", muted: "7A879B",
  line: "E3E7EF", soft: "EEF2F8",
  green: "1B7F52", greenSoft: "E7F5EE",
  amber: "9A6B06", amberSoft: "FDF3D7",
};

const F = {
  hero: "IRANYekan Bold", head: "IRANYekan", mid: "IRANYekan Medium",
  body: "Dana", bodyM: "Dana Medium", bodyB: "Dana Bold", mono: "Consolas",
};

const pptx = new PptxGenJS();
pptx.defineLayout({ name: "LEO", width: W, height: H });
pptx.layout = "LEO";
pptx.author = "Leo Lern";
pptx.title = "استراتژی محصول و بازار";

const FA = "۰۱۲۳۴۵۶۷۸۹";
const fa = (s) => String(s).replace(/\d/g, (d) => FA[d]);
const RLM = "‏";
const mix = (str) =>
  String(str).replace(
    /([۰-۹]+|[A-Za-z0-9][A-Za-z0-9\/.:_\-٪+]*)/g,
    (m) => (m.startsWith(RLM) ? m : `${RLM}${m}${RLM}`)
  );

const tx = (s, str, o = {}) => {
  const ltr = o.ltr === true;
  s.addText(ltr ? str : mix(str), {
    x: o.x, y: o.y, w: o.w, h: o.h,
    align: o.align ?? (ltr ? "left" : "right"),
    rtlMode: o.rtlMode ?? !ltr,
    valign: o.valign ?? "middle",
    margin: 0,
    fontFace: o.fontFace ?? F.body,
    fontSize: o.fontSize ?? 14,
    color: o.color ?? C.ink,
    bold: o.bold ?? false,
    ...(o.ls ? { lineSpacingMultiple: o.ls } : {}),
    ...(o.fit ? { fit: "shrink" } : {}),
  });
};

const rule = (s, x, y, w, color = C.gold, h = 0.05) =>
  s.addShape("rect", { x, y, w, h, fill: { color }, line: { width: 0 } });

const card = (s, x, y, w, h, o = {}) =>
  s.addShape("roundRect", {
    x, y, w, h, rectRadius: o.radius ?? 0.08,
    fill: { color: o.fill ?? C.white },
    line: { color: o.line ?? C.line, width: o.lw ?? 1 },
    shadow: o.shadow ? { type: "outer", color: "9AA8BF", blur: 8, offset: 2, angle: 90, opacity: 0.12 } : { type: "none" },
  });

const head = (s, kicker, title, dark = false) => {
  tx(s, kicker, { x: R - 8, y: 0.62, w: 8, h: 0.3, fontSize: 10.5, color: dark ? C.gold : C.amber, fontFace: F.mid });
  tx(s, title, { x: R - 11.6, y: 0.98, w: 11.6, h: 0.8, fontSize: 30, color: dark ? C.white : C.navy, fontFace: F.hero });
  rule(s, R - 0.95, 1.92, 0.95, C.gold, 0.045);
};

const footer = (s, n, dark = false) => {
  const c = dark ? "5E6E8C" : C.muted;
  tx(s, "Leo Lern", { x: R - 3.0, y: H - 0.52, w: 3.0, h: 0.26, fontSize: 8.5, color: c, fontFace: F.mid, ltr: true, align: "right" });
  tx(s, fa(String(n).padStart(2, "0")), { x: 0.78, y: H - 0.52, w: 0.5, h: 0.26, fontSize: 8.5, color: c, align: "left", ltr: true });
};

const bg = (s, color) => { s.background = { color }; };
const MASCOT = "assets/leo-mascot.png";

/* ───────── 1 · cover ───────── */
{
  const s = pptx.addSlide(); bg(s, C.deep);
  s.addShape("ellipse", { x: 8.2, y: -2.6, w: 8.4, h: 8.4, fill: { color: C.deep }, line: { color: "1B3160", width: 1 } });
  s.addShape("ellipse", { x: 9.4, y: -1.4, w: 6.0, h: 6.0, fill: { color: C.deep }, line: { color: "24406F", width: 1 } });

  s.addImage({ path: MASCOT, x: 1.15, y: 2.35, w: 3.5, h: 3.5 });

  tx(s, "استراتژی محصول و بازار", { x: 5.3, y: 1.62, w: 6.9, h: 0.32, fontSize: 12, color: C.gold, fontFace: F.mid });
  tx(s, "از تحلیل رقبا", { x: 5.3, y: 1.95, w: 6.9, h: 0.72, fontSize: 38, color: C.white, fontFace: F.hero });
  tx(s, "تا فروش اشتراک", { x: 5.3, y: 2.66, w: 6.9, h: 0.72, fontSize: 38, color: C.white, fontFace: F.hero });
  rule(s, R - 1.3, 3.5, 1.3, C.gold, 0.055);
  tx(s, "لئو لرن  ·  آذر ۱۴۰۵", { x: 5.3, y: 3.72, w: 6.9, h: 0.36, fontSize: 14, color: "A9B7CE", fontFace: F.body });

  s.addImage({ path: "assets/leo-wordmark.png", x: R - 1.55, y: 5.9, w: 1.55, h: 1.19 });
}

/* ───────── 2 · contents ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "سند", "فهرست");
  const items = [
    ["۰۱", "تحلیل رقبا"], ["۰۲", "مدل درآمدی"], ["۰۳", "مخاطب هدف"],
    ["۰۴", "قیمت‌گذاری"], ["۰۵", "جریان کاربر"],
  ];
  const w = 2.15, gap = 0.22;
  let x = R;
  items.forEach(([n, t]) => {
    x -= w;
    card(s, x, 2.75, w, 2.3, { fill: C.white, shadow: true });
    tx(s, n, { x: x + 0.3, y: 2.95, w: w - 0.6, h: 0.4, fontSize: 13, color: C.gold, fontFace: F.hero, ltr: true, align: "right" });
    tx(s, t, { x: x + 0.3, y: 3.55, w: w - 0.6, h: 1.1, fontSize: 17, color: C.navy, fontFace: F.head, ls: 1.3 });
    x -= gap;
  });
  footer(s, 2);
}

/* ───────── 3 · five decisions ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "خلاصه", "پنج تصمیم کلیدی");
  const items = [
    ["مزیت ما شخصیت است، نه هوش مصنوعی", "تاکینو همان AI را دارد؛ لئو را ندارد."],
    ["قیمت شفاف، تفاوت ما با رقیب اصلی است", "عدد روی صفحهٔ اول."],
    ["درآمد روی اشتراک سالانه بسته می‌شود", "پلن پرچم: ۷۹۰ هزار تومان."],
    ["مخاطب اول: «می‌فهمم ولی نمی‌توانم حرف بزنم»", "۲۰ تا ۳۵ ساله، با یک مهلت واقعی."],
    ["پرداخت بعد از اولین سناریوی کامل", "دیوار پرداخت در پایان، نه قبل."],
  ];
  items.forEach(([t, m], i) => {
    const y = 2.42 + i * 0.86;
    tx(s, fa(String(i + 1)), { x: R - 0.62, y, w: 0.62, h: 0.62, fontSize: 15, color: C.gold, fontFace: F.hero, align: "center", ltr: true });
    tx(s, t, { x: 1.15, y: y + 0.02, w: R - 1.15 - 1.15, h: 0.4, fontSize: 16.5, color: C.ink, fontFace: F.head });
    tx(s, m, { x: 1.15, y: y + 0.4, w: R - 1.15 - 1.15, h: 0.3, fontSize: 11.5, color: C.muted, fontFace: F.body });
    if (i < items.length - 1) rule(s, 1.15, y + 0.8, R - 2.3, C.line, 0.012);
  });
  footer(s, 3);
}

/* ───────── 4 · market problem ───────── */
{
  const s = pptx.addSlide(); bg(s, C.deep);
  head(s, "مسئلهٔ بازار", "محتوا فراوان است، تمرین مکالمه کمیاب", true);
  const items = [
    ["فهم بدون گفتار", "سال‌ها خوانده‌اند و واژه می‌دانند، اما در موقعیت واقعی جمله نمی‌سازند."],
    ["ترس از قضاوت", "کلاس و معلم انسانی برای بسیاری عرصهٔ خجالت است، نه تمرین."],
    ["نبودِ نقش مقابل", "کسی نیست که نقش گارسون یا مصاحبه‌گر را بازی کند."],
  ];
  const w = 3.5, gap = 0.35;
  let x = R;
  items.forEach(([t, m]) => {
    x -= w;
    rule(s, x + w - 0.55, 2.72, 0.55, C.gold, 0.04);
    tx(s, t, { x, y: 2.92, w, h: 0.44, fontSize: 18, color: C.white, fontFace: F.head });
    tx(s, m, { x, y: 3.44, w, h: 1.5, fontSize: 12.5, color: "A9B7CE", fontFace: F.body, ls: 1.45 });
    x -= gap;
  });
  footer(s, 4, true);
}

/* ───────── 5 · three competitors ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "تحلیل رقبا", "سه رقیب، سه مدل متفاوت");
  const items = [
    ["تاکینو", "مکالمه با هوش مصنوعی", "نزدیک‌ترین رقیب", C.amberSoft, C.amber],
    ["شیوا", "محتوا و خودآموزی", "۵۰۰ هزار+ نصب", C.soft, C.navy],
    ["روشینا", "معلم هوشمند چندسکویی", "قیمت شفاف", C.greenSoft, C.green],
  ];
  const w = 3.5, gap = 0.35;
  let x = R;
  items.forEach(([n, d, tag, bgc, fg]) => {
    x -= w;
    card(s, x, 2.5, w, 2.9, { fill: C.white, shadow: true });
    s.addShape("roundRect", { x: x + w - 1.62, y: 2.72, w: 1.32, h: 0.32, rectRadius: 0.16, fill: { color: bgc }, line: { color: bgc, width: 0 } });
    tx(s, tag, { x: x + w - 1.62, y: 2.72, w: 1.32, h: 0.32, align: "center", fontSize: 8.5, color: fg, fontFace: F.bodyM });
    tx(s, n, { x: x + 0.3, y: 2.7, w: w - 1.95, h: 0.5, fontSize: 21, color: C.navy, fontFace: F.hero });
    tx(s, d, { x: x + 0.3, y: 3.42, w: w - 0.6, h: 1.1, fontSize: 13, color: C.body, fontFace: F.body, ls: 1.4 });
    x -= gap;
  });
  footer(s, 5);
}

/* ───────── 6 · talkino ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "رقیب ۱ · talkinoo.ir", "تاکینو");
  const nums = [["۱۵۸", "سناریو"], ["۱٬۲۰۰+", "جملهٔ کاربردی"], ["۲۵۰", "موضوع"], ["A0–B2", "سطح"]];
  const w = 2.55, gap = 0.3;
  let x = R;
  nums.forEach(([a, b]) => {
    x -= w;
    tx(s, a, { x, y: 2.45, w, h: 0.7, fontSize: 30, color: C.navy, fontFace: F.hero, ltr: /[A-Za-z]/.test(a), align: /[A-Za-z]/.test(a) ? "center" : "right" });
    tx(s, b, { x, y: 3.16, w, h: 0.3, fontSize: 11.5, color: C.muted, fontFace: F.body });
    x -= gap;
  });
  const cols = [
    ["نقاط قوت", C.green, ["بازخورد فوری و فارسی", "حلقهٔ عادت کامل", "کانال سازمانی و هدیه", "نسخهٔ وب برای آیفون"]],
    ["نقاط ضعف", "B42318", ["قیمت روی سایت نیست", "سقف محتوا B2", "سهمیهٔ رایگان کم", "آواتار: ابزار، نه همراه"]],
  ];
  cols.forEach(([t, col, list], i) => {
    const cx = i === 0 ? L + 0.1 : 6.9;
    const cw = 5.5;
    rule(s, cx + cw - 0.5, 4.05, 0.5, col, 0.035);
    tx(s, t, { x: cx, y: 4.2, w: cw, h: 0.36, fontSize: 12.5, color: col, fontFace: F.bodyB });
    list.forEach((li, j) =>
      tx(s, li, { x: cx, y: 4.66 + j * 0.44, w: cw - 0.3, h: 0.34, fontSize: 11.5, color: C.body, fontFace: F.body })
    );
  });
  footer(s, 6);
}

/* ───────── 7 · shiva ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "رقیب ۲ · shivaapp.ir", "شیوا");
  const nums = [["۵۰۰ هزار+", "نصب اندروید"], ["۱۵٬۰۰۰", "واژه"], ["A1–C1", "سطح"], ["اندروید", "تنها پلتفرم"]];
  const w = 2.55, gap = 0.3;
  let x = R;
  nums.forEach(([a, b]) => {
    x -= w;
    tx(s, a, { x, y: 2.45, w, h: 0.7, fontSize: 26, color: C.navy, fontFace: F.hero, ltr: /[A-Za-z0-9]/.test(a), align: /[A-Za-z0-9]/.test(a) ? "center" : "right" });
    tx(s, b, { x, y: 3.16, w, h: 0.3, fontSize: 11.5, color: C.muted, fontFace: F.body });
    x -= gap;
  });
  const cols = [
    ["نقاط قوت", C.green, ["پوشش کامل مهارت‌ها", "رایگان یا ارزان", "بر پایهٔ Interchange و ۵۰۴", "سئو و ترافیک ارگانیک"]],
    ["نقاط ضعف", "B42318", ["درس‌محور، نه موقعیت‌محور", "فقط اندروید", "مکالمه، هستهٔ محصول نیست", "وابسته به مارکت‌های ایرانی"]],
  ];
  cols.forEach(([t, col, list], i) => {
    const cx = i === 0 ? L + 0.1 : 6.9;
    const cw = 5.5;
    rule(s, cx + cw - 0.5, 4.05, 0.5, col, 0.035);
    tx(s, t, { x: cx, y: 4.2, w: cw, h: 0.36, fontSize: 12.5, color: col, fontFace: F.bodyB });
    list.forEach((li, j) =>
      tx(s, li, { x: cx, y: 4.66 + j * 0.44, w: cw - 0.3, h: 0.34, fontSize: 11.5, color: C.body, fontFace: F.body })
    );
  });
  footer(s, 7);
}

/* ───────── 8 · roshina ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "رقیب ۳ · roshinayar.ir", "روشینا");
  const rows = [["یک‌ماهه", "۱۴۹٬۰۰۰"], ["سه‌ماهه", "۳۴۹٬۰۰۰"], ["شش‌ماهه", "۵۹۹٬۰۰۰"], ["یک‌ساله", "۹۹۰٬۰۰۰"], ["پک جامع", "۱٬۹۹۰٬۰۰۰"]];
  const px = L + 0.1, pw = 4.6;
  card(s, px, 2.35, pw, 3.55, { fill: C.white, shadow: true });
  rows.forEach(([k, v], i) => {
    const y = 2.55 + i * 0.64;
    tx(s, k, { x: px + 0.4, y, w: pw - 0.8, h: 0.5, fontSize: 12.5, color: C.body, fontFace: F.body });
    tx(s, v, { x: px + 0.4, y, w: pw - 0.8, h: 0.5, fontSize: 15, color: C.navy, fontFace: F.bodyB, ltr: true, align: "left" });
    if (i < rows.length - 1) rule(s, px + 0.4, y + 0.58, pw - 0.8, C.line, 0.01);
  });
  const rx = 6.2, rw = R - rx;
  rule(s, rx + rw - 0.5, 2.42, 0.5, C.green, 0.035);
  tx(s, "نقاط قوت", { x: rx, y: 2.56, w: rw, h: 0.34, fontSize: 12.5, color: C.green, fontFace: F.bodyB });
  ["شفاف‌ترین قیمت بازار", "۱۰ سطح تا M4", "ویندوز آفلاین + موبایل + تلگرام", "فلش‌کارت FSRS"].forEach((t, i) =>
    tx(s, t, { x: rx, y: 2.98 + i * 0.42, w: rw - 0.3, h: 0.32, fontSize: 11.5, color: C.body, fontFace: F.body })
  );
  rule(s, rx + rw - 0.5, 4.78, 0.5, "B42318", 0.035);
  tx(s, "نقاط ضعف", { x: rx, y: 4.92, w: rw, h: 0.34, fontSize: 12.5, color: "B42318", fontFace: F.bodyB });
  ["قفل روی یک دستگاه", "برند نوپا، بدون شاهد اجتماعی", "وابستگی به تلگرام", "پک مادام‌العمر، درآمد آینده"].forEach((t, i) =>
    tx(s, t, { x: rx, y: 5.34 + i * 0.42, w: rw - 0.3, h: 0.32, fontSize: 11.5, color: C.body, fontFace: F.body })
  );
  footer(s, 8);
}

/* ───────── 9 · comparison ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "جمع‌بندی رقبا", "مقایسهٔ رو در رو");
  const cols = ["معیار", "تاکینو", "شیوا", "روشینا", "لئو لرن"];
  const rows = [
    ["هستهٔ محصول", "مکالمه با AI", "محتوا", "معلم AI", "مکالمهٔ داستانی"],
    ["سطح", "A0–B2", "A1–C1", "A1–M4", "A1–B1"],
    ["سناریو", "۱۵۸", "—", "چند", "۶"],
    ["قیمت شفاف", "خیر", "خیر", "بله", "بله"],
    ["سالانه (تومان)", "نامعلوم", "—", "۹۹۰٬۰۰۰", "۷۹۰٬۰۰۰"],
  ];
  const x = L + 0.1, w = R - x;
  const cw = [2.2, 2.3, 2.3, 2.3, 2.4];
  const xs = []; let acc = x + w;
  cw.forEach((c) => { acc -= c; xs.push(acc); });

  s.addShape("rect", { x, y: 2.35, w, h: 0.52, fill: { color: C.navy }, line: { width: 0 } });
  cols.forEach((c, i) => tx(s, c, { x: xs[i], y: 2.35, w: cw[i], h: 0.52, align: "center", fontSize: 11, color: i === 4 ? C.gold : C.white, fontFace: F.bodyB }));

  rows.forEach((r, ri) => {
    const y = 2.87 + ri * 0.66;
    s.addShape("rect", { x, y, w, h: 0.66, fill: { color: ri % 2 ? C.white : C.soft }, line: { color: C.line, width: 0.75 } });
    r.forEach((cell, ci) =>
      tx(s, cell, {
        x: xs[ci], y, w: cw[ci], h: 0.66, align: "center",
        fontSize: ci === 0 ? 10.5 : 10.5,
        color: ci === 0 ? C.muted : ci === 4 ? C.navy : C.body,
        fontFace: ci === 4 ? F.bodyB : F.body,
        ltr: ci > 0 && /^[A-Za-z0-9۰-۹٬—–\-\/ ]+$/.test(cell) && /[A-Za-z0-9۰-۹]/.test(cell),
      })
    );
  });
  footer(s, 9);
}

/* ───────── 10 · positioning ───────── */
{
  const s = pptx.addSlide(); bg(s, C.deep);
  head(s, "موقعیت‌یابی", "جای خالی بازار", true);
  const items = [
    ["شخصیت و رابطه", "لئو کاراکتر است، نه استاد بی‌چهره."],
    ["صحنه، نه فهرست", "۶ سناریو با تصویر و داستان."],
    ["اولین برد در ۱۰ دقیقه", "ثبت‌نام تا اولین نتیجه."],
    ["شفافیت قیمت", "سه پلن، بدون کد و تبصره."],
    ["وب سریع و ایرانی", "بدون نصب، ورود با موبایل."],
    ["بازخورد فارسی", "توضیح خطا به فارسی."],
  ];
  items.forEach(([t, m], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const w = 3.5, x = R - w - col * (w + 0.32);
    const y = 2.5 + row * 1.85;
    rule(s, x + w - 0.45, y, 0.45, C.gold, 0.035);
    tx(s, t, { x, y: y + 0.14, w, h: 0.4, fontSize: 16, color: C.white, fontFace: F.head });
    tx(s, m, { x, y: y + 0.6, w: w - 0.2, h: 0.8, fontSize: 11.5, color: "A9B7CE", fontFace: F.body, ls: 1.4 });
  });
  footer(s, 10, true);
}

/* ───────── 11 · revenue layers ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "مدل درآمدی", "چهار لایهٔ درآمد");
  const items = [
    ["۷۵٪", "اشتراک فردی", C.navy],
    ["۲۰٪", "سازمانی و آموزشی", C.green],
    ["۵٪", "هدیه و کد اشتراک", C.amber],
    ["—", "پک تخصصی و خانواده", C.muted],
  ];
  items.forEach(([p, t, col], i) => {
    const y = 2.55 + i * 1.02;
    tx(s, p, { x: R - 1.6, y, w: 1.6, h: 0.62, fontSize: 30, color: col, fontFace: F.hero, ltr: true, align: "right" });
    tx(s, t, { x: 5.0, y, w: R - 1.95 - 5.0, h: 0.62, fontSize: 17, color: C.ink, fontFace: F.head });
    rule(s, 5.0, y + 0.78, R - 1.95 - 5.0, C.line, 0.012);
  });
  tx(s, "سازمانی: صندلی ۴۵ هزار تومان در ماه، حداقل ۵۰ صندلی.", { x: L + 0.1, y: 6.5, w: CW - 0.2, h: 0.32, fontSize: 11, color: C.muted, fontFace: F.body });
  footer(s, 11);
}

/* ───────── 12 · unit economics ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "اقتصاد واحد", "هزینهٔ ماهانهٔ هر کاربر");
  const rows = [
    ["هوش مصنوعی — گفتار، مدل، صدا", "۷٬۲۰۰"],
    ["پیامک ورود و بازیابی", "۳۰۰"],
    ["سرور، ذخیره‌سازی، پهنای باند", "۸۰۰"],
    ["پشتیبانی", "۱٬۲۰۰"],
    ["کارمزد درگاه پرداخت", "۲٬۶۰۰"],
  ];
  const x = L + 0.1, w = 7.6, vw = 1.55;
  rows.forEach(([k, v], i) => {
    const y = 2.4 + i * 0.68;
    tx(s, k, { x, y, w: w - vw - 0.2, h: 0.56, fontSize: 13, color: C.body, fontFace: F.body });
    tx(s, v, { x: x + w - vw, y, w: vw, h: 0.56, fontSize: 13.5, color: C.ink, fontFace: F.bodyB, ltr: true, align: "right" });
    rule(s, x, y + 0.6, w, C.line, 0.01);
  });
  tx(s, "جمع", { x, y: 5.85, w: w - vw - 0.2, h: 0.6, fontSize: 14, color: C.navy, fontFace: F.hero });
  tx(s, "۱۲٬۱۰۰", { x: x + w - vw, y: 5.85, w: vw, h: 0.6, fontSize: 16, color: C.navy, fontFace: F.hero, ltr: true, align: "right" });

  card(s, 9.0, 2.4, R - 9.0, 3.6, { fill: C.white, shadow: true });
  tx(s, "کاربر رایگان", { x: 9.3, y: 2.65, w: R - 9.6, h: 0.34, fontSize: 11, color: C.muted, fontFace: F.mid });
  tx(s, "۲٬۵۰۰", { x: 9.3, y: 3.0, w: R - 9.6, h: 0.8, fontSize: 38, color: C.navy, fontFace: F.hero, ltr: true, align: "right" });
  tx(s, "تومان در ماه", { x: 9.3, y: 3.82, w: R - 9.6, h: 0.3, fontSize: 11.5, color: C.body, fontFace: F.body });
  tx(s, "با ۲۰ هزار کاربر رایگان، ماهی ۵۰ میلیون تومان.", { x: 9.3, y: 4.6, w: R - 9.6, h: 1.1, fontSize: 11, color: C.muted, fontFace: F.body, ls: 1.4 });
  footer(s, 12);
}

/* ───────── 13 · margin + LTV ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "حاشیهٔ سود", "حاشیهٔ ناخالص به تفکیک پلن");
  const plans = [["ماهانه", "۹۱٪"], ["سه‌ماهه", "۸۸٪"], ["سالانه", "۸۲٪"]];
  plans.forEach(([k, v], i) => {
    const x = R - 3.5 - i * 3.6;
    tx(s, v, { x, y: 2.35, w: 3.5, h: 0.9, fontSize: 44, color: i === 2 ? C.gold : C.navy, fontFace: F.hero, ltr: true, align: "right" });
    tx(s, k, { x, y: 3.28, w: 3.5, h: 0.34, fontSize: 13, color: C.body, fontFace: F.body });
  });
  const facts = [
    ["LTV", "۶۰۰ هزار تومان", "با ریزش ماهانهٔ ۱۲٪"],
    ["سقف CAC", "۲۰۰ هزار تومان", "یک‌سوم ارزش عمر"],
    ["سربه‌سر", "۲۰۰ مشترک", "برای پوشش هزینهٔ ثابت"],
  ];
  const w = 3.5, gap = 0.35;
  let x = R;
  facts.forEach(([k, v, m]) => {
    x -= w;
    card(s, x, 4.35, w, 1.75, { fill: C.white });
    tx(s, k, { x: x + 0.3, y: 4.52, w: w - 0.6, h: 0.3, fontSize: 10.5, color: C.amber, fontFace: F.mid });
    tx(s, v, { x: x + 0.3, y: 4.86, w: w - 0.6, h: 0.44, fontSize: 18, color: C.navy, fontFace: F.hero });
    tx(s, m, { x: x + 0.3, y: 5.36, w: w - 0.6, h: 0.3, fontSize: 10.5, color: C.muted, fontFace: F.body });
    x -= gap;
  });
  footer(s, 13);
}

/* ───────── 14 · funnel ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "قیف", "قیف تبدیل");
  const rows = [
    ["بازدید لندینگ", "۱۰۰٪", 1.0],
    ["ثبت‌نام", "۳۵٪", 0.35],
    ["تکمیل تعیین سطح", "۲۵٪", 0.25],
    ["اولین سناریوی کامل", "۱۵٪", 0.15],
    ["خرید اشتراک", "۴–۸٪", 0.08],
  ];
  const x = L + 0.1, maxW = R - x - 3.4;
  rows.forEach(([k, v, p], i) => {
    const y = 2.42 + i * 0.82;
    tx(s, k, { x: R - 3.2, y, w: 3.2, h: 0.5, fontSize: 12.5, color: C.body, fontFace: F.body });
    s.addShape("roundRect", {
      x: x + maxW - maxW * p, y: y + 0.04, w: maxW * p, h: 0.42, rectRadius: 0.06,
      fill: { color: i === rows.length - 1 ? C.gold : C.navy }, line: { width: 0 },
    });
    tx(s, v, { x: p > 0.9 ? x + 0.25 : x + maxW - maxW * p - 1.2, y, w: 1.1, h: 0.5, fontSize: 11, color: p > 0.9 ? C.white : C.muted, fontFace: F.bodyM, align: "left", ltr: true });
  });
  tx(s, "کل قیف: ۲ تا ۴ درصد.", { x, y: 6.5, w: CW - 0.2, h: 0.3, fontSize: 11, color: C.amber, fontFace: F.mid });
  footer(s, 14);
}

/* ───────── 15 · segments ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "مخاطب هدف", "پنج بخش، با اولویت روشن");
  const segs = [
    ["۵۰٪", "«می‌فهمم ولی نمی‌توانم حرف بزنم»", "۲۰ تا ۳۵ ساله · A2–B1"],
    ["۲۵٪", "شاغل حرفه‌ای با نیاز کاری", "۲۸ تا ۴۰ ساله"],
    ["۱۵٪", "دانشجو و متقاضی مهاجرت", "۱۸ تا ۲۵ ساله"],
    ["۵٪", "تازه‌کار مطلق", "ورودی رایگان"],
    ["۵٪", "سازمان و آموزشگاه", "درآمد پایدارتر"],
  ];
  const x = L + 0.1, w = R - x;
  segs.forEach(([p, t, m], i) => {
    const y = 2.4 + i * 0.82;
    tx(s, p, { x: R - 1.5, y, w: 1.5, h: 0.56, fontSize: 20, color: i === 0 ? C.gold : C.navy, fontFace: F.hero, ltr: true, align: "right" });
    tx(s, t, { x: 5.2, y: y + 0.02, w: R - 1.8 - 5.2, h: 0.34, fontSize: 14, color: C.ink, fontFace: F.head });
    tx(s, m, { x: 5.2, y: y + 0.36, w: R - 1.8 - 5.2, h: 0.26, fontSize: 10.5, color: C.muted, fontFace: F.body });
    if (i < 4) rule(s, 5.2, y + 0.74, R - 1.8 - 5.2, C.line, 0.012);
  });
  footer(s, 15);
}

/* ───────── 16 · persona ───────── */
{
  const s = pptx.addSlide(); bg(s, C.deep);
  head(s, "پرسونا", "سارا، ۲۷ — یک فرصت شغلی در خطر است", true);
  tx(s, "«کلمه‌ها را می‌دانم، ولی جمله نمی‌سازم. جلوی مصاحبه‌گر قفل می‌کنم.»", {
    x: 4.6, y: 2.45, w: R - 4.6, h: 1.5, fontSize: 22, color: C.white, fontFace: F.head, ls: 1.5,
  });
  const facts = [
    ["وضعیت", "برای مصاحبهٔ یک شرکت بین‌المللی دعوت شده."],
    ["درد", "در موقعیت واقعی قفل می‌کند؛ وقت کلاس ندارد."],
    ["می‌خواهد", "تمرین مصاحبه و بازخورد فوری — همان روز."],
    ["پرداخت", "۱۰۰ تا ۲۰۰ هزار تومان در ماه."],
  ];
  facts.forEach(([k, v], i) => {
    const y = 4.35 + i * 0.66;
    tx(s, k, { x: R - 1.9, y, w: 1.9, h: 0.4, fontSize: 10.5, color: C.gold, fontFace: F.mid });
    tx(s, v, { x: 4.6, y, w: R - 2.2 - 4.6, h: 0.4, fontSize: 11.5, color: "A9B7CE", fontFace: F.body });
  });
  footer(s, 16, true);
}

/* ───────── 17 · plans ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "قیمت‌گذاری", "چهار پلن");
  const plans = [
    ["رایگان", "۰", "برای همیشه", ["۳ سناریوی اول", "۱ گفتگوی آزاد در روز"], C.white, C.navy],
    ["ماهانه", "۱۲۹٬۰۰۰", "هر ماه", ["همهٔ سناریوها", "بازخورد تلفظ"], C.white, C.navy],
    ["سالانه", "۷۹۰٬۰۰۰", "معادل ۶۵ هزار در ماه", ["همهٔ امکانات پرو", "۴۹٪ صرفه‌جویی"], C.navy, C.gold],
    ["بنیان‌گذاران", "۱٬۴۹۰٬۰۰۰", "مادام‌العمر · ۱٬۰۰۰ نفر", ["دسترسی دائمی", "نشان بنیان‌گذار"], C.white, C.navy],
  ];
  const w = 2.72, gap = 0.22;
  let x = R;
  plans.forEach(([n, p, m, list, bgc, fg], i) => {
    x -= w;
    const dark = i === 2;
    card(s, x, 2.42, w, 3.7, { fill: bgc, line: dark ? C.navy : C.line, shadow: !dark });
    tx(s, n, { x: x + 0.28, y: 2.62, w: w - 0.56, h: 0.34, fontSize: 12, color: dark ? C.gold : C.muted, fontFace: F.bodyM });
    tx(s, p, { x: x + 0.28, y: 3.0, w: w - 0.56, h: 0.6, fontSize: i === 0 ? 26 : 24, color: dark ? C.white : C.navy, fontFace: F.hero, ltr: true, align: "right" });
    tx(s, m, { x: x + 0.28, y: 3.6, w: w - 0.56, h: 0.3, fontSize: 9.5, color: dark ? "A9B7CE" : C.muted, fontFace: F.body });
    rule(s, x + 0.28, 4.02, w - 0.56, dark ? "24406F" : C.line, 0.012);
    list.forEach((li, j) =>
      tx(s, li, { x: x + 0.28, y: 4.2 + j * 0.4, w: w - 0.56, h: 0.3, fontSize: 10.5, color: dark ? "C9D3E4" : C.body, fontFace: F.body })
    );
    x -= gap;
  });
  tx(s, "سه‌ماهه: ۲۹۹ هزار تومان", { x: L + 0.1, y: 6.42, w: CW - 0.2, h: 0.3, fontSize: 10.5, color: C.muted, fontFace: F.body });
  footer(s, 17);
}

/* ───────── 18 · price anchor ───────── */
{
  const s = pptx.addSlide(); bg(s, C.deep);
  head(s, "لنگر قیمتی", "کلاس حضوری، نه رقبا", true);
  const rows = [
    ["یک ترم کلاس حضوری", "۳ تا ۶ میلیون تومان", 1.0, "5E6E8C"],
    ["روشینا — سالانه", "۹۹۰٬۰۰۰", 0.165, "8FA1BE"],
    ["لئو لرن — سالانه", "۷۹۰٬۰۰۰", 0.13, C.gold],
    ["لئو لرن — ماهانه", "۱۲۹٬۰۰۰", 0.022, "3D5A8F"],
  ];
  const x = L + 0.1, maxW = 7.4;
  rows.forEach(([k, v, p, col], i) => {
    const y = 2.55 + i * 0.98;
    s.addShape("roundRect", { x: x + maxW - maxW * p, y, w: Math.max(maxW * p, 0.5), h: 0.5, rectRadius: 0.06, fill: { color: col }, line: { width: 0 } });
    tx(s, k, { x: R - 3.4, y: y - 0.06, w: 3.4, h: 0.36, fontSize: 12.5, color: C.white, fontFace: F.head });
    tx(s, v, { x: R - 3.4, y: y + 0.3, w: 3.4, h: 0.3, fontSize: 10.5, color: "8FA1BE", fontFace: F.body });
  });
  footer(s, 18, true);
}

/* ───────── 19 · flows ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "جریان کاربر", "سه جریان، یک مسیر");
  const flows = [
    ["ثبت‌نام", ["لندینگ", "شمارهٔ موبایل", "کد ۶ رقمی", "تعیین سطح", "سناریوی کافه", "دیوار پرداخت"]],
    ["ورود", ["شماره + رمز", "مسیریابی هوشمند", "ادامهٔ سناریو", "بازیابی با پیامک"]],
    ["خرید", ["پایان سناریو", "انتخاب پلن", "درگاه بانکی", "پرو فعال شد"]],
  ];
  const w = 3.5, gap = 0.35;
  let x = R;
  flows.forEach(([t, steps]) => {
    x -= w;
    tx(s, t, { x, y: 2.42, w, h: 0.4, fontSize: 17, color: C.navy, fontFace: F.hero });
    rule(s, x + w - 0.5, 2.9, 0.5, C.gold, 0.035);
    steps.forEach((st, j) => {
      const y = 3.1 + j * 0.58;
      s.addShape("ellipse", { x: x + w - 0.14, y: y + 0.16, w: 0.12, h: 0.12, fill: { color: C.gold }, line: { width: 0 } });
      tx(s, st, { x, y, w: w - 0.28, h: 0.42, fontSize: 11.5, color: C.body, fontFace: F.body });
    });
    x -= gap;
  });
  footer(s, 19);
}

/* ───────── 20 · build path ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "مسیر ساخت", "آنچه پیش از فروش باید ساخته شود");
  const items = [
    ["ذخیرهٔ پیشرفت روی سرور", "الان در مرورگر است"],
    ["جدول اشتراک و حق دسترسی", "پیش‌نیاز هر پرداخت"],
    ["درگاه پرداخت + تأیید سمت سرور", "بدون callback، خرید ناقص"],
    ["صفحهٔ پرداخت و «پرو فعال شد»", "دو صفحهٔ تبدیل"],
    ["مدیریت اشتراک در پروفایل", "تمدید، لغو، فاکتور"],
    ["صدا و بازخورد تلفظ", "ارزش اصلی پرو"],
  ];
  const w = 3.5, gap = 0.32;
  items.forEach(([t, m], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = R - w - col * (w + gap);
    const y = 2.5 + row * 1.85;
    tx(s, fa(String(i + 1)), { x: x + w - 0.5, y, w: 0.5, h: 0.5, fontSize: 13, color: C.gold, fontFace: F.hero, ltr: true, align: "right" });
    tx(s, t, { x, y: y + 0.5, w, h: 0.44, fontSize: 13.5, color: C.ink, fontFace: F.head });
    tx(s, m, { x, y: y + 0.94, w: w - 0.2, h: 0.32, fontSize: 10.5, color: C.muted, fontFace: F.body });
  });
  footer(s, 20);
}

/* ───────── 21 · course roadmap ───────── */
{
  const s = pptx.addSlide(); bg(s, C.cream);
  head(s, "ضمیمه · تکالیف دوره", "دوازده گام تا MVP");
  const phases = [
    {
      t: "فاز ۱ — سند و پروتوتایپ",
      items: [
        ["سند اولیهٔ SaaS", "متن word یا txt، هم‌راستا با موضوع فعالیت"],
        ["پرامپت پروتوتایپ", "ساخت با چت‌بات هوش مصنوعی، زیر ۲۰۰۰ کاراکتر"],
        ["نسخهٔ اول در Figma", "ساخت، Publish و گرفتن لینک"],
        ["فیچرها و باگ‌های MVP", "لیست کن، به Figma بده و اصلاح کن"],
      ],
    },
    {
      t: "فاز ۲ — کد و دیپلوی",
      items: [
        ["ذخیرهٔ کد پروتوتایپ", "دانلود و نگه‌داری خروجی"],
        ["مخزن گیت‌هاب", "ثبت‌نام و ساخت repo به نام پروژه"],
        ["اتصال Code Agent", "ایمنت به مخزن وصل می‌شود"],
        ["MVP روی GitHub Pages", "وب‌اپ Next.js و دیپلوی با Pages"],
      ],
    },
    {
      t: "فاز ۳ — سرور و محتوا",
      items: [
        ["لینک خروجی Pages", "آدرس زنده برای جلسهٔ بعد"],
        ["سرور لیارا", "لینوکسی، متصل به ایجنت، اپ روی آن"],
        ["مینی‌دورهٔ ویدیویی", "ویدیو، ترجیحاً با تصویر خودت"],
        ["ورود و ثبت‌نام", "بی‌اشکال کار کند؛ بقیه لازم نیست"],
      ],
    },
  ];
  const w = 3.35, gap = 0.42;
  phases.forEach(({ t, items }, ci) => {
    const x = R - w - ci * (w + gap);
    tx(s, t, { x, y: 2.08, w, h: 0.3, fontSize: 10.5, color: C.amber, fontFace: F.mid });
    rule(s, x + w - 0.45, 2.44, 0.45, C.gold, 0.03);
    items.forEach(([title, detail], i) => {
      const n = ci * 4 + i + 1;
      const y = 2.62 + i * 1.02;
      tx(s, fa(String(n)), { x: x + w - 0.4, y, w: 0.4, h: 0.34, fontSize: 11, color: C.gold, fontFace: F.hero, align: "right" });
      tx(s, title, { x, y: y + 0.01, w: w - 0.52, h: 0.34, fontSize: 12.5, color: C.ink, fontFace: F.head });
      tx(s, detail, { x, y: y + 0.37, w: w - 0.2, h: 0.5, fontSize: 10, color: C.muted, fontFace: F.body, ls: 1.3 });
    });
  });
  footer(s, 21);
}

/* ───────── 22 · roster status ───────── */
{
  const s = pptx.addSlide(); bg(s, C.deep);
  head(s, "وضعیت · آذر ۱۴۰۵", "چه چیزی زنده است، چه چیزی مانده", true);
  const rows = [
    {
      tag: "انجام شد", col: C.green, bgc: "133B2E",
      t: "۱، ۶–۹ — از سند تا لینک زنده",
      d: "مخزن گیت‌هاب، ایجنت متصل، وب‌اپ Next.js روی Pages: ahura2009.github.io/Leo-Learn",
    },
    {
      tag: "در جریان", col: C.gold, bgc: "41340D",
      t: "۱۰ — سرور لیارا",
      d: "هر دو برنامهٔ leo-learn و leo-auth ساخته شده‌اند، ولی هنوز هیچ نسخه‌ای بالا نیست (۵۰۲)",
    },
    {
      tag: "نیمه", col: "8FA1BE", bgc: "1E3459",
      t: "۱۲ — ورود و ثبت‌نام",
      d: "UI و API آماده است؛ روی دامنهٔ زنده به سرور auth وصل نیست",
    },
    {
      tag: "مانده", col: "E08A7A", bgc: "3A2224",
      t: "۲–۵ و ۱۱ — پرامپت، Figma، ذخیرهٔ کد، ویدیو",
      d: "فیچر و باگ MVP، خروجی Figma و مینی‌دورهٔ ویدیویی هنوز آماده نیست",
    },
  ];
  rows.forEach(({ tag, col, bgc, t, d }, i) => {
    const y = 2.16 + i * 0.98;
    card(s, L + 0.1, y, CW - 0.2, 0.86, { fill: C.deepSoft, line: "24406F" });
    s.addShape("roundRect", { x: R - 1.55, y: y + 0.22, w: 1.25, h: 0.3, rectRadius: 0.15, fill: { color: bgc }, line: { color: bgc, width: 0 } });
    tx(s, tag, { x: R - 1.55, y: y + 0.22, w: 1.25, h: 0.3, align: "center", fontSize: 8.5, color: col, fontFace: F.bodyM });
    tx(s, t, { x: L + 0.34, y: y + 0.02, w: CW - 2.25, h: 0.44, fontSize: 12.5, color: C.white, fontFace: F.head });
    tx(s, d, { x: L + 0.34, y: y + 0.44, w: CW - 2.25, h: 0.32, fontSize: 9.5, color: "A9B7CE", fontFace: F.body });
  });
  tx(s, "قدم بعدی: دیپلوی leo-auth، اتصال AUTH_API_URL به Pages، و ساخت ویدیوی مینی‌دوره.", {
    x: L + 0.1, y: 6.28, w: CW - 0.2, h: 0.32, fontSize: 10.5, color: C.gold, fontFace: F.mid,
  });
  footer(s, 22, true);
}

/* ───────── 23 · close ───────── */
{
  const s = pptx.addSlide(); bg(s, C.deep);
  s.addShape("ellipse", { x: -2.8, y: 3.3, w: 6.8, h: 6.8, fill: { color: C.deep }, line: { color: "1B3160", width: 1 } });
  s.addImage({ path: MASCOT, x: 1.0, y: 2.6, w: 3.0, h: 3.0 });
  tx(s, "پایان", { x: 5.4, y: 2.2, w: 7.0, h: 0.3, fontSize: 11.5, color: C.gold, fontFace: F.mid });
  tx(s, "لئو لرن", { x: 5.4, y: 2.6, w: 7.0, h: 1.0, fontSize: 44, color: C.white, fontFace: F.hero });
  rule(s, R - 1.2, 3.72, 1.2, C.gold, 0.05);
  tx(s, "آذر ۱۴۰۵", { x: 5.4, y: 3.92, w: 7.0, h: 0.36, fontSize: 13, color: "A9B7CE", fontFace: F.body });
  s.addImage({ path: "assets/leo-wordmark.png", x: R - 1.35, y: 5.95, w: 1.35, h: 1.04 });
}

await pptx.writeFile({ fileName: "Leo-Learn-Strategy.pptx" });
console.log("built");
