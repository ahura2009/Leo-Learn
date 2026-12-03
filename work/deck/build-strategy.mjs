import PptxGenJS from "pptxgenjs";

const W = 13.333, H = 7.5;
const R = 12.433, L = 0.9;
const CW = R - L;

/* یک پالت برای همهٔ اسلایدها: سرمه‌ای مات، متن روشن، طلایی به‌عنوان تنها لهجه. */
const C = {
  deep: "071633",
  deepSoft: "0F2450",
  line: "24406F",
  white: "FFFFFF",
  text: "C3CEDF",
  muted: "8296B4",
  faint: "5E6E8C",
  gold: "F4BD0D",
  green: "4CC290",
  red: "EE8A7E",
  blue: "93B4E6",
};

/* تیترها و متن درشت با Dana، متن با IRANYekan. */
const F = {
  display: "Dana ExtraBold",
  head: "Dana DemiBold",
  body: "IRANYekan",
  bodyM: "IRANYekan Medium",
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
    fontSize: o.fontSize ?? 12.5,
    color: o.color ?? C.text,
    bold: o.bold ?? false,
    ...(o.ls ? { lineSpacingMultiple: o.ls } : {}),
  });
};

const rule = (s, x, y, w, color = C.gold, h = 0.045) =>
  s.addShape("rect", { x, y, w, h, fill: { color }, line: { width: 0 } });

const card = (s, x, y, w, h, o = {}) =>
  s.addShape("roundRect", {
    x, y, w, h, rectRadius: o.radius ?? 0.06,
    fill: { color: o.fill ?? C.deepSoft },
    line: { color: o.line ?? C.line, width: o.lw ?? 0.75 },
    shadow: { type: "none" },
  });

const bg = (s, color = C.deep) => { s.background = { color }; };

const head = (s, kicker, title) => {
  tx(s, kicker, { x: R - 8.6, y: 0.6, w: 8.6, h: 0.3, fontSize: 10.5, color: C.gold, fontFace: F.bodyM });
  tx(s, title, { x: R - 11.53, y: 0.96, w: 11.53, h: 0.78, fontSize: 30, color: C.white, fontFace: F.display });
  rule(s, R - 0.9, 1.9, 0.9, C.gold, 0.045);
};

const footer = (s, n) => {
  tx(s, "Leo Lern", { x: R - 3.0, y: H - 0.5, w: 3.0, h: 0.26, fontSize: 8.5, color: C.faint, fontFace: F.bodyM, ltr: true, align: "right" });
  tx(s, fa(String(n).padStart(2, "0")), { x: 0.78, y: H - 0.5, w: 0.5, h: 0.26, fontSize: 8.5, color: C.faint, fontFace: F.bodyM, align: "left", ltr: true });
};

const arcs = (s) => {
  s.addShape("ellipse", { x: 8.6, y: -2.9, w: 8.2, h: 8.2, fill: { color: C.deep }, line: { color: C.line, width: 0.75 } });
  s.addShape("ellipse", { x: 9.8, y: -1.7, w: 5.8, h: 5.8, fill: { color: C.deep }, line: { color: C.line, width: 0.75 } });
};

/* ───────── 1 · cover ───────── */
{
  const s = pptx.addSlide(); bg(s);
  arcs(s);
  s.addShape("ellipse", { x: -3.4, y: 3.9, w: 7.0, h: 7.0, fill: { color: C.deep }, line: { color: C.line, width: 0.75 } });

  tx(s, "استراتژی محصول و بازار", { x: 4.9, y: 1.5, w: 7.5, h: 0.32, fontSize: 11.5, color: C.gold, fontFace: F.bodyM });
  tx(s, "از تحلیل رقبا", { x: 4.9, y: 1.98, w: 7.5, h: 0.9, fontSize: 44, color: C.white, fontFace: F.display });
  tx(s, "تا فروش اشتراک", { x: 4.9, y: 2.84, w: 7.5, h: 0.9, fontSize: 44, color: C.white, fontFace: F.display });
  rule(s, R - 2.6, 4.02, 2.6, C.gold, 0.06);
  tx(s, "سند محصول · آذر ۱۴۰۵", { x: 4.9, y: 4.22, w: 7.5, h: 0.34, fontSize: 12.5, color: C.muted, fontFace: F.body });

  tx(s, "تحلیل رقبا      مدل درآمدی      مخاطب هدف      قیمت‌گذاری      جریان کاربر", {
    x: 4.9, y: 6.35, w: 7.5, h: 0.3, fontSize: 9.5, color: C.faint, fontFace: F.bodyM,
  });
  s.addImage({ path: "assets/leo-wordmark.png", x: 1.75, y: 5.5, w: 1.3, h: 1.0 });
}

