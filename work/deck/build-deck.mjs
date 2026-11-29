import PptxGenJS from "pptxgenjs";

const W = 13.333;
const H = 7.5;
const R = 12.433;
const L = 0.9;

const C = {
  deep: "071633",
  deepSoft: "0F2450",
  navy: "00256F",
  gold: "F4BD0D",
  goldSoft: "FFF4D1",
  cream: "F7F8FB",
  white: "FFFFFF",
  ink: "0B1220",
  muted: "6B7A92",
  body: "3D4A61",
  line: "E1E6EF",
  soft: "EEF2F8",
  green: "1B7F52",
  greenSoft: "E7F5EE",
  amber: "9A6B06",
  amberSoft: "FDF3D7",
  red: "B42318",
  redSoft: "FDECEA",
  olive: "536333",
};

const F = {
  hero: "IRANYekan Bold",
  head: "IRANYekan",
  mid: "IRANYekan Medium",
  body: "Dana",
  bodyM: "Dana Medium",
  bodyB: "Dana Bold",
  mono: "Consolas",
};

const pptx = new PptxGenJS();
pptx.defineLayout({ name: "LEO", width: W, height: H });
pptx.layout = "LEO";
pptx.author = "Leo Learn";
pptx.title = "از لیارا تا دامنه";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const fa = (s) => String(s).replace(/\d/g, (d) => FA_DIGITS[d]);

/* این ویندوز نیم‌فاصله (U+200C) را هنگام رندر نادیده می‌گیرد، پس با
   فاصلهٔ نازک جایگزین می‌شود؛ و پاراگراف راست‌به‌چپ متن لاتین و
   اعداد را آینه می‌کند و فاصله‌های کنارشان را می‌بلعد، پس هر قطعهٔ
   لاتین/عدد با علامت RLM (U+200F) از دو طرف جدا می‌شود. */
const RLM = "‏";
const mix = (str) =>
  String(str)
    .replace(/‌/g, " ")
    .replace(
      /([۰-۹]+|[A-Za-z0-9][A-Za-z0-9\/.:_\-]*(?: [A-Za-z0-9][A-Za-z0-9\/.:_\-]*)*)/g,
      (m) => (m.startsWith(RLM) ? m : `${RLM}${m}${RLM}`)
    );

// متن راست‌چین فارسی (پیش‌فرض) یا چپ‌چین لاتین با ltr: true
const tx = (s, str, o = {}) => {
  const ltr = o.ltr === true;
  const body = ltr ? str : mix(str);
  s.addText(body, {
    x: o.x, y: o.y, w: o.w, h: o.h,
    align: o.align ?? (ltr ? "left" : "right"),
    rtlMode: o.rtlMode ?? !ltr,
    valign: o.valign ?? "middle",
    margin: 0,
    fontFace: o.fontFace ?? F.body,
    fontSize: o.fontSize ?? 14,
    color: o.color ?? C.ink,
    bold: o.bold ?? false,
    ...(o.lineSpacingMultiple ? { lineSpacingMultiple: o.lineSpacingMultiple } : {}),
    ...(o.charSpacing ? { charSpacing: o.charSpacing } : {}),
    ...(o.fill ? { fill: { color: o.fill } } : {}),
    ...(o.line ? { line: o.line } : {}),
    ...(o.fit ? { fit: "shrink" } : {}),
  });
};

const card = (s, x, y, w, h, o = {}) =>
  s.addShape("roundRect", {
    x, y, w, h,
    rectRadius: o.radius ?? 0.1,
    fill: { color: o.fill ?? C.white },
    line: { color: o.line ?? C.line, width: o.lineWidth ?? 1 },
    shadow: o.shadow
      ? { type: "outer", color: "9AA8BF", blur: 9, offset: 2, angle: 90, opacity: 0.15 }
      : { type: "none" },
  });

const pill = (s, text, x, y, w, o = {}) => {
  const h = o.h ?? 0.32;
  s.addShape("roundRect", {
    x, y, w, h,
    rectRadius: h / 2,
    fill: { color: o.fill ?? C.soft },
    line: { color: o.line ?? o.fill ?? C.soft, width: 0.75 },
  });
  tx(s, text, {
    x, y, w, h,
    align: "center",
    fontSize: o.fontSize ?? 9.5,
    color: o.color ?? C.navy,
    fontFace: o.fontFace ?? F.bodyM,
  });
};

