import { readFileSync, writeFileSync } from "node:fs";

let miss = 0;
function edit(file, pairs) {
  let s = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  for (const [a, b] of pairs) {
    if (!s.includes(a)) {
      console.log(`MISS ${file}: ${a.replace(/\n/g, " ")}`);
      miss++;
      continue;
    }
    s = s.split(a).join(b);
  }
  writeFileSync(file, s);
}

/* هیرو: کمی پایین‌تر، متن‌ها ریزتر، لئو همچنان بزرگ */
edit("components/sections/Hero.module.css", [
  ["padding: 56px 0 72px;", "padding: 96px 0 72px;"],
  ["font-size: 26px;", "font-size: 22px;"],
  ["font-size: 19px;\n  font-weight: 700;", "font-size: 18px;\n  font-weight: 700;"],
  ["font-size: 18px;\n  font-weight: 500;", "font-size: 17px;\n  font-weight: 500;"],
  ["font-size: 20.5px;", "font-size: 18.5px;"],
]);

/* متن‌های بدنه یک پله پایین می‌آیند؛ تیترها دست نمی‌خورند */
edit("components/sections/Method.module.css", [
  ["font-size: 22.5px;", "font-size: 19.5px;"],
  ["font-size: 20px;", "font-size: 17.5px;"],
  ["font-size: 19px;", "font-size: 17px;"],
]);
edit("components/sections/Why.module.css", [
  ["font-size: 22.5px;", "font-size: 19.5px;"],
  ["font-size: 19.5px;", "font-size: 17.5px;"],
]);
edit("components/sections/Path.module.css", [
  ["font-size: 22.5px;", "font-size: 19.5px;"],
  ["font-size: 16.5px;", "font-size: 15.5px;"],
]);
edit("components/sections/Scenarios.module.css", [
  ["font-size: 22.5px;", "font-size: 19.5px;"],
  ["font-size: 18px;", "font-size: 16.5px;"],
  ["font-size: 14px;", "font-size: 13px;"],
  ["font-size: 13.5px;", "font-size: 12.5px;"],
]);
edit("components/sections/Companion.module.css", [
  ["font-size: 22.5px;", "font-size: 19.5px;"],
  ["font-size: 20px;", "font-size: 18px;"],
  ["font-size: 16.5px;", "font-size: 15.5px;"],
  ["font-size: 34px;", "font-size: 32px;"],
  ["font-size: 30px;", "font-size: 28px;"],
]);
edit("components/sections/Faq.module.css", [
  ["font-size: 24px;", "font-size: 21px;"],
  ["font-size: 22.5px;", "font-size: 19.5px;"],
  ["font-size: 20.5px;", "font-size: 18px;"],
  ["font-size: 18.5px;", "font-size: 17px;"],
  ["font-size: 34px;", "font-size: 32px;"],
  ["font-size: 30px;", "font-size: 28px;"],
]);

/* پنل لئو: قاب و پس‌زمینه برداشته می‌شود تا صحنه جدا و آزاد دیده شود */
edit("components/sections/Companion.module.css", [
  [
    `  gap: 56px;
  padding: 56px 56px 60px;
  border: 1px solid var(--hairline);
  border-radius: 28px;
  background:
    radial-gradient(
      80% 90% at 18% 8%,
      rgba(0, 37, 111, 0.42) 0%,
      rgba(0, 37, 111, 0) 66%
    ),
    linear-gradient(155deg, #131d31 0%, #0f1626 100%);
  overflow: hidden;`,
    `  gap: 56px;
  padding: 0;`,
  ],
  /* چرخ‌فلک لئوها بزرگ‌تر */
  ["  max-width: 620px;", "  max-width: 780px;"],
  ["  aspect-ratio: 1 / 1.06;", "  aspect-ratio: 1 / 1.02;"],
  ["  width: 64%;\n  height: 78%;", "  width: 76%;\n  height: 84%;"],
  ["  --radius: 30cqw;", "  --radius: 33cqw;"],
  ["  width: 300px;\n  height: 130px;\n  margin-left: -150px;", "  width: 380px;\n  height: 170px;\n  margin-left: -190px;"],
  ["  width: min(460px, 118%);", "  width: min(560px, 122%);"],
]);

console.log(miss ? `${miss} miss(es)` : "all applied");