/* ───────── 2 · contents ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "فهرست", "شش بخش");
  const items = [
    ["۰۱", "تحلیل رقبا", "پنج رقیب و جای خالی بازار"],
    ["۰۲", "مدل درآمدی", "چهار لایه و اقتصاد واحد"],
    ["۰۳", "مخاطب هدف", "پنج بخش و یک پرسونا"],
    ["۰۴", "قیمت‌گذاری", "چهار پلن و لنگر قیمتی"],
    ["۰۵", "جریان کاربر", "سه مسیر، پیش از فروش"],
    ["۰۶", "مسیر ساخت", "آنچه تا فروش لازم است"],
  ];
  const w = 1.79, gap = 0.16;
  let x = R;
  items.forEach(([n, t, d]) => {
    x -= w;
    card(s, x, 2.44, w, 2.95);
    tx(s, n, { x: x + 0.24, y: 2.62, w: w - 0.48, h: 0.32, fontSize: 12, color: C.gold, fontFace: F.display, ltr: true, align: "right" });
    tx(s, t, { x: x + 0.24, y: 3.05, w: w - 0.4, h: 0.9, fontSize: 15.5, color: C.white, fontFace: F.head, ls: 1.25 });
    tx(s, d, { x: x + 0.24, y: 4.35, w: w - 0.36, h: 0.8, fontSize: 9.5, color: C.muted, fontFace: F.body, ls: 1.35 });
    x -= gap;
  });
  footer(s, 2);
}

/* ───────── 3 · five decisions ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · خلاصه", "پنج تصمیم کلیدی");
  const items = [
    ["مزیت ما شخصیت است، نه هوش مصنوعی", "تاکینو همان AI را دارد؛ لئو را ندارد."],
    ["قیمت شفاف، تفاوت ما با رقیب اصلی است", "عدد روی صفحهٔ اول."],
    ["درآمد روی اشتراک سالانه بسته می‌شود", "پلن پرچم: ۲٬۹۹۰٬۰۰۰ تومان."],
    ["مخاطب اول: «می‌فهمم ولی نمی‌توانم حرف بزنم»", "۲۰ تا ۳۵ ساله، با یک مهلت واقعی."],
    ["پرداخت بعد از اولین سناریوی کامل", "دیوار پرداخت در پایان، نه قبل."],
  ];
  items.forEach(([t, m], i) => {
    const y = 2.36 + i * 0.88;
    tx(s, fa(String(i + 1)), { x: R - 0.62, y, w: 0.62, h: 0.62, fontSize: 15, color: C.gold, fontFace: F.display, align: "center", ltr: true });
    tx(s, t, { x: 1.1, y: y + 0.02, w: R - 2.35, h: 0.4, fontSize: 16, color: C.white, fontFace: F.head });
    tx(s, m, { x: 1.1, y: y + 0.42, w: R - 2.35, h: 0.3, fontSize: 11, color: C.muted, fontFace: F.body });
    if (i < items.length - 1) rule(s, 1.1, y + 0.8, R - 2.3, C.line, 0.012);
  });
  footer(s, 3);
}

/* ───────── 4 · market problem ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · مسئلهٔ بازار", "محتوا زیاد است، تمرین مکالمه کم");
  const items = [
    ["فهم بدون گفتار", "سال‌ها خوانده‌اند و واژه می‌دانند، اما در موقعیت واقعی جمله نمی‌سازند."],
    ["ترس از قضاوت", "کلاس و معلم انسانی برای بسیاری عرصهٔ خجالت است، نه تمرین."],
    ["نبودِ نقش مقابل", "کسی نیست که نقش گارسون یا مصاحبه‌گر را بازی کند."],
  ];
  const w = 3.6, gap = 0.35;
  let x = R;
  items.forEach(([t, m]) => {
    x -= w;
    card(s, x, 2.3, w, 3.35, { fill: C.deep });
    rule(s, x + w - 0.5, 2.6, 0.5, C.gold, 0.04);
    tx(s, t, { x, y: 2.82, w: w - 0.2, h: 0.44, fontSize: 17, color: C.white, fontFace: F.head });
    tx(s, m, { x, y: 3.36, w: w - 0.35, h: 1.5, fontSize: 11.5, color: C.text, fontFace: F.body, ls: 1.5 });
    x -= gap;
  });
  footer(s, 4);
}

/* ───────── 5 · three competitors ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · تحلیل رقبا", "سه رقیب اصلی");
  const items = [
    ["تاکینو", "مکالمهٔ آزاد با هوش مصنوعی", "نزدیک‌ترین رقیب", C.gold],
    ["شیوا", "محتوا و خودآموزی، فقط اندروید", "بیشترین نصب", C.blue],
    ["روشینا", "معلم هوشمند چندسکویی", "شفاف‌ترین قیمت", C.green],
  ];
  const w = 3.6, gap = 0.35;
  let x = R;
  items.forEach(([n, d, tag, col]) => {
    x -= w;
    card(s, x, 2.3, w, 3.3);
    s.addShape("roundRect", { x: x + w - 1.72, y: 2.52, w: 1.4, h: 0.32, rectRadius: 0.16, fill: { color: C.deep }, line: { color: col, width: 0.75 } });
    tx(s, tag, { x: x + w - 1.72, y: 2.52, w: 1.4, h: 0.32, align: "center", fontSize: 8.5, color: col, fontFace: F.bodyM });
    tx(s, n, { x: x + 0.26, y: 3.1, w: w - 0.5, h: 0.5, fontSize: 20, color: C.white, fontFace: F.head });
    tx(s, d, { x: x + 0.26, y: 3.78, w: w - 0.5, h: 0.9, fontSize: 12, color: C.text, fontFace: F.body, ls: 1.45 });
    x -= gap;
  });
  footer(s, 5);
}

/* ───────── 6 · talkino ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · رقیب ۱ · talkinoo.ir", "تاکینو");
  const nums = [["۱۵۸", "سناریو"], ["۱٬۲۰۰+", "جملهٔ کاربردی"], ["۲۵۰", "موضوع"], ["A0–B2", "سطح"]];
  const w = 2.55, gap = 0.3;
  let x = R;
  nums.forEach(([a, b]) => {
    x -= w;
    tx(s, a, { x, y: 2.3, w, h: 0.7, fontSize: 30, color: C.white, fontFace: F.display, ltr: /[A-Za-z]/.test(a), align: /[A-Za-z]/.test(a) ? "center" : "right" });
    tx(s, b, { x, y: 3.0, w, h: 0.3, fontSize: 11, color: C.muted, fontFace: F.body });
    x -= gap;
  });
  const cols = [
    ["نقاط قوت", C.green, ["بازخورد فوری و فارسی", "حلقهٔ عادت کامل", "کانال سازمانی و هدیه", "نسخهٔ وب برای آیفون"]],
    ["نقاط ضعف", C.red, ["قیمت روی سایت نیست", "سقف محتوا B2", "سهمیهٔ رایگان کم", "آواتار: ابزار، نه همراه"]],
  ];
  cols.forEach(([t, col, list], i) => {
    const cx = i === 0 ? L + 0.05 : 6.95;
    const cw = 5.45;
    rule(s, cx + cw - 0.5, 3.96, 0.5, col, 0.035);
    tx(s, t, { x: cx, y: 4.1, w: cw, h: 0.36, fontSize: 12, color: col, fontFace: F.head });
    list.forEach((li, j) =>
      tx(s, li, { x: cx, y: 4.56 + j * 0.44, w: cw - 0.25, h: 0.34, fontSize: 11, color: C.text, fontFace: F.body })
    );
  });
  footer(s, 6);
}

/* ───────── 7 · shiva ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · رقیب ۲ · shivaapp.ir", "شیوا");
  const nums = [["۵۰۰ هزار+", "نصب اندروید"], ["۱۵٬۰۰۰", "واژه"], ["A1–C1", "سطح"], ["اندروید", "تنها پلتفرم"]];
  const w = 2.55, gap = 0.3;
  let x = R;
  nums.forEach(([a, b]) => {
    x -= w;
    tx(s, a, { x, y: 2.3, w, h: 0.7, fontSize: 26, color: C.white, fontFace: F.display, ltr: /[A-Za-z0-9]/.test(a), align: /[A-Za-z0-9]/.test(a) ? "center" : "right" });
    tx(s, b, { x, y: 3.0, w, h: 0.3, fontSize: 11, color: C.muted, fontFace: F.body });
    x -= gap;
  });
  const cols = [
    ["نقاط قوت", C.green, ["پوشش کامل مهارت‌ها", "رایگان یا ارزان", "بر پایهٔ Interchange و ۵۰۴", "سئو و ترافیک ارگانیک"]],
    ["نقاط ضعف", C.red, ["درس‌محور، نه موقعیت‌محور", "فقط اندروید", "مکالمه، هستهٔ محصول نیست", "وابسته به مارکت‌های ایرانی"]],
  ];
  cols.forEach(([t, col, list], i) => {
    const cx = i === 0 ? L + 0.05 : 6.95;
    const cw = 5.45;
    rule(s, cx + cw - 0.5, 3.96, 0.5, col, 0.035);
    tx(s, t, { x: cx, y: 4.1, w: cw, h: 0.36, fontSize: 12, color: col, fontFace: F.head });
    list.forEach((li, j) =>
      tx(s, li, { x: cx, y: 4.56 + j * 0.44, w: cw - 0.25, h: 0.34, fontSize: 11, color: C.text, fontFace: F.body })
    );
  });
  footer(s, 7);
}

/* ───────── 8 · roshina ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · رقیب ۳ · roshinayar.ir", "روشینا");
  const rows = [["یک‌ماهه", "۱۴۹٬۰۰۰"], ["سه‌ماهه", "۳۴۹٬۰۰۰"], ["شش‌ماهه", "۵۹۹٬۰۰۰"], ["یک‌ساله", "۹۹۰٬۰۰۰"], ["پک جامع", "۱٬۹۹۰٬۰۰۰"]];
  const px = L + 0.05, pw = 4.7;
  card(s, px, 2.3, pw, 3.5);
  rows.forEach(([k, v], i) => {
    const y = 2.5 + i * 0.64;
    tx(s, k, { x: px + 0.38, y, w: 1.45, h: 0.5, fontSize: 11.5, color: C.text, fontFace: F.body });
    tx(s, v, { x: px + 2.0, y, w: pw - 2.4, h: 0.5, fontSize: 15, color: C.white, fontFace: F.head, ltr: true, align: "left" });
    if (i < rows.length - 1) rule(s, px + 0.38, y + 0.56, pw - 0.76, C.line, 0.01);
  });
  const rx = 6.0, rw = R - rx;
  rule(s, rx + rw - 0.5, 2.36, 0.5, C.green, 0.035);
  tx(s, "نقاط قوت", { x: rx, y: 2.5, w: rw, h: 0.34, fontSize: 12, color: C.green, fontFace: F.head });
  ["شفاف‌ترین قیمت بازار", "۱۰ سطح تا M4", "ویندوز آفلاین + موبایل + تلگرام", "فلش‌کارت FSRS"].forEach((t, i) =>
    tx(s, t, { x: rx, y: 2.92 + i * 0.42, w: rw - 0.25, h: 0.32, fontSize: 11, color: C.text, fontFace: F.body })
  );
  rule(s, rx + rw - 0.5, 4.76, 0.5, C.red, 0.035);
  tx(s, "نقاط ضعف", { x: rx, y: 4.9, w: rw, h: 0.34, fontSize: 12, color: C.red, fontFace: F.head });
  ["قفل روی یک دستگاه", "برند نوپا، بدون شاهد اجتماعی", "وابستگی به تلگرام", "پک مادام‌العمر، درآمد آینده"].forEach((t, i) =>
    tx(s, t, { x: rx, y: 5.32 + i * 0.42, w: rw - 0.25, h: 0.32, fontSize: 11, color: C.text, fontFace: F.body })
  );
  footer(s, 8);
}

/* ───────── 9 · comparison ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · جمع‌بندی رقبا", "مقایسهٔ رقبا");
  const cols = ["معیار", "تاکینو", "شیوا", "روشینا", "لئو لرن"];
  const rows = [
    ["هستهٔ محصول", "مکالمه با AI", "محتوا", "معلم AI", "مکالمهٔ داستانی"],
    ["سطح", "A0–B2", "A1–C1", "A1–M4", "A1–B1"],
    ["سناریو", "۱۵۸", "—", "چند", "۶"],
    ["قیمت شفاف", "خیر", "خیر", "بله", "بله"],
    ["سالانه (تومان)", "نامعلوم", "—", "۹۹۰٬۰۰۰", "۲٬۹۹۰٬۰۰۰"],
  ];
  const x = L + 0.05, w = R - x;
  const cw = [2.2, 2.3, 2.3, 2.3, 2.43];
  const xs = []; let acc = x + w;
  cw.forEach((c) => { acc -= c; xs.push(acc); });

  s.addShape("rect", { x, y: 2.28, w, h: 0.54, fill: { color: C.deepSoft }, line: { color: C.line, width: 0.75 } });
  cols.forEach((c, i) => tx(s, c, { x: xs[i], y: 2.28, w: cw[i], h: 0.54, align: "center", fontSize: 11, color: i === 4 ? C.gold : C.muted, fontFace: F.head }));

  rows.forEach((r, ri) => {
    const y = 2.82 + ri * 0.68;
    s.addShape("rect", { x, y, w, h: 0.68, fill: { color: ri % 2 ? C.deep : C.deepSoft }, line: { color: C.line, width: 0.75 } });
    r.forEach((cell, ci) =>
      tx(s, cell, {
        x: xs[ci], y, w: cw[ci], h: 0.68, align: "center",
        fontSize: 10.5,
        color: ci === 0 ? C.muted : ci === 4 ? C.gold : C.text,
        fontFace: ci === 4 ? F.bodyM : F.body,
        ltr: ci > 0 && /^[A-Za-z0-9۰-۹٬—–\-\/ ]+$/.test(cell) && /[A-Za-z0-9۰-۹]/.test(cell),
      })
    );
  });
  footer(s, 9);
}

/* ───────── 10 · positioning ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۱ · جای خالی بازار", "شش مزیت نسبت به رقبا");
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
    const w = 3.6, x = R - w - col * (w + 0.33);
    const y = 2.36 + row * 1.95;
    card(s, x, y, w, 1.75, { fill: C.deep });
    rule(s, x + w - 0.45, y + 0.26, 0.45, C.gold, 0.035);
    tx(s, t, { x, y: y + 0.42, w: w - 0.2, h: 0.4, fontSize: 15, color: C.white, fontFace: F.head });
    tx(s, m, { x, y: y + 0.88, w: w - 0.35, h: 0.7, fontSize: 11, color: C.text, fontFace: F.body, ls: 1.4 });
  });
  footer(s, 10);
}

/* ───────── 11 · revenue layers ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۲ · مدل درآمدی", "چهار لایهٔ درآمد");
  const items = [
    ["۷۵٪", "اشتراک فردی", C.white],
    ["۲۰٪", "سازمانی و آموزشی", C.green],
    ["۵٪", "هدیه و کد اشتراک", C.gold],
    ["—", "پک تخصصی و خانواده", C.muted],
  ];
  items.forEach(([p, t, col], i) => {
    const y = 2.46 + i * 1.02;
    tx(s, p, { x: R - 1.7, y, w: 1.7, h: 0.62, fontSize: 30, color: col, fontFace: F.display, ltr: true, align: "right" });
    tx(s, t, { x: 4.9, y, w: R - 1.95 - 4.9, h: 0.62, fontSize: 16, color: C.white, fontFace: F.head });
    rule(s, 4.9, y + 0.76, R - 1.95 - 4.9, C.line, 0.012);
  });
  tx(s, "سازمانی: صندلی ۴۵ هزار تومان در ماه، حداقل ۵۰ صندلی.", { x: L + 0.05, y: 6.4, w: CW - 0.1, h: 0.32, fontSize: 10.5, color: C.muted, fontFace: F.body });
  footer(s, 11);
}

/* ───────── 12 · unit economics ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۲ · اقتصاد واحد", "هزینهٔ ماهانهٔ هر کاربر");
  const rows = [
    ["هوش مصنوعی — گفتار، مدل، صدا", "۱۲٬۶۰۰"],
    ["سرور، پهنای باند و ذخیره‌سازی", "۶٬۶۰۰"],
    ["پیامک ورود و بازیابی", "۱٬۲۰۰"],
    ["پشتیبانی", "۴٬۸۰۰"],
    ["کارمزد درگاه پرداخت", "۶٬۰۰۰"],
    ["ابزارها و هزینه‌های سرشکن", "۲٬۶۰۰"],
  ];
  const x = L + 0.05, w = 7.55, vw = 1.55;
  rows.forEach(([k, v], i) => {
    const y = 2.26 + i * 0.58;
    tx(s, k, { x, y, w: w - vw - 0.2, h: 0.5, fontSize: 12, color: C.text, fontFace: F.body });
    tx(s, v, { x: x + w - vw, y, w: vw, h: 0.5, fontSize: 12.5, color: C.white, fontFace: F.bodyM, ltr: true, align: "right" });
    rule(s, x, y + 0.52, w, C.line, 0.01);
  });
  tx(s, "جمع", { x, y: 5.92, w: w - vw - 0.2, h: 0.6, fontSize: 13, color: C.gold, fontFace: F.head });
  tx(s, "۳۳٬۸۰۰", { x: x + w - vw, y: 5.92, w: vw, h: 0.6, fontSize: 16, color: C.gold, fontFace: F.display, ltr: true, align: "right" });
  tx(s, "بر پایهٔ ۱۲۰ دقیقه گفتگو و ۲۰ جلسهٔ فعال در ماه؛ کاربر پرداخت‌کننده.", { x, y: 6.62, w: w + 0.4, h: 0.3, fontSize: 9.5, color: C.muted, fontFace: F.body });

  card(s, 8.8, 2.3, R - 8.8, 3.7);
  tx(s, "کاربر رایگان", { x: 9.1, y: 2.54, w: R - 9.4, h: 0.32, fontSize: 10.5, color: C.muted, fontFace: F.body });
  tx(s, "۴٬۲۰۰", { x: 9.1, y: 2.9, w: R - 9.4, h: 0.86, fontSize: 40, color: C.white, fontFace: F.display, ltr: true, align: "right" });
  tx(s, "تومان در ماه", { x: 9.1, y: 3.78, w: R - 9.4, h: 0.3, fontSize: 11, color: C.text, fontFace: F.body });
  tx(s, "با ۲۰ هزار کاربر رایگان، ماهی ۸۴ میلیون تومان.", { x: 9.1, y: 4.6, w: R - 9.4, h: 1.1, fontSize: 10.5, color: C.muted, fontFace: F.body, ls: 1.4 });
  footer(s, 12);
}

/* ───────── 13 · margin + LTV ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۲ · حاشیهٔ سود", "حاشیهٔ سود هر پلن");
  const plans = [["ماهانه", "۹۰٪"], ["سه‌ماهه", "۸۹٪"], ["سالانه", "۸۶٪"]];
  plans.forEach(([k, v], i) => {
    const x = R - 3.5 - i * 3.65;
    tx(s, v, { x, y: 2.25, w: 3.5, h: 0.9, fontSize: 44, color: i === 2 ? C.gold : C.white, fontFace: F.display, ltr: true, align: "right" });
    tx(s, k, { x, y: 3.18, w: 3.5, h: 0.34, fontSize: 12, color: C.muted, fontFace: F.body });
  });
  const facts = [
    ["LTV", "۱٬۸۰۰ هزار تومان", "با ریزش ماهانهٔ ۱۲٪"],
    ["سقف CAC", "۶۰۰ هزار تومان", "یک‌سوم ارزش عمر"],
    ["سربه‌سر", "۸۰ مشترک", "برای پوشش هزینهٔ ثابت"],
  ];
  const w = 3.6, gap = 0.33;
  let x = R;
  facts.forEach(([k, v, m]) => {
    x -= w;
    card(s, x, 4.28, w, 1.8);
    tx(s, k, { x: x + 0.26, y: 4.46, w: w - 0.5, h: 0.3, fontSize: 10, color: C.gold, fontFace: F.bodyM });
    tx(s, v, { x: x + 0.26, y: 4.8, w: w - 0.5, h: 0.46, fontSize: 17, color: C.white, fontFace: F.head });
    tx(s, m, { x: x + 0.26, y: 5.32, w: w - 0.5, h: 0.3, fontSize: 10, color: C.muted, fontFace: F.body });
    x -= gap;
  });
  footer(s, 13);
}

/* ───────── 14 · funnel ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۳ · قیف تبدیل", "قیف تبدیل");
  const rows = [
    ["بازدید لندینگ", "۱۰۰٪", 1.0],
    ["ثبت‌نام", "۳۵٪", 0.35],
    ["تکمیل تعیین سطح", "۲۵٪", 0.25],
    ["اولین سناریوی کامل", "۱۵٪", 0.15],
    ["خرید اشتراک", "۴–۸٪", 0.08],
  ];
  const x = L + 0.05, maxW = R - x - 3.3;
  rows.forEach(([k, v, p], i) => {
    const y = 2.36 + i * 0.82;
    tx(s, k, { x: R - 3.1, y, w: 3.1, h: 0.5, fontSize: 12, color: C.text, fontFace: F.body });
    s.addShape("roundRect", {
      x: x + maxW - maxW * p, y: y + 0.04, w: maxW * p, h: 0.42, rectRadius: 0.06,
      fill: { color: i === rows.length - 1 ? C.gold : C.deepSoft }, line: { color: i === rows.length - 1 ? C.gold : C.line, width: 0.5 },
    });
    tx(s, v, { x: p > 0.9 ? x + 0.22 : x + maxW - maxW * p - 1.2, y, w: 1.1, h: 0.5, fontSize: 10.5, color: p > 0.9 ? C.white : C.muted, fontFace: F.bodyM, align: "left", ltr: true });
  });
  tx(s, "کل قیف: ۲ تا ۴ درصد.", { x, y: 6.4, w: CW - 0.1, h: 0.3, fontSize: 10.5, color: C.gold, fontFace: F.bodyM });
  footer(s, 14);
}

/* ───────── 15 · segments ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۳ · مخاطب هدف", "پنج بخش از مخاطب هدف");
  const segs = [
    ["۵۰٪", "«می‌فهمم ولی نمی‌توانم حرف بزنم»", "۲۰ تا ۳۵ ساله · A2–B1"],
    ["۲۵٪", "شاغل حرفه‌ای با نیاز کاری", "۲۸ تا ۴۰ ساله"],
    ["۱۵٪", "دانشجو و متقاضی مهاجرت", "۱۸ تا ۲۵ ساله"],
    ["۵٪", "تازه‌کار مطلق", "ورودی رایگان"],
    ["۵٪", "سازمان و آموزشگاه", "درآمد پایدارتر"],
  ];
  const x = L + 0.05, w = R - x;
  segs.forEach(([p, t, m], i) => {
    const y = 2.32 + i * 0.82;
    tx(s, p, { x: R - 1.5, y, w: 1.5, h: 0.56, fontSize: 19, color: i === 0 ? C.gold : C.white, fontFace: F.display, ltr: true, align: "right" });
    tx(s, t, { x: 5.1, y: y + 0.02, w: R - 1.8 - 5.1, h: 0.34, fontSize: 13.5, color: C.white, fontFace: F.head });
    tx(s, m, { x: 5.1, y: y + 0.36, w: R - 1.8 - 5.1, h: 0.26, fontSize: 10, color: C.muted, fontFace: F.body });
    if (i < 4) rule(s, 5.1, y + 0.72, R - 1.8 - 5.1, C.line, 0.012);
  });
  footer(s, 15);
}

/* ───────── 16 · persona ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۳ · پرسونا", "سارا، ۲۷ ساله");
  tx(s, "«کلمه‌ها را می‌دانم، ولی جمله نمی‌سازم. جلوی مصاحبه‌گر قفل می‌کنم.»", {
    x: 4.5, y: 2.3, w: R - 4.5, h: 1.5, fontSize: 21, color: C.white, fontFace: F.head, ls: 1.5,
  });
  const facts = [
    ["وضعیت", "برای مصاحبهٔ یک شرکت بین‌المللی دعوت شده."],
    ["درد", "در موقعیت واقعی قفل می‌کند؛ وقت کلاس ندارد."],
    ["می‌خواهد", "تمرین مصاحبه و بازخورد فوری — همان روز."],
    ["پرداخت", "۱۰۰ تا ۲۰۰ هزار تومان در ماه."],
  ];
  facts.forEach(([k, v], i) => {
    const y = 4.2 + i * 0.66;
    tx(s, k, { x: R - 1.9, y, w: 1.9, h: 0.4, fontSize: 10, color: C.gold, fontFace: F.bodyM });
    tx(s, v, { x: 4.5, y, w: R - 2.2 - 4.5, h: 0.4, fontSize: 11, color: C.text, fontFace: F.body });
  });
  footer(s, 16);
}

/* ───────── 17 · plans ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۴ · قیمت‌گذاری", "چهار پلن قیمتی");
  const plans = [
    ["رایگان", "۰", "برای همیشه", ["۳ سناریوی اول", "۱ گفتگوی آزاد در روز"]],
    ["ماهانه", "۳۴۹٬۰۰۰", "هر ماه", ["همهٔ سناریوها", "بازخورد تلفظ"]],
    ["سالانه", "۲٬۹۹۰٬۰۰۰", "معادل ۲۴۹ هزار در ماه", ["همهٔ امکانات پرو", "۲۹٪ صرفه‌جویی"]],
    ["بنیان‌گذاران", "۹٬۹۰۰٬۰۰۰", "مادام‌العمر · فقط ۱۰۰ نفر", ["دسترسی دائمی", "نشان بنیان‌گذار"]],
  ];
  const w = 2.75, gap = 0.2;
  let x = R;
  plans.forEach(([n, p, m, list], i) => {
    x -= w;
    const hot = i === 2;
    card(s, x, 2.34, w, 3.4, { fill: hot ? "122A55" : C.deepSoft, line: hot ? C.gold : C.line, lw: hot ? 1.25 : 0.75 });
    tx(s, n, { x: x + 0.26, y: 2.54, w: w - 0.52, h: 0.34, fontSize: 11, color: hot ? C.gold : C.muted, fontFace: F.bodyM });
    tx(s, p, { x: x + 0.26, y: 2.94, w: w - 0.52, h: 0.6, fontSize: i === 0 ? 25 : 23, color: C.white, fontFace: F.display, ltr: true, align: "right" });
    tx(s, m, { x: x + 0.26, y: 3.56, w: w - 0.52, h: 0.3, fontSize: 9, color: C.muted, fontFace: F.body });
    rule(s, x + 0.26, 3.98, w - 0.52, hot ? C.gold : C.line, 0.012);
    list.forEach((li, j) =>
      tx(s, li, { x: x + 0.26, y: 4.16 + j * 0.4, w: w - 0.5, h: 0.3, fontSize: 10, color: hot ? C.white : C.text, fontFace: F.body })
    );
    x -= gap;
  });
  tx(s, "سه‌ماهه: ۹۶۹ هزار تومان — معادل ۳۲۳ هزار در ماه.", { x: L + 0.05, y: 6.32, w: CW - 0.1, h: 0.3, fontSize: 10, color: C.muted, fontFace: F.body });
  footer(s, 17);
}

/* ───────── 18 · price anchor ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۴ · لنگر قیمتی", "مقایسه با کلاس حضوری");
  const rows = [
    ["یک ترم کلاس حضوری", "۳ تا ۶ میلیون تومان", 1.0, "3A4C6E"],
    ["روشینا — سالانه", "۹۹۰٬۰۰۰", 0.165, "5E7396"],
    ["لئو لرن — سالانه", "۲٬۹۹۰٬۰۰۰", 0.5, C.gold],
    ["لئو لرن — ماهانه", "۳۴۹٬۰۰۰", 0.058, "2E4773"],
  ];
  const x = L + 0.05, maxW = 7.4;
  rows.forEach(([k, v, p, col], i) => {
    const y = 2.44 + i * 0.98;
    s.addShape("roundRect", { x: x + maxW - maxW * p, y, w: Math.max(maxW * p, 0.5), h: 0.5, rectRadius: 0.06, fill: { color: col }, line: { width: 0 } });
    tx(s, k, { x: R - 3.4, y: y - 0.06, w: 3.4, h: 0.36, fontSize: 11.5, color: C.white, fontFace: F.head });
    tx(s, v, { x: R - 3.4, y: y + 0.3, w: 3.4, h: 0.3, fontSize: 10, color: C.muted, fontFace: F.body });
  });
  footer(s, 18);
}

/* ───────── 19-21 · user flows ───────── */
const flow = (n, kicker, title, steps, outcome) => {
  const s = pptx.addSlide(); bg(s);
  head(s, kicker, title);
  const w = (CW - 0.12 - 4 * 0.22) / 5, gap = 0.22;
  let x = R;
  steps.forEach(([t, d], i) => {
    x -= w;
    card(s, x, 2.32, w, 2.8);
    tx(s, fa("0" + (i + 1)), { x: x + 0.24, y: 2.44, w: w - 0.4, h: 0.3, fontSize: 10.5, color: C.gold, fontFace: F.display, ltr: true, align: "right" });
    tx(s, t, { x: x + 0.24, y: 2.84, w: w - 0.42, h: 0.62, fontSize: 13, color: C.white, fontFace: F.head, ls: 1.2 });
    tx(s, d, { x: x + 0.24, y: 3.5, w: w - 0.42, h: 1.3, fontSize: 10.5, color: C.text, fontFace: F.body, ls: 1.45 });
    x -= gap;
  });
  card(s, L + 0.05, 5.5, CW - 0.1, 0.78, { fill: "122A55", line: C.gold, lw: 1 });
  tx(s, outcome, { x: L + 0.32, y: 5.5, w: CW - 0.64, h: 0.78, fontSize: 11.5, color: C.white, fontFace: F.head });
  footer(s, n);
};