const footer = (s, n, dark = false) => {
  const c = dark ? "7C8BA6" : C.muted;
  tx(s, "Leo Learn  ·  leolearn.ir", {
    x: R - 3.6, y: H - 0.62, w: 3.6, h: 0.3, fontSize: 9, color: c,
  });
  tx(s, fa(String(n).padStart(2, "0")), {
    x: 0.75, y: H - 0.62, w: 0.5, h: 0.3, fontSize: 9, color: c, align: "left", ltr: true,
  });
};

const head = (s, kicker, title, note) => {
  tx(s, kicker, {
    x: R - 7, y: 0.5, w: 7, h: 0.28,
    fontSize: 10.5, color: C.olive, fontFace: F.mid,
  });
  tx(s, title, {
    x: R - 11.6, y: 0.84, w: 11.6, h: 0.72,
    fontSize: 27, color: C.navy, fontFace: F.hero,
  });
  s.addShape("rect", {
    x: R - 1.15, y: 1.68, w: 1.15, h: 0.055, fill: { color: C.gold }, line: { width: 0 },
  });
  if (note) {
    tx(s, note, {
      x: R - 11.6, y: 1.86, w: 11.6, h: 0.4,
      fontSize: 12.5, color: C.body, fontFace: F.body,
    });
  }
};

const bullets = (s, items, x, y, w, o = {}) => {
  const gap = o.gap ?? 0.8;
  items.forEach((b, i) => {
    const cy = y + i * gap;
    s.addShape("ellipse", {
      x: x + w - 0.15, y: cy + 0.14, w: 0.15, h: 0.15,
      fill: { color: o.dot ?? C.gold }, line: { width: 0 },
    });
    tx(s, b, {
      x, y: cy, w: w - 0.34, h: o.h ?? 0.48,
      fontSize: o.fontSize ?? 12.5, color: o.color ?? C.body, fontFace: F.body,
    });
  });
};

// ─────────────────────────────── 1 · cover
{
  const s = pptx.addSlide();
  s.background = { color: C.deep };

  s.addShape("ellipse", {
    x: 7.4, y: -2.35, w: 8.2, h: 8.2,
    fill: { color: C.deep }, line: { color: "1C3566", width: 1 },
  });
  s.addShape("ellipse", {
    x: 8.55, y: -1.2, w: 5.9, h: 5.9,
    fill: { color: C.deep }, line: { color: "24406F", width: 1 },
  });
  s.addShape("ellipse", {
    x: 12.05, y: 0.62, w: 0.42, h: 0.42,
    fill: { color: C.gold }, line: { width: 0 },
  });

  tx(s, "Leo Learn  ·  راهنمای استقرار", {
    x: 5.4, y: 1.5, w: 7.03, h: 0.3,
    fontSize: 11.5, color: C.gold, fontFace: F.mid,
  });
  tx(s, "از لیارا تا دامنه", {
    x: 4.2, y: 1.94, w: 8.23, h: 1.05,
    fontSize: 46, color: C.white, fontFace: F.hero,
  });
  s.addShape("rect", {
    x: R - 1.5, y: 3.14, w: 1.5, h: 0.06, fill: { color: C.gold }, line: { width: 0 },
  });
  tx(s, "چه کاری مانده تا leolearn.ir بالا بیاید — و چه چیزهایی از قبل انجام شده", {
    x: 4.2, y: 3.34, w: 8.23, h: 0.56,
    fontSize: 16, color: "B9C5DA", fontFace: F.body,
  });

  const chips = [
    ["۲ روز فرصت", "تا آخر هفته"],
    ["حدود ۸۷ هزار تومان", "هزینهٔ دو روز"],
    ["۲ سرویس", "هر دو روشن"],
  ];
  let cx = R;
  chips.forEach(([a, b]) => {
    const w = 3.45;
    cx -= w + 0.32;
    card(s, cx, 4.7, w, 1.0, { fill: C.deepSoft, line: "23406F", radius: 0.12 });
    tx(s, a, {
      x: cx + 0.28, y: 4.84, w: w - 0.56, h: 0.36,
      fontSize: 15, color: C.white, fontFace: F.bodyB,
    });
    tx(s, b, {
      x: cx + 0.28, y: 5.22, w: w - 0.56, h: 0.3,
      fontSize: 11, color: "8FA1BE", fontFace: F.body,
    });
  });
}

