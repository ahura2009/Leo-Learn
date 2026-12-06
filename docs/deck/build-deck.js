// Builds a short conceptual deck: build the app on Liara, then attach the domain.
// Rule: every text box is either pure Persian (rtl) or pure Latin (ltr).
// Mixing them inside one run breaks bidi in PowerPoint.
const pptxgen = require("pptxgenjs");

const BG = "0B1220";
const PANEL = "161F31";
const NAVY = "00256F";
const GOLD = "F4BD0D";
const TEXT = "F5F7FB";
const MUTED = "9AA8BF";

const HEAD = "Dana";
const BODY = "IRANYekan";

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.rtlMode = true;
pptx.author = "Leo Learn";
pptx.title = "از صفر تا دامنه";

const W = 13.333;
const H = 7.5;
const M = 0.85;
const CW = W - M * 2;

function base(slide) {
  slide.background = { color: BG };
  slide.addShape(pptx.ShapeType.rect, {
    x: W - 0.16, y: 0, w: 0.16, h: H, fill: { color: GOLD }, line: { color: GOLD },
  });
}

function title(slide, txt, sub) {
  slide.addText(txt, {
    x: M, y: 0.55, w: CW, h: 0.95,
    fontFace: HEAD, fontSize: 34, bold: true, color: TEXT, align: "right", rtlMode: true,
  });
  if (sub) {
    slide.addText(sub, {
      x: M, y: 1.45, w: CW, h: 0.55,
      fontFace: BODY, fontSize: 16, color: MUTED, align: "right", rtlMode: true,
    });
  }
  slide.addShape(pptx.ShapeType.rect, {
    x: W - M - 1.6, y: 2.05, w: 1.6, h: 0.05, fill: { color: GOLD }, line: { color: GOLD },
  });
}

function card(slide, x, y, w, h, fill) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: fill || PANEL },
    line: { color: "233047", width: 1 },
    rectRadius: 0.12,
  });
}

function divider(slide, num, label) {
  base(slide);
  slide.addText(num, {
    x: M, y: 1.6, w: CW, h: 1.5,
    fontFace: HEAD, fontSize: 96, bold: true, color: GOLD, align: "right", rtlMode: false,
  });
  slide.addText(label, {
    x: M, y: 3.35, w: CW, h: 1.1,
    fontFace: HEAD, fontSize: 46, bold: true, color: TEXT, align: "right", rtlMode: true,
  });
}