flow(
  19,
  "۰۵ · جریان کاربر ۱ از ۳",
  "مسیر اولین تمرین",
  [
    ["ثبت‌نام", "شمارهٔ موبایل و رمز؛ بدون ایمیل"],
    ["تأیید شماره", "کد ۶ رقمی پیامکی، ۳۰ ثانیه"],
    ["تعیین سطح", "۸ سؤال؛ ۲ دقیقه"],
    ["سناریوی اول", "کافه: سفارش، سؤال، پرداخت"],
    ["نتیجه", "بازخورد فوری و درس بعدی"],
  ],
  "نتیجه: اولین مکالمهٔ کامل در کمتر از ۱۰ دقیقه، بدون پرداخت."
);

flow(
  20,
  "۰۵ · جریان کاربر ۲ از ۳",
  "مسیر خرید اشتراک",
  [
    ["پایان سناریو", "دیوار پرداخت بعد از اولین تمرین"],
    ["انتخاب پلن", "۳۴۹ هزار ماهانه یا ۲٬۹۹۰ هزار سالانه"],
    ["پرداخت", "درگاه بانکی داخل اپ"],
    ["فعال‌سازی", "بی‌درنگ؛ بدون کد دستی"],
    ["مدیریت", "تمدید، لغو و فاکتور در پروفایل"],
  ],
  "نتیجه: خرید در همان جلسهٔ اول، بدون پشتیبان و بدون تماس."
);