// ─────────────────────────────── 2 · state
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "وضعیت", "وضعیت، همین حالا", "بعد از روشن کردن هر دو اپ؛ این چهار مورد تعیین می‌کنند چقدر مانده.");

  const items = [
    {
      name: "leo-learn", status: "روشن", tone: C.green, bg: C.greenSoft,
      note: "سایت با کد ۲۰۰ جواب می‌دهد؛ پلن مریخ با یک گیگ رم.",
    },
    {
      name: "leo-auth", status: "روشن", tone: C.green, bg: C.greenSoft,
      note: "مسیر /v1/health هم مستقیم و هم از روی سایت ok برمی‌گرداند.",
    },
    {
      name: "دامنهٔ leolearn.ir", status: "در انتظار NS", tone: C.amber, bg: C.amberSoft,
      note: "زون لیارا هنوز PENDING است؛ NS فعلی مال پارس‌پک است.",
    },
    {
      name: "پیامک OTP", status: "نیمه‌کاره", tone: C.red, bg: C.redSoft,
      note: "کد کامل است، ولی کلید مدیانا هنوز روی CHANGE_ME مانده.",
    },
  ];

  const w = 5.62;
  const h = 1.82;
  items.forEach((it, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = R - w - col * (w + 0.38);
    const y = 2.34 + row * (h + 0.36);
    card(s, x, y, w, h, { shadow: true });

    s.addShape("rect", {
      x: x + w - 0.055, y: y + 0.26, w: 0.055, h: h - 0.52,
      fill: { color: it.tone }, line: { width: 0 },
    });
    pill(s, it.status, x + w - 1.85, y + 0.26, 1.5, {
      fill: it.bg, color: it.tone, h: 0.32, fontSize: 9.5,
    });
    tx(s, it.name, {
      x: x + 0.28, y: y + 0.22, w: w - 2.2, h: 0.4,
      fontSize: 16.5, color: C.ink, fontFace: F.bodyB,
    });
    tx(s, it.note, {
      x: x + 0.28, y: y + 0.8, w: w - 0.6, h: 0.8,
      fontSize: 12, color: C.body, fontFace: F.body,
    });
  });

  tx(s, "تنها موردی که به تو وابسته است، Nameserver است؛ بقیه چند دقیقه‌ای حل می‌شود.", {
    x: L, y: 6.42, w: R - L, h: 0.34,
    fontSize: 11.5, color: C.olive, fontFace: F.mid,
  });
  footer(s, 2);
}

