import { readFileSync, writeFileSync } from "node:fs";

const JUSTIFY = `
/* متن‌های چندخطی دو طرف هم‌تراز می‌شوند تا لبهٔ راست و چپ یکسان بماند */
.subtitle,
.text,
.cardText,
.cardQuestion,
.answer {
  text-align: justify;
  text-justify: inter-word;
}
`;

function edit(file, pairs) {
  let s = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  for (const [a, b] of pairs) {
    if (!s.includes(a)) {
      console.log(`MISS ${file}: ${a.replace(/\n/g, " ")}`);
      continue;
    }
    s = s.split(a).join(b);
  }
  writeFileSync(file, s);
}

/* هیرو: کوچک‌تر، قاب لئو باریک‌تر و خود لئو بزرگ‌تر */
edit("components/sections/Hero.module.css", [
  ["padding: 72px 0 96px;", "padding: 56px 0 72px;"],
  ["grid-template-columns: 1fr 1.15fr;", "grid-template-columns: 1fr 1fr;"],
  ["gap: 48px;", "gap: 64px;"],
  ["font-size: 19px;\n  font-weight: 500;", "font-size: 18px;\n  font-weight: 500;"],
  ["font-size: clamp(46px, 6.6vw, 98px);", "font-size: clamp(40px, 5.2vw, 78px);"],
  ["margin-top: 32px;", "margin-top: 26px;"],
  ["font-size: 27px;", "font-size: 26px;"],
  ["gap: 16px;\n  margin-top: 46px;", "gap: 14px;\n  margin-top: 38px;"],
  ["height: 66px;", "height: 62px;"],
  ["padding: 0 44px;", "padding: 0 38px;"],
  ["font-size: 21px;", "font-size: 19px;"],
  ["min-height: 800px;", "min-height: 620px;"],
  ["width: 760px;\n  height: 760px;", "width: 680px;\n  height: 680px;"],
  ["width: 112%;\n  max-width: 820px;", "width: 126%;\n  max-width: 760px;"],
  ["width: 112%;", "width: 126%;"],
  ["max-width: 820px;", "max-width: 760px;"],
]);

/* تیترها تک‌خطی: سقف عرض برداشته می‌شود و پاراگراف‌ها justify می‌شوند */
edit("components/sections/Why.module.css", [
  ["  max-width: 780px;\n  margin-top: 0;", "  max-width: 100%;\n  margin-top: 0;"],
]);
edit("components/sections/Method.module.css", [["  max-width: 820px;\n", "  max-width: 100%;\n"]]);
edit("components/sections/Scenarios.module.css", [["  max-width: 760px;\n", "  max-width: 100%;\n"]]);
edit("components/sections/Faq.module.css", [["  max-width: 760px;\n", "  max-width: 100%;\n"]]);
edit("components/sections/Path.module.css", [["  max-width: 500px;\n", "  max-width: 100%;\n"]]);
edit("components/sections/Companion.module.css", [["  max-width: 480px;\n", "  max-width: 100%;\n"]]);

for (const f of ["Hero", "Why", "Method", "Companion", "Path", "Scenarios", "Faq"]) {
  const p = `components/sections/${f}.module.css`;
  const s = readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  if (!s.includes("text-align: justify;")) writeFileSync(p, s + JUSTIFY);
}
console.log("done");