/* ---------------- 1. title ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  s.addText("Leo Learn", {
    x: M, y: 0.7, w: CW, h: 0.4,
    fontFace: BODY, fontSize: 14, color: GOLD, charSpacing: 2, align: "right", rtlMode: false,
  });
  s.addText("leolearn.ir", {
    x: M, y: 2.2, w: CW, h: 0.45,
    fontFace: BODY, fontSize: 17, color: GOLD, align: "right", rtlMode: false,
  });
  s.addText("از صفر تا سایت زنده", {
    x: M, y: 2.75, w: CW, h: 1.5,
    fontFace: HEAD, fontSize: 58, bold: true, color: TEXT, align: "right", rtlMode: true,
  });
  s.addText("ساخت برنامه، بعد دامنه", {
    x: M, y: 4.2, w: CW, h: 0.6,
    fontFace: BODY, fontSize: 22, color: MUTED, align: "right", rtlMode: true,
  });
  s.addShape(pptx.ShapeType.rect, {
    x: W - M - 3.2, y: 5.05, w: 3.2, h: 0.06, fill: { color: GOLD }, line: { color: GOLD },
  });
  s.addText("خلاصهٔ مفهومی، زیر ده دقیقه", {
    x: M, y: 5.35, w: CW, h: 0.5,
    fontFace: BODY, fontSize: 15, color: MUTED, align: "right", rtlMode: true,
  });
}

/* ---------------- 2. the map ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "سه مرحله تا سایت زنده", "الان هیچ برنامه‌ای در لیارا نیست — از صفر شروع می‌کنیم");

  const stages = [
    ["01", "ساخت برنامه", "دو برنامه در لیارا می‌سازیم:\nسایت و سرویس ورود."],
    ["02", "نام‌سرور در ایرنیک", "دامنه را به سرورهای نام\nلیارا معرفی می‌کنیم."],
    ["03", "دامنه و رکورد", "دامنه را به برنامه وصل\nمی‌کنیم و رکوردها را\nسبز می‌کنیم."],
  ];

  const bw = (CW - 0.6) / 3;
  stages.forEach((st, i) => {
    const x = W - M - bw - i * (bw + 0.3);
    card(s, x, 2.5, bw, 3.1, i === 0 ? NAVY : PANEL);
    s.addText(st[0], {
      x: x + 0.35, y: 2.7, w: bw - 0.7, h: 0.5,
      fontFace: HEAD, fontSize: 22, bold: true, color: GOLD, align: "right", rtlMode: false,
    });
    s.addText(st[1], {
      x: x + 0.35, y: 3.3, w: bw - 0.7, h: 0.55,
      fontFace: HEAD, fontSize: 21, bold: true, color: TEXT, align: "right", rtlMode: true,
    });
    s.addText(st[2], {
      x: x + 0.35, y: 4.0, w: bw - 0.7, h: 1.3,
      fontFace: BODY, fontSize: 14, color: MUTED, align: "right", rtlMode: true, lineSpacingMultiple: 1.4,
    });
    if (i < 2) {
      s.addText("←", {
        x: x - 0.32, y: 3.4, w: 0.34, h: 0.5,
        fontFace: BODY, fontSize: 22, color: GOLD, align: "center", rtlMode: false,
      });
    }
  });

  s.addText("هر مرحله بدون مرحلهٔ قبلی معنی ندارد؛ همین ترتیب را نگه دار.", {
    x: M, y: 5.95, w: CW, h: 0.4,
    fontFace: BODY, fontSize: 14, color: TEXT, align: "right", rtlMode: true,
  });
}

/* ---------------- 3. part 1 divider ---------------- */
{
  const s = pptx.addSlide();
  divider(s, "01", "ساخت برنامه");
}