// ─────────────────────────────── 3 · roadmap
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "نقشهٔ راه", "پنج قدم، به همین ترتیب", "قدم اول دست توست و زمان می‌برد؛ بقیه‌اش را می‌شود همان روز جمع کرد.");

  const steps = [
    ["NS در nic.ir", "فقط دست توست · تا ۷۲ ساعت"],
    ["روشن کردن اپ‌ها", "انجام شد"],
    ["کلید مدیانا", "۵ دقیقه"],
    ["زون فعال و SSL", "خودکار از لیارا"],
    ["تست ثبت‌نام", "۵ دقیقه"],
  ];

  const lineY = 3.6;
  s.addShape("rect", {
    x: 1.35, y: lineY - 0.012, w: R - 1.35, h: 0.025,
    fill: { color: "D6DDEA" }, line: { width: 0 },
  });

  const centers = [11.05, 8.56, 6.07, 3.58, 1.7];
  steps.forEach(([label, meta], i) => {
    const cx = centers[i];
    const first = i === 0;
    const dot = 0.64;
    s.addShape("ellipse", {
      x: cx - dot / 2, y: lineY - dot / 2, w: dot, h: dot,
      fill: { color: first ? C.gold : C.white },
      line: { color: first ? C.gold : C.navy, width: 2 },
    });
    tx(s, fa(String(i + 1)), {
      x: cx - dot / 2, y: lineY - dot / 2, w: dot, h: dot,
      align: "center", fontSize: 14,
      color: first ? C.ink : C.navy, fontFace: F.hero,
    });
    tx(s, label, {
      x: cx - 1.35, y: lineY + 0.52, w: 2.7, h: 0.4,
      align: "center", fontSize: 12.5, color: C.ink, fontFace: F.bodyB,
    });
    tx(s, meta, {
      x: cx - 1.35, y: lineY + 0.94, w: 2.7, h: 0.34,
      align: "center", fontSize: 10.5,
      color: first ? C.green : C.muted, fontFace: F.body,
    });
  });

  card(s, 1.7, 5.46, R - 1.7, 0.8, { fill: C.white, line: C.line });
  tx(s, "تا وقتی NS عوض نشود، لیارا نمی‌تواند گواهی SSL بگیرد و دامنه روی سرویس دیگری می‌ماند.", {
    x: 1.98, y: 5.46, w: R - 2.28, h: 0.8,
    fontSize: 12, color: C.body, fontFace: F.body,
  });
  footer(s, 3);
}

// ─────────────────────────────── 4 · nameserver
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "قدم ۱ · فقط این یکی زمان می‌برد", "نیم‌سرور را در nic.ir عوض کن");

  const colW = 5.45;
  const colX = R - colW;
  const steps = [
    "وارد پنل nic.ir شو و دامنهٔ leolearn.ir را باز کن.",
    "بخش «تغییر نیم‌سرور» یا Nameserver را باز کن.",
    "چهار NS پارس‌پک را حذف کن.",
    "دو NS لیارا را اضافه کن و ذخیره بزن.",
  ];
  steps.forEach((t, i) => {
    const y = 2.3 + i * 0.84;
    s.addShape("ellipse", {
      x: colX + colW - 0.44, y: y + 0.03, w: 0.4, h: 0.4,
      fill: { color: C.navy }, line: { width: 0 },
    });
    tx(s, fa(String(i + 1)), {
      x: colX + colW - 0.44, y: y + 0.03, w: 0.4, h: 0.4,
      align: "center", fontSize: 11, color: C.white, fontFace: F.bodyB,
    });
    tx(s, t, {
      x: colX, y, w: colW - 0.66, h: 0.72,
      fontSize: 13, color: C.body, fontFace: F.body,
    });
  });

  const px = L + 0.1;
  const pw = 5.55;
  card(s, px, 2.3, pw, 3.5, { shadow: true });

  tx(s, "الان", {
    x: px + 0.4, y: 2.44, w: pw - 0.8, h: 0.28,
    fontSize: 10, color: C.muted, fontFace: F.mid,
  });
  tx(s, "ns1.parspack.co  ·  ns2.parspack.co\nns3.parspack.co  ·  ns4.parspack.co", {
    x: px + 0.3, y: 2.74, w: pw - 0.6, h: 0.66,
    align: "center", ltr: true,
    fontSize: 11, color: C.body, fontFace: F.body, lineSpacingMultiple: 1.35,
  });

  s.addShape("rect", {
    x: px + 0.4, y: 3.52, w: pw - 0.8, h: 0.012,
    fill: { color: C.line }, line: { width: 0 },
  });

  tx(s, "باید بشود (فقط همین دو تا)", {
    x: px + 0.4, y: 3.7, w: pw - 0.8, h: 0.28,
    fontSize: 10, color: C.olive, fontFace: F.mid,
  });
  ["ns1.liara.zone", "ns2.liara.zone"].forEach((ns, i) => {
    const y = 4.06 + i * 0.58;
    card(s, px + (pw - 2.85) / 2, y, 2.85, 0.44, {
      fill: C.goldSoft, line: "F0D98A", radius: 0.08,
    });
    tx(s, ns, {
      x: px + (pw - 2.85) / 2, y, w: 2.85, h: 0.44,
      align: "center", ltr: true,
      fontSize: 12, color: C.ink, fontFace: F.bodyB,
    });
  });

  card(s, L + 0.1, 6.02, R - L - 0.1, 0.64, { fill: C.soft, line: C.soft });
  tx(s, "تأیید nic.ir معمولاً چند دقیقه تا چند ساعت است (سقف رسمی ۷۲ ساعت). تا آن موقع سایت روی leo-learn.liara.run بالاست.", {
    x: L + 0.35, y: 6.02, w: R - L - 0.6, h: 0.64,
    fontSize: 11, color: C.body, fontFace: F.body,
  });
  footer(s, 4);
}