flow(
  21,
  "۰۵ · جریان کاربر ۳ از ۳",
  "مسیر ساخت تمرین با هوش مصنوعی",
  [
    ["انتخاب موقعیت", "مصاحبهٔ شغلی، سفر، رستوران"],
    ["تعریف نقش", "مصاحبه‌گر سختگیر یا گارسون"],
    ["ساخت با AI", "سناریو در چند ثانیه؛ قابل ویرایش"],
    ["تمرین", "متن یا صدا، با بازخورد فوری"],
    ["اصلاح", "نگه دار یا از نو بساز"],
  ],
  "نتیجه: محتوای سفارشی برای هر کاربر — چیزی که رقبا ندارند (نسخهٔ بعدی)."
);

/* ───────── 22 · build path ───────── */
{
  const s = pptx.addSlide(); bg(s);
  head(s, "۰۶ · مسیر ساخت", "آنچه پیش از فروش باید ساخته شود");
  const items = [
    ["ذخیرهٔ پیشرفت روی سرور", "الان در مرورگر است"],
    ["جدول اشتراک و حق دسترسی", "پیش‌نیاز هر پرداخت"],
    ["درگاه پرداخت + تأیید سمت سرور", "بدون callback، خرید ناقص"],
    ["صفحهٔ پرداخت و «پرو فعال شد»", "دو صفحهٔ تبدیل"],
    ["مدیریت اشتراک در پروفایل", "تمدید، لغو، فاکتور"],
    ["صدا و بازخورد تلفظ", "ارزش اصلی پرو"],
  ];
  const w = 3.6, gap = 0.33;
  items.forEach(([t, m], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = R - w - col * (w + gap);
    const y = 2.4 + row * 2.0;
    card(s, x, y, w, 1.8, { fill: C.deep });
    tx(s, fa(String(i + 1)), { x: x + w - 0.5, y: y + 0.24, w: 0.5, h: 0.4, fontSize: 12, color: C.gold, fontFace: F.display, ltr: true, align: "right" });
    tx(s, t, { x, y: y + 0.7, w: w - 0.2, h: 0.44, fontSize: 12.5, color: C.white, fontFace: F.head });
    tx(s, m, { x, y: y + 1.14, w: w - 0.35, h: 0.32, fontSize: 10, color: C.muted, fontFace: F.body });
  });
  footer(s, 22);
}