/* ---------------- 4. two apps ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "دو برنامه، نه یکی", "هر کدام پلتفرم و منابع خودش را دارد");

  const cw = (CW - 0.5) / 2;
  const y = 2.4;
  const h = 3.35;

  card(s, W - M - cw, y, cw, h, NAVY);
  s.addText("leo-learn", {
    x: W - M - cw + 0.4, y: y + 0.25, w: cw - 0.8, h: 0.45,
    fontFace: HEAD, fontSize: 22, bold: true, color: GOLD, align: "right", rtlMode: false,
  });
  s.addText("سایت و اپلیکیشن", {
    x: W - M - cw + 0.4, y: y + 0.78, w: cw - 0.8, h: 0.5,
    fontFace: HEAD, fontSize: 20, bold: true, color: TEXT, align: "right", rtlMode: true,
  });
  s.addText("NextJS  ·  Node 24  ·  Mars", {
    x: W - M - cw + 0.4, y: y + 1.4, w: cw - 0.8, h: 0.4,
    fontFace: BODY, fontSize: 14, color: MUTED, align: "right", rtlMode: false,
  });
  s.addText("کاربر فقط این را می‌بیند.\nدامنه هم به همین وصل می‌شود.", {
    x: W - M - cw + 0.4, y: y + 2.0, w: cw - 0.8, h: 1.0,
    fontFace: BODY, fontSize: 14, color: TEXT, align: "right", rtlMode: true, lineSpacingMultiple: 1.4,
  });

  card(s, M, y, cw, h, PANEL);
  s.addText("leo-auth", {
    x: M + 0.4, y: y + 0.25, w: cw - 0.8, h: 0.45,
    fontFace: HEAD, fontSize: 22, bold: true, color: GOLD, align: "right", rtlMode: false,
  });
  s.addText("ورود و ثبت‌نام", {
    x: M + 0.4, y: y + 0.78, w: cw - 0.8, h: 0.5,
    fontFace: HEAD, fontSize: 20, bold: true, color: TEXT, align: "right", rtlMode: true,
  });
  s.addText("NodeJS  ·  Node 24  ·  Earth + 1GB disk", {
    x: M + 0.4, y: y + 1.4, w: cw - 0.8, h: 0.4,
    fontFace: BODY, fontSize: 14, color: MUTED, align: "right", rtlMode: false,
  });
  s.addText("پایگاه‌داده روی دیسک دائمی می‌نشیند.\nکاربر مستقیماً سراغش نمی‌رود.", {
    x: M + 0.4, y: y + 2.0, w: cw - 0.8, h: 1.0,
    fontFace: BODY, fontSize: 14, color: TEXT, align: "right", rtlMode: true, lineSpacingMultiple: 1.4,
  });

  s.addText("چرا دو تا؟ سایت باید بیلد بخورد؛ سرویس ورود یک پروسهٔ جدا با دیسک دائمی است.", {
    x: M, y: 5.95, w: CW, h: 0.45,
    fontFace: BODY, fontSize: 14, color: MUTED, align: "right", rtlMode: true,
  });
}

/* ---------------- 5. build and deploy ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "ساخت و انتشار", "کنسول لیارا ← ایجاد برنامه");

  const cw = (CW - 0.5) / 2;
  const y = 2.35;
  const h = 3.3;

  const columns = [
    {
      x: W - M - cw,
      name: "leo-auth",
      fill: NAVY,
      steps: [
        "ایجاد برنامه با پلتفرم NodeJS",
        "نسخهٔ ۲۴، پلن زمین",
        "بستهٔ پایه",
        "دیسک یک گیگی روی مسیر data",
        "متغیرها: رمز نشست، کلید پیامک، آدرس پایگاه‌داده",
      ],
    },
    {
      x: M,
      name: "leo-learn",
      fill: PANEL,
      steps: [
        "ایجاد برنامه با پلتفرم NextJS",
        "نسخهٔ ۲۴",
        "پلن مریخ؛ اگر بیلد کم آورد، مشتری",
        "متغیر: آدرس سرویس ورود",
      ],
    },
  ];

  columns.forEach((col) => {
    card(s, col.x, y, cw, h, col.fill);
    s.addText(col.name, {
      x: col.x + 0.35, y: y + 0.18, w: cw - 0.7, h: 0.4,
      fontFace: HEAD, fontSize: 18, bold: true, color: GOLD, align: "right", rtlMode: false,
    });
    col.steps.forEach((st, i) => {
      const sy = y + 0.68 + i * 0.5;
      s.addText(st, {
        x: col.x + 0.35, y: sy, w: cw - 0.7, h: 0.4,
        fontFace: BODY, fontSize: 13.5, color: TEXT, align: "right", rtlMode: true,
      });
    });
  });

  card(s, M, 5.85, CW, 1.05, PANEL);
  s.addText("استقرار از ترمینال — اول سرویس ورود، بعد سایت", {
    x: M + 0.35, y: 5.95, w: CW - 0.7, h: 0.3,
    fontFace: BODY, fontSize: 12, color: GOLD, align: "right", rtlMode: true,
  });
  s.addText("liara deploy --app leo-auth", {
    x: M + 0.4, y: 6.38, w: 4.4, h: 0.3,
    fontFace: "Consolas", fontSize: 12.5, color: TEXT, align: "left", rtlMode: false,
  });
  s.addText("liara deploy --app leo-learn", {
    x: M + 5.2, y: 6.38, w: 4.6, h: 0.3,
    fontFace: "Consolas", fontSize: 12.5, color: TEXT, align: "left", rtlMode: false,
  });
}

/* ---------------- 6. part 2 divider ---------------- */
{
  const s = pptx.addSlide();
  divider(s, "02", "ایرنیک");
}