// ─────────────────────────────── 5 · apps on
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "قدم ۲ · انجام شد", "اپ‌ها را روشن نگه دار", "هر دو سرویس باید همیشه با هم بالا باشند؛ سایت به auth و auth به دامنه وصل است.");

  const px = L + 0.1;
  const pw = 5.55;
  card(s, px, 2.46, pw, 1.92, { fill: C.deep, line: C.deep, shadow: true });
  tx(s, "خط فرمان لیارا", {
    x: px + 0.35, y: 2.62, w: pw - 0.7, h: 0.28,
    fontSize: 9.5, color: "8FA1BE", fontFace: F.mid,
  });
  tx(s, "liara start --app leo-auth\nliara start --app leo-learn", {
    x: px + 0.35, y: 2.96, w: pw - 0.7, h: 1.2,
    align: "left", ltr: true,
    fontSize: 12.5, color: C.gold, fontFace: F.mono, lineSpacingMultiple: 1.6,
  });

  const rx = 6.95;
  const rw = R - rx;
  tx(s, "وضعیت هر دو", {
    x: rx, y: 2.46, w: rw, h: 0.3,
    fontSize: 10.5, color: C.olive, fontFace: F.mid,
  });
  [
    ["leo-learn", "NextJS · مریخ · ۸۲۵ هزار در ماه"],
    ["leo-auth", "NodeJS · زمین · ۴۷۵ هزار در ماه"],
  ].forEach(([n, p], i) => {
    const y = 2.84 + i * 0.8;
    card(s, rx, y, rw, 0.66, { fill: C.white });
    tx(s, n, {
      x: rx + 0.22, y: y + 0.08, w: rw - 1.5, h: 0.28,
      fontSize: 12.5, color: C.ink, fontFace: F.bodyB,
    });
    tx(s, p, {
      x: rx + 0.22, y: y + 0.38, w: rw - 1.5, h: 0.24,
      fontSize: 9.5, color: C.muted, fontFace: F.body,
    });
    pill(s, "روشن", rx + 0.2, y + 0.17, 0.78, {
      fill: C.greenSoft, color: C.green, h: 0.3, fontSize: 9,
    });
  });

  bullets(s, [
    "در کنسول هم همان دکمهٔ روشن و خاموش این کار را می‌کند؛ لازم نیست حتماً CLI بزنی.",
    "اگر یکی خاموش بماند، صفحهٔ ورود پیام «سرور در دسترس نیست» می‌دهد.",
    "دو روز با هر دو اپ حدود ۸۷ هزار تومان است؛ اعتبار ۲۵۶ هزار تومانی شش روز جواب می‌دهد.",
  ], L + 0.1, 4.7, R - L - 0.1, { gap: 0.62, fontSize: 12.5 });

  footer(s, 5);
}