/* ───────── 23 · close ───────── */
{
  const s = pptx.addSlide(); bg(s);
  arcs(s);
  s.addShape("ellipse", { x: -3.2, y: 3.6, w: 6.6, h: 6.6, fill: { color: C.deep }, line: { color: C.line, width: 0.75 } });

  tx(s, "پایان", { x: 4.55, y: 1.62, w: 7.9, h: 0.3, fontSize: 11, color: C.gold, fontFace: F.bodyM });
  tx(s, "اولین تمرین،", { x: 4.55, y: 2.06, w: 7.9, h: 0.72, fontSize: 30, color: C.white, fontFace: F.display });
  tx(s, "در ده دقیقه.", { x: 4.55, y: 2.74, w: 7.9, h: 0.72, fontSize: 30, color: C.white, fontFace: F.display });
  rule(s, R - 2.2, 3.86, 2.2, C.gold, 0.055);
  tx(s, "لئو لرن · استراتژی محصول و بازار · آذر ۱۴۰۵", { x: 4.55, y: 4.06, w: 7.9, h: 0.3, fontSize: 10.5, color: C.muted, fontFace: F.body });

  const stats = [["۶", "سناریو"], ["۲٬۹۹۰", "هزار تومان در سال"], ["۷۵٪", "از درآمد، فردی"]];
  const w = 2.35, gap = 0.2;
  let x = R;
  stats.forEach(([v, l]) => {
    x -= w;
    tx(s, v, { x, y: 5.35, w, h: 0.6, fontSize: 26, color: C.white, fontFace: F.display });
    tx(s, l, { x, y: 5.98, w, h: 0.3, fontSize: 9.5, color: C.muted, fontFace: F.body });
    x -= gap;
  });
  s.addImage({ path: "assets/leo-wordmark.png", x: 1.3, y: 4.9, w: 1.6, h: 1.22 });
}

await pptx.writeFile({ fileName: "Leo-Learn-Strategy-v4.pptx" });
console.log("built");