/* ---------------- 7. what a nameserver means ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "نام‌سرور یعنی «از کی بپرس»", "نه «کجا برو»");

  card(s, M, 2.6, CW, 1.15, NAVY);
  s.addText("دامنه یک آدرس است که باید به جایی وصل شود. نام‌سرور می‌گوید آن آدرس را از کدام دفتر بپرسیم.", {
    x: M + 0.45, y: 2.78, w: CW - 0.9, h: 0.8,
    fontFace: BODY, fontSize: 19, color: TEXT, align: "right", rtlMode: true,
  });

  const steps = [
    ["ایرنیک", "فقط یک خط دارد:\n«مسئول نام‌سرورهای این دامنه،\nفلان سرور است»"],
    ["سرور نام‌ها", "دفتر واقعی.\nرکوردها اینجا زندگی می‌کنند"],
    ["مرورگر", "می‌پرسد، جواب می‌گیرد،\nسایت را باز می‌کند"],
  ];
  const bw = (CW - 0.6) / 3;
  steps.forEach((st, i) => {
    const x = W - M - bw - i * (bw + 0.3);
    card(s, x, 4.05, bw, 2.1, PANEL);
    s.addText(st[0], {
      x: x + 0.25, y: 4.25, w: bw - 0.5, h: 0.5,
      fontFace: HEAD, fontSize: 19, bold: true, color: GOLD, align: "right", rtlMode: true,
    });
    s.addText(st[1], {
      x: x + 0.25, y: 4.85, w: bw - 0.5, h: 1.1,
      fontFace: BODY, fontSize: 13.5, color: MUTED, align: "right", rtlMode: true, lineSpacingMultiple: 1.35,
    });
    if (i < 2) {
      s.addText("←", {
        x: x - 0.32, y: 4.85, w: 0.34, h: 0.5,
        fontFace: BODY, fontSize: 22, color: GOLD, align: "center", rtlMode: false,
      });
    }
  });
}

/* ---------------- 8. the swap ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "یک تغییر، چهار خط", "در ایرنیک: دامنه‌های من ← ویرایش ردیف‌های کارگزاری");

  const halfW = (CW - 0.5) / 2;
  const y = 2.5;

  card(s, W - M - halfW, y, halfW, 2.0, PANEL);
  s.addText("قبل: پارس‌پک", {
    x: W - M - halfW + 0.35, y: y + 0.18, w: halfW - 0.7, h: 0.45,
    fontFace: HEAD, fontSize: 17, bold: true, color: MUTED, align: "right", rtlMode: true,
  });
  s.addText("ns1.parspack.co\nns2.parspack.co\nns3.parspack.co\nns4.parspack.co", {
    x: W - M - halfW + 0.35, y: y + 0.68, w: halfW - 0.7, h: 1.2,
    fontFace: BODY, fontSize: 14, color: "E06A6A", align: "right", rtlMode: false, lineSpacingMultiple: 1.25,
  });

  card(s, M, y, halfW, 2.0, NAVY);
  s.addText("بعد: لیارا", {
    x: M + 0.35, y: y + 0.18, w: halfW - 0.7, h: 0.45,
    fontFace: HEAD, fontSize: 17, bold: true, color: GOLD, align: "right", rtlMode: true,
  });
  s.addText("ns1.liara.zone\nns2.liara.zone", {
    x: M + 0.35, y: y + 0.68, w: halfW - 0.7, h: 0.85,
    fontFace: BODY, fontSize: 15, color: TEXT, align: "right", rtlMode: false, lineSpacingMultiple: 1.3,
  });
  s.addText("فقط همین دو. ردیف سوم و چهارم خالی.", {
    x: M + 0.35, y: y + 1.5, w: halfW - 0.7, h: 0.4,
    fontFace: BODY, fontSize: 12, color: MUTED, align: "right", rtlMode: true,
  });

  s.addText("آدرس آی‌پی ننویس — ایرنیک خودش نام را حل می‌کند.", {
    x: M, y: 4.85, w: CW, h: 0.4,
    fontFace: BODY, fontSize: 15, color: TEXT, align: "right", rtlMode: true,
  });
  s.addText("انتشار: چند دقیقه تا چند ساعت", {
    x: M, y: 5.3, w: CW, h: 0.35,
    fontFace: BODY, fontSize: 13, color: MUTED, align: "right", rtlMode: true,
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: M, y: 5.75, w: 5.4, h: 0.55,
    fill: { color: "101827" }, line: { color: "233047", width: 1 }, rectRadius: 0.08,
  });
  s.addText("nslookup -type=NS leolearn.ir a.nic.ir", {
    x: M + 0.2, y: 5.85, w: 5.0, h: 0.35,
    fontFace: "Consolas", fontSize: 13, color: "A8C06B", align: "left", rtlMode: false,
  });

  s.addText("وقتی جواب همین دو نام شد، بخش ۰۲ تمام است.", {
    x: M, y: 6.45, w: CW, h: 0.4,
    fontFace: BODY, fontSize: 13, color: MUTED, align: "right", rtlMode: true,
  });
}

/* ---------------- 9. part 3 divider ---------------- */
{
  const s = pptx.addSlide();
  divider(s, "03", "دامنه در لیارا");
}