// ─────────────────────────────── 6 · mediana key
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "قدم ۳ · تنها قطعهٔ ناقص", "کلید پیامک مدیانا را بگذار", "بدون این دو مقدار، هر ثبت‌نام یا بازیابی رمز به خطا می‌خورد: OTP ساخته می‌شود ولی پیامک نمی‌رود.");

  const lx = L + 0.1;
  const lw = 5.55;
  card(s, lx, 2.5, lw, 2.72, { fill: C.white, shadow: true });

  [
    ["MEDIANA_API_KEY", "کلید API — از پنل مدیانا، بخش API"],
    ["MEDIANA_PATTERN_CODE", "کد الگوی OTP — از بخش الگوهای پیامک"],
  ].forEach(([k, v], i) => {
    const y = 2.72 + i * 1.06;
    tx(s, k, {
      x: lx + 0.32, y, w: lw - 0.64, h: 0.3,
      ltr: true, fontSize: 11.5, color: C.navy, fontFace: F.bodyB,
    });
    tx(s, v, {
      x: lx + 0.32, y: y + 0.3, w: lw - 0.64, h: 0.28,
      align: "left", fontSize: 10.5, color: C.muted, fontFace: F.body,
    });
  });
  card(s, lx + 0.32, 4.66, lw - 0.64, 0.44, { fill: C.redSoft, line: "F5CFC9", radius: 0.08 });
  tx(s, "هر دو الان روی CHANGE_ME مانده‌اند", {
    x: lx + 0.32, y: 4.66, w: lw - 0.64, h: 0.44,
    align: "center", fontSize: 10, color: C.red, fontFace: F.bodyM,
  });

  const rx = 6.95;
  const rw = R - rx;
  tx(s, "از کجا بیاورم؟", {
    x: rx, y: 2.5, w: rw, h: 0.3,
    fontSize: 10.5, color: C.olive, fontFace: F.mid,
  });
  [
    "پنل مدیانا → بخش API → «کلید API» را کپی کن.",
    "پنل مدیانا → الگوهای پیامک → کد الگوی OTP.",
    "الگو باید یک متغیر برای کد داشته باشد؛ مدیانا خودش کد را جای‌گذاری می‌کند.",
  ].forEach((t, i) => {
    const y = 2.86 + i * 0.72;
    tx(s, t, {
      x: rx, y, w: rw, h: 0.62,
      fontSize: 11, color: C.body, fontFace: F.body,
    });
  });

  card(s, lx, 5.5, R - lx, 1.2, { fill: C.deep, line: C.deep });
  tx(s, "liara env set MEDIANA_API_KEY=… MEDIANA_PATTERN_CODE=… --app leo-auth\nliara restart --app leo-auth", {
    x: lx + 0.35, y: 5.62, w: R - lx - 0.7, h: 0.96,
    align: "left", ltr: true,
    fontSize: 10.5, color: C.gold, fontFace: F.mono, lineSpacingMultiple: 1.5,
  });
  footer(s, 6);
}

// ─────────────────────────────── 7 · dns zone + ssl
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "قدم ۴ · سمت لیارا آماده است", "دامنه و SSL، بدون کار اضافه", "رکوردهای DNS در زون لیارا از قبل ساخته شده‌اند؛ فقط منتظر فعال شدن NS هستند.");

  const nameX = R - 3.9;
  const typeX = nameX - 1.15 - 0.15;
  const valX = L + 0.1;
  const valW = typeX - 0.15 - valX;

  s.addShape("rect", { x: valX, y: 2.44, w: R - valX, h: 0.44, fill: { color: C.navy }, line: { width: 0 } });
  tx(s, "نام رکورد", { x: nameX, y: 2.44, w: 3.9, h: 0.44, align: "center", fontSize: 9.5, color: C.white, fontFace: F.mid });
  tx(s, "نوع", { x: typeX, y: 2.44, w: 1.15, h: 0.44, align: "center", fontSize: 9.5, color: C.white, fontFace: F.mid });
  tx(s, "مقدار", { x: valX, y: 2.44, w: valW, h: 0.44, align: "center", fontSize: 9.5, color: C.white, fontFace: F.mid });

  const rows = [
    ["leolearn.ir", "ALIAS", "dena.liara.cloud"],
    ["www.leolearn.ir", "ALIAS", "dena.liara.cloud"],
    ["_acme-challenge.leolearn.ir", "CNAME", "برای گواهی SSL"],
    ["liara-challenge.leolearn.ir", "TXT", "تأیید مالکیت دامنه"],
  ];
  rows.forEach(([name, type, val], i) => {
    const y = 2.88 + i * 0.5;
    s.addShape("rect", {
      x: valX, y, w: R - valX, h: 0.5,
      fill: { color: i % 2 ? C.white : C.soft },
      line: { color: C.line, width: 0.75 },
    });
    tx(s, name, {
      x: nameX, y, w: 3.9, h: 0.5,
      align: "center", ltr: true,
      fontSize: 9.5, color: C.ink, fontFace: F.bodyM,
    });
    tx(s, type, {
      x: typeX, y, w: 1.15, h: 0.5,
      align: "center", ltr: true,
      fontSize: 9, color: C.olive, fontFace: F.bodyB,
    });
    tx(s, val, {
      x: valX, y, w: valW, h: 0.5,
      align: "center", ltr: val === "dena.liara.cloud",
      fontSize: 9.5, color: C.muted, fontFace: F.body,
    });
  });

  card(s, valX, 5.2, R - valX, 1.4, { fill: C.white, shadow: true });
  tx(s, "بعد از تغییر NS", {
    x: valX + 0.35, y: 5.32, w: R - valX - 0.7, h: 0.26,
    align: "center", fontSize: 9.5, color: C.olive, fontFace: F.mid,
  });
  tx(s, "liara zone check leolearn.ir", {
    x: valX + 0.35, y: 5.58, w: R - valX - 0.7, h: 0.32,
    align: "center", ltr: true,
    fontSize: 11, color: C.navy, fontFace: F.mono,
  });
  tx(s, "وقتی وضعیت ACTIVE شد، لیارا خودش گواهی SSL رایگان را صادر و HTTPS را روشن می‌کند.", {
    x: valX + 0.35, y: 5.94, w: R - valX - 0.7, h: 0.52,
    align: "center", fontSize: 10.5, color: C.body, fontFace: F.body,
  });
  footer(s, 7);
}

