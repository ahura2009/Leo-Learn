import { readFileSync, writeFileSync } from "node:fs";

const edits = {
  "app/globals.css": [
    ["--page-width: 1360px;", "--page-width: 1180px;"],
    ["--hero-width: 1440px;", "--hero-width: 1180px;"],
    ["--gutter: 40px;", "--gutter: 48px;"],
  ],
  "components/sections/Hero.module.css": [
    ["padding: 104px 0 132px;", "padding: 72px 0 96px;"],
    ["gap: 64px;", "gap: 56px;"],
    ["font-size: 17.5px;", "font-size: 19px;"],
    ["font-size: 16.5px;", "font-size: 17.5px;"],
    ["font-size: clamp(50px, 4.4vw, 76px);", "font-size: clamp(46px, 6.4vw, 94px);"],
    ["line-height: 1.42;", "line-height: 1.3;"],
    ["max-width: 600px;", "max-width: 660px;"],
    ["font-size: 20.5px;", "font-size: 24px;"],
    ["height: 56px;", "height: 60px;"],
    ["padding: 0 34px;", "padding: 0 38px;"],
    ["font-size: 16px;", "font-size: 17px;"],
    ["padding: 72px 0 88px;", "padding: 64px 0 80px;"],
    ["font-size: clamp(34px, 9.5vw, 46px);", "font-size: clamp(36px, 9.8vw, 50px);"],
    ["font-size: 18.5px;", "font-size: 20.5px;"],
  ],
  "components/sections/Method.module.css": [
    ["padding: 120px 0 40px;", "padding: 96px 0 32px;"],
    ["font-size: 42px;", "font-size: 52px;"],
    ["font-size: 17.5px;", "font-size: 20px;"],
    ["font-size: 22.5px;", "font-size: 26px;"],
    ["font-size: 15.5px;", "font-size: 17px;"],
    ["font-size: 16px;", "font-size: 18px;"],
    ["font-size: 14px;", "font-size: 15px;"],
  ],
  "components/sections/Why.module.css": [
    ["padding: 120px 0 40px;", "padding: 96px 0 32px;"],
    ["font-size: 42px;", "font-size: 52px;"],
    ["font-size: 17.5px;", "font-size: 20px;"],
    ["font-size: 19.5px;", "font-size: 23px;"],
    ["font-size: 15.5px;", "font-size: 17.5px;"],
    ["padding: 26px 24px 30px;", "padding: 30px 28px 34px;"],
  ],
  "components/sections/Path.module.css": [
    ["padding: 120px 0 40px;", "padding: 96px 0 32px;"],
    ["font-size: 38px;", "font-size: 48px;"],
    ["font-size: 17.5px;", "font-size: 20px;"],
    ["font-size: 30px;", "font-size: 34px;"],
    ["font-size: 13.5px;", "font-size: 15px;"],
    ["font-size: 14px;", "font-size: 15px;"],
  ],
  "components/sections/Scenarios.module.css": [
    ["padding: 120px 0 40px;", "padding: 96px 0 32px;"],
    ["font-size: 42px;", "font-size: 52px;"],
    ["font-size: 17.5px;", "font-size: 20px;"],
    ["font-size: 14.5px;", "font-size: 16px;"],
    ["font-size: 12px;", "font-size: 13px;"],
    ["font-size: 11.5px;", "font-size: 12.5px;"],
    ["font-size: 14px;", "font-size: 15px;"],
  ],
  "components/sections/Companion.module.css": [
    ["padding: 120px 0 40px;", "padding: 96px 0 32px;"],
    ["font-size: 38px;", "font-size: 48px;"],
    ["font-size: 17.5px;", "font-size: 20px;"],
    ["font-size: 16.5px;", "font-size: 18px;"],
    ["font-size: 13.5px;", "font-size: 15px;"],
    ["font-size: 14px;", "font-size: 15px;"],
    ["font-size: 30px;", "font-size: 32px;"],
    ["font-size: 26px;", "font-size: 28px;"],
  ],
  "components/sections/Faq.module.css": [
    ["padding: 120px 0 140px;", "padding: 96px 0 120px;"],
    ["font-size: 42px;", "font-size: 52px;"],
    ["font-size: 18.5px;", "font-size: 21px;"],
    ["font-size: 16.5px;", "font-size: 18.5px;"],
    ["font-size: 17.5px;", "font-size: 20px;"],
    ["font-size: 15.5px;", "font-size: 17px;"],
    ["font-size: 30px;", "font-size: 32px;"],
    ["font-size: 26px;", "font-size: 28px;"],
    ["font-size: 14px;", "font-size: 15px;"],
  ],
};

let misses = 0;
for (const [file, pairs] of Object.entries(edits)) {
  let css = readFileSync(file, "utf8");
  for (const [from, to] of pairs) {
    if (!css.includes(from)) {
      console.log(`MISS  ${file}: ${from}`);
      misses++;
      continue;
    }
    css = css.split(from).join(to);
  }
  writeFileSync(file, css);
  console.log(`ok    ${file}`);
}
console.log(misses ? `${misses} miss(es)` : "all applied");