/* ---------------- 10. step 1: attach the domain ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "قدم اول: دامنه را به برنامه وصل کن", "کنسول لیارا، بخش دامنه‌ها");

  const steps = [
    { fa: "از منوی سمت راست، «دامنه‌ها» را باز کن" },
    { fa: "روی «افزودن دامنه» بزن" },
    { fa: "نام دامنه را بنویس", latin: "leolearn.ir" },
    { fa: "روی «ایجاد دامنه» بزن" },
    { fa: "صفحهٔ مدیریت دامنه باز می‌شود — همان‌جا سه رکورد را می‌بینی" },
  ];

  const startY = 2.45;
  const rowH = 0.72;
  steps.forEach((st, i) => {
    const y = startY + i * rowH;
    s.addText(String(i + 1), {
      x: W - M - 0.55, y, w: 0.5, h: 0.45,
      fontFace: HEAD, fontSize: 18, bold: true, color: GOLD, align: "center", rtlMode: false,
    });
    s.addText(st.fa, {
      x: M + 0.2, y, w: CW - 1.1, h: 0.45,
      fontFace: BODY, fontSize: 17, color: TEXT, align: "right", rtlMode: true,
    });
    if (st.latin) {
      s.addText(st.latin, {
        x: M + 5.7, y: y + 0.04, w: 2.8, h: 0.4,
        fontFace: "Consolas", fontSize: 15, color: GOLD, align: "right", rtlMode: false,
      });
    }
  });

  card(s, M, 6.25, CW, 0.72, NAVY);
  s.addText("بدون www، بدون https، بدون اسلش — همین یک اشتباه بیشترین خطا را می‌سازد.", {
    x: M + 0.35, y: 6.38, w: CW - 0.7, h: 0.45,
    fontFace: BODY, fontSize: 15, color: TEXT, align: "right", rtlMode: true,
  });
}

/* ---------------- 11. step 2: build the records ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "قدم دوم: سه رکورد را بساز", "همه در سامانهٔ مدیریت دامنهٔ لیارا");

  const cols = [
    { w: 2.7, head: "نوع" },
    { w: 3.7, head: "کارش" },
    { w: 1.9, head: "نام" },
    { w: 3.3, head: "مقدار" },
  ];
  const totalW = cols.reduce((a, c) => a + c.w, 0);
  const left0 = W - M - totalW;
  const headY = 2.45;
  const rowH = 0.82;

  let x = W - M;
  cols.forEach((c) => {
    x -= c.w;
    s.addText(c.head, {
      x: x + 0.15, y: headY, w: c.w - 0.3, h: 0.38,
      fontFace: BODY, fontSize: 13, color: MUTED, align: "right", rtlMode: true,
    });
  });
  s.addShape(pptx.ShapeType.rect, {
    x: left0, y: headY + 0.45, w: totalW, h: 0.03, fill: { color: "233047" }, line: { color: "233047" },
  });

  const rows = [
    { type: "ALIAS / CNAME", what: "ترافیک به برنامه", name: "@", value: "dena.liara.cloud", latinName: true, latinValue: true },
    { type: "TXT", what: "احراز مالکیت", name: "از پنل", value: "از پنل" },
    { type: "CNAME", what: "چالش گواهی", name: "از پنل", value: "از پنل" },
  ];

  rows.forEach((r, i) => {
    const y = headY + 0.62 + i * rowH;
    if (i % 2 === 0) {
      s.addShape(pptx.ShapeType.rect, {
        x: left0, y: y - 0.06, w: totalW, h: rowH - 0.06,
        fill: { color: PANEL }, line: { color: PANEL },
      });
    }
    const cells = [
      { t: r.type, latin: true },
      { t: r.what, latin: false },
      { t: r.name, latin: !!r.latinName },
      { t: r.value, latin: !!r.latinValue },
    ];
    let cx = W - M;
    cells.forEach((cell, ci) => {
      cx -= cols[ci].w;
      s.addText(cell.t, {
        x: cx + 0.15, y: y + 0.05, w: cols[ci].w - 0.3, h: 0.4,
        fontFace: BODY, fontSize: 13.5, color: ci === 0 ? GOLD : TEXT,
        bold: ci === 0, align: "right", rtlMode: !cell.latin,
      });
    });
  });

  s.addText("اگر ناحیه در لیارا باشد، لیارا خودش این سه را اضافه می‌کند — فقط صفحه را رفرش کن.", {
    x: M, y: 5.85, w: CW, h: 0.4,
    fontFace: BODY, fontSize: 14, color: TEXT, align: "right", rtlMode: true,
  });
  s.addText("مقدار واقعی را همیشه از صفحهٔ دامنهٔ برنامه بردار؛ مقدار رکورد دوم و سوم برای هر دامنه فرق دارد.", {
    x: M, y: 6.3, w: CW, h: 0.4,
    fontFace: BODY, fontSize: 13, color: MUTED, align: "right", rtlMode: true,
  });
}

/* ---------------- 12. step 3: turn the ticks green ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "قدم سوم: تیک‌ها را سبز کن", "در صفحهٔ مدیریت دامنه، «بررسی وضعیت رکوردها»");

  const pw = 4.6;
  card(s, M, 2.45, pw, 3.5, NAVY);
  s.addText("✓", {
    x: M + 0.3, y: 2.65, w: 1.0, h: 0.9,
    fontFace: BODY, fontSize: 54, bold: true, color: "A8C06B", align: "center", rtlMode: false,
  });
  s.addText("سه تیک سبز", {
    x: M + 1.2, y: 2.8, w: pw - 1.6, h: 0.5,
    fontFace: HEAD, fontSize: 22, bold: true, color: TEXT, align: "right", rtlMode: true,
  });
  s.addText("یعنی لیارا هر سه رکورد را دیده\nو دامنه به برنامه وصل شده.", {
    x: M + 0.35, y: 3.65, w: pw - 0.7, h: 0.9,
    fontFace: BODY, fontSize: 14, color: MUTED, align: "right", rtlMode: true, lineSpacingMultiple: 1.4,
  });
  s.addShape(pptx.ShapeType.rect, {
    x: M + 0.35, y: 4.75, w: pw - 0.7, h: 0.04, fill: { color: "233047" }, line: { color: "233047" },
  });
  s.addText("سبز شدن تیک فقط می‌گوید رکورد دیده شد،\nنه اینکه سایت سالم است.", {
    x: M + 0.35, y: 4.9, w: pw - 0.7, h: 0.9,
    fontFace: BODY, fontSize: 12, color: MUTED, align: "right", rtlMode: true, lineSpacingMultiple: 1.35,
  });

  const rx = M + pw + 0.4;
  const rw = CW - pw - 0.4;
  s.addText("اگر قرمز ماند", {
    x: rx, y: 2.45, w: rw, h: 0.45,
    fontFace: HEAD, fontSize: 20, bold: true, color: GOLD, align: "right", rtlMode: true,
  });

  const fixes = [
    ["نام‌سرورها عوض نشده", "به بخش ۰۲ برگرد و ردیف‌های کارگزاری را درست کن"],
    ["همین الان ساختی", "چند دقیقه تا چند ساعت صبر کن، بعد دوباره بررسی کن"],
    ["رکورد قدیمی روی ریشه مانده", "رکورد قبلی را حذف کن تا با رکورد اصلی تعارض نکند"],
    ["دو رکورد هم‌نوع روی ریشه", "فقط یکی را نگه دار"],
  ];
  fixes.forEach((f, i) => {
    const y = 3.0 + i * 0.75;
    s.addShape(pptx.ShapeType.rect, {
      x: rx + rw - 0.05, y: y + 0.06, w: 0.05, h: 0.5, fill: { color: "E06A6A" }, line: { color: "E06A6A" },
    });
    s.addText(f[0], {
      x: rx + 0.1, y, w: rw - 0.25, h: 0.35,
      fontFace: BODY, fontSize: 14, color: TEXT, bold: true, align: "right", rtlMode: true,
    });
    s.addText(f[1], {
      x: rx + 0.1, y: y + 0.32, w: rw - 0.25, h: 0.35,
      fontFace: BODY, fontSize: 12, color: MUTED, align: "right", rtlMode: true,
    });
  });
}

/* ---------------- 13. step 4: www and the lock ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "قدم چهارم: زیردامنه و قفل", "بعد از سبز شدن سه رکورد");

  const items = [
    ["زیردامنهٔ www", "ساخت زیردامنه، یک رکورد دیگر،\nهمان روند. پیش‌فرض به دامنهٔ اصلی می‌رود."],
    ["گواهی امنیتی", "روی «تهیهٔ گواهی» بزن. رایگان است\nو تمدیدش خودکار انجام می‌شود."],
    ["تنظیم برنامه", "در برنامهٔ احراز هویت، فهرست مبدأهای\nمجاز باید هر دو دامنه را داشته باشد."],
  ];

  const bw = (CW - 0.6) / 3;
  items.forEach((it, i) => {
    const x = W - M - bw - i * (bw + 0.3);
    card(s, x, 2.5, bw, 2.7, PANEL);
    s.addText(String(i + 1), {
      x: x + 0.3, y: 2.68, w: bw - 0.6, h: 0.4,
      fontFace: HEAD, fontSize: 15, bold: true, color: GOLD, align: "right", rtlMode: false,
    });
    s.addText(it[0], {
      x: x + 0.3, y: 3.05, w: bw - 0.6, h: 0.45,
      fontFace: HEAD, fontSize: 17, bold: true, color: TEXT, align: "right", rtlMode: true,
    });
    s.addText(it[1], {
      x: x + 0.3, y: 3.6, w: bw - 0.6, h: 1.4,
      fontFace: BODY, fontSize: 12.5, color: MUTED, align: "right", rtlMode: true, lineSpacingMultiple: 1.4,
    });
  });

  card(s, M, 5.45, CW, 1.0, NAVY);
  s.addText("تست نهایی", {
    x: M + 0.35, y: 5.55, w: 2.0, h: 0.35,
    fontFace: BODY, fontSize: 12, color: GOLD, align: "right", rtlMode: true,
  });
  s.addText("https://leolearn.ir/v1/health", {
    x: M + 2.4, y: 5.55, w: CW - 2.8, h: 0.35,
    fontFace: "Consolas", fontSize: 14, color: TEXT, align: "left", rtlMode: false,
  });
  s.addText("اگر پاسخ درست برگشت، دامنه و ورود هر دو سالم‌اند.", {
    x: M + 0.35, y: 5.92, w: CW - 0.7, h: 0.35,
    fontFace: BODY, fontSize: 12, color: MUTED, align: "right", rtlMode: true,
  });
}

/* ---------------- 14. order + status ---------------- */
{
  const s = pptx.addSlide();
  base(s);
  title(s, "ترتیب کارها", "وضعیت امروز: نه برنامه‌ای، نه دامنه‌ای");

  const steps = [
    "ساخت برنامهٔ ورود در لیارا",
    "ساخت برنامهٔ سایت و استقرار",
    "ساخت ناحیه در لیارا",
    "عوض‌کردن نام‌سرورها در ایرنیک",
    "وصل‌کردن دامنه به برنامه",
    "سبز شدن رکوردها و گرفتن گواهی",
  ];

  const rowH = 0.62;
  const startY = 2.35;
  steps.forEach((st, i) => {
    const y = startY + i * rowH;
    s.addText(String(i + 1), {
      x: W - M - 0.55, y, w: 0.5, h: 0.45,
      fontFace: HEAD, fontSize: 18, bold: true, color: GOLD, align: "center", rtlMode: false,
    });
    s.addText(st, {
      x: M + 3.9, y, w: CW - 5.05, h: 0.45,
      fontFace: BODY, fontSize: 16, color: TEXT, align: "right", rtlMode: true,
    });
    s.addShape(pptx.ShapeType.rect, {
      x: W - M - 1.2, y: y + 0.05, w: 0.06, h: 0.34,
      fill: { color: i < 2 ? GOLD : "233047" }, line: { color: i < 2 ? GOLD : "233047" },
    });
  });

  const px = M;
  const pw = 3.9;
  card(s, px, 2.35, pw, 3.7, NAVY);
  s.addText("وضعیت امروز", {
    x: px + 0.35, y: 2.55, w: pw - 0.7, h: 0.45,
    fontFace: HEAD, fontSize: 18, bold: true, color: GOLD, align: "right", rtlMode: true,
  });
  s.addText("• هیچ برنامه‌ای در لیارا نیست\n• نواحی DNS خالی است\n• ایرنیک هنوز پارس‌پک را می‌گوید\n• دامنه به هیچ‌جا وصل نیست", {
    x: px + 0.35, y: 3.1, w: pw - 0.7, h: 1.7,
    fontFace: BODY, fontSize: 13, color: TEXT, align: "right", rtlMode: true, lineSpacingMultiple: 1.45,
  });
  s.addShape(pptx.ShapeType.rect, {
    x: px + 0.35, y: 4.9, w: pw - 0.7, h: 0.04, fill: { color: "233047" }, line: { color: "233047" },
  });
  s.addText("قدم بعدی: ساخت برنامهٔ ورود\nبقیهٔ مراحل روی همین ساخته می‌شوند.", {
    x: px + 0.35, y: 5.05, w: pw - 0.7, h: 0.9,
    fontFace: BODY, fontSize: 12, color: MUTED, align: "right", rtlMode: true, lineSpacingMultiple: 1.35,
  });
}

pptx.writeFile({ fileName: "C:/Users/ASUS/Leo-Learn/docs/leolearn-domain.pptx" })
  .then((f) => console.log("written:", f))
  .catch((e) => { console.error(e); process.exit(1); });