// ─────────────────────────────── 8 · checklist
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "قدم ۵", "تست نهایی، پنج دقیقه", "همه از دامنهٔ اصلی، نه از liara.run.");

  const checks = [
    ["https://leolearn.ir", "صفحهٔ اول با ۲۰۰ باز می‌شود و قفل HTTPS دارد."],
    ["https://leolearn.ir/v1/health", "پاسخ ok برمی‌گردد؛ یعنی پراکسی auth سالم است."],
    ["/App/sign-up", "شمارهٔ خودت را بزن؛ پیامک مدیانا باید برسد."],
    ["/App/verify", "کد شش‌رقمی را وارد کن و برو به onboarding."],
    ["رفرش و خروج", "نشست می‌ماند؛ بعد از خروج، ورود دوباره کار می‌کند."],
  ];

  const x = L + 0.1;
  const w = R - x;
  checks.forEach(([url, note], i) => {
    const y = 2.32 + i * 0.84;
    card(s, x, y, w, 0.68, { fill: C.white });
    s.addShape("ellipse", {
      x: x + 0.22, y: y + 0.22, w: 0.24, h: 0.24,
      fill: { color: C.goldSoft }, line: { color: C.gold, width: 1.25 },
    });
    tx(s, fa(String(i + 1)), {
      x: x + 0.22, y: y + 0.22, w: 0.24, h: 0.24,
      align: "center", fontSize: 8, color: C.amber, fontFace: F.bodyB,
    });
    tx(s, url, {
      x: x + 0.56, y: y + 0.05, w: 5, h: 0.3,
      ltr: true, fontSize: 11, color: C.navy, fontFace: F.bodyB,
    });
    tx(s, note, {
      x: x + 0.56, y: y + 0.36, w: w - 0.9, h: 0.26,
      fontSize: 10, color: C.muted, fontFace: F.body,
    });
  });

  tx(s, "اگر /v1/health روی دامنه ۴۰۴ داد، AUTH_DEV_API_URL روی leo-learn را چک کن و دوباره deploy بزن.", {
    x, y: 6.52, w, h: 0.34,
    fontSize: 10.5, color: C.olive, fontFace: F.mid,
  });
  footer(s, 8);
}

// ─────────────────────────────── 9 · troubleshooting
{
  const s = pptx.addSlide();
  s.background = { color: C.cream };
  head(s, "اگر گیر کردی", "چهار علامت و علتشان", "همه از روی لاگ خود همین دو اپ قابل تشخیص است.");

  const rows = [
    ["صفحهٔ ورود: «سرور در دسترس نیست»", "leo-auth خاموش است یا AUTH_HOST روی 0.0.0.0 نیست."],
    ["ثبت‌نام ۵۰۰ می‌دهد", "کلید یا کد الگوی مدیانا اشتباه است؛ لاگ leo-auth را ببین."],
    ["پیامک نمی‌رسد", "اعتبار یا اشتراک مدیانا فعال نیست (خطای ۱۰۳۲)."],
    ["داده‌ها بعد از ری‌استارت می‌پرند", "دیسک authdata وصل نیست یا AUTH_DB_PATH روی data نیست."],
  ];

  const x = L + 0.1;
  const w = R - x;
  const splitX = x + w / 2;
  s.addShape("rect", { x, y: 2.38, w, h: 0.44, fill: { color: C.navy }, line: { width: 0 } });
  tx(s, "نشانه", {
    x: splitX + 0.2, y: 2.38, w: w / 2 - 0.4, h: 0.44,
    align: "center", fontSize: 9.5, color: C.white, fontFace: F.mid,
  });
  tx(s, "علت و راه‌حل", {
    x: x + 0.2, y: 2.38, w: w / 2 - 0.4, h: 0.44,
    align: "center", fontSize: 9.5, color: C.white, fontFace: F.mid,
  });

  rows.forEach(([a, b], i) => {
    const y = 2.82 + i * 0.94;
    s.addShape("rect", {
      x, y, w, h: 0.94,
      fill: { color: i % 2 ? C.white : C.soft },
      line: { color: C.line, width: 0.75 },
    });
    tx(s, a, {
      x: splitX + 0.25, y, w: w / 2 - 0.5, h: 0.94,
      fontSize: 11.5, color: C.ink, fontFace: F.bodyM,
    });
    tx(s, b, {
      x: x + 0.25, y, w: w / 2 - 0.5, h: 0.94,
      fontSize: 10.5, color: C.body, fontFace: F.body,
    });
  });
  footer(s, 9);
}

// ─────────────────────────────── 10 · close
{
  const s = pptx.addSlide();
  s.background = { color: C.deep };

  s.addShape("ellipse", {
    x: -2.6, y: 3.4, w: 6.6, h: 6.6,
    fill: { color: C.deep }, line: { color: "1C3566", width: 1 },
  });

  tx(s, "خلاصه", {
    x: 5.4, y: 1.46, w: 7.03, h: 0.3,
    fontSize: 11, color: C.gold, fontFace: F.mid,
  });
  tx(s, "فقط یک کار مانده: دو خط NS", {
    x: 2.6, y: 1.84, w: 9.83, h: 0.86,
    fontSize: 34, color: C.white, fontFace: F.hero,
  });
  tx(s, "همه‌چیزِ سمت لیارا آماده است؛ هر وقت NS اعمال شود، دامنه و SSL خودشان بالا می‌آیند.", {
    x: 2.6, y: 2.76, w: 9.83, h: 0.48,
    fontSize: 14.5, color: "B9C5DA", fontFace: F.body,
  });

  card(s, 5.7, 3.62, 6.73, 0.98, { fill: C.deepSoft, line: "23406F" });
  tx(s, "ns1.liara.zone   ·   ns2.liara.zone", {
    x: 5.7, y: 3.62, w: 6.73, h: 0.98,
    align: "center", ltr: true,
    fontSize: 19, color: C.gold, fontFace: F.bodyB,
  });

  tx(s, "بعد از ذخیره در nic.ir", {
    x: 5.7, y: 4.78, w: 6.73, h: 0.3,
    fontSize: 9.5, color: "8FA1BE", fontFace: F.mid,
  });
  tx(s, "liara zone check leolearn.ir", {
    x: 5.7, y: 5.08, w: 6.73, h: 0.34,
    align: "center", ltr: true,
    fontSize: 11.5, color: C.white, fontFace: F.mono,
  });

  tx(s, "سایت تا آن موقع: leo-learn.liara.run", {
    x: 5.7, y: 5.52, w: 6.73, h: 0.3,
    fontSize: 9.5, color: "7C8BA6",
  });
}

await pptx.writeFile({ fileName: "Leo-Learn-domain.pptx" });
console.log("built Leo-Learn-domain.pptx");
