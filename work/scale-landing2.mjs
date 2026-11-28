import { readFileSync, writeFileSync } from "node:fs";

const edits = {
  "app/globals.css": [["--hero-width: 1180px;", "--hero-width: 1320px;"]],

  "components/sections/Hero.module.css": [
    ["grid-template-columns: 1.12fr 1fr;", "grid-template-columns: 1fr 1.15fr;"],
    ["gap: 56px;", "gap: 48px;"],
    ["padding: 7px 16px;", "padding: 8px 18px;"],
    ["font-size: 17.5px;", "font-size: 19px;"],
    ["font-size: clamp(42px, 5.4vw, 84px);", "font-size: clamp(46px, 6.6vw, 98px);"],
    ["line-height: 1.3;", "line-height: 1.26;"],
    ["letter-spacing: -0.6px;", "letter-spacing: -1.2px;"],
    ["margin-top: 28px;", "margin-top: 32px;"],
    ["max-width: 660px;", "max-width: 640px;"],
    ["font-size: 24px;", "font-size: 27px;"],
    ["gap: 14px;\n  margin-top: 40px;", "gap: 16px;\n  margin-top: 46px;"],
    ["height: 60px;", "height: 66px;"],
    ["padding: 0 38px;", "padding: 0 44px;"],
    ["font-size: 19px;", "font-size: 21px;"],
    ["min-height: 640px;", "min-height: 800px;"],
    ["width: 620px;\n  height: 620px;", "width: 760px;\n  height: 760px;"],
    ["max-width: 680px;", "width: 112%;\n  max-width: 820px;"],
    ["padding: 11px 20px;", "padding: 13px 23px;"],
    ["border-radius: 16px;", "border-radius: 18px;"],
    ["font-size: 17px;", "font-size: 19px;"],
  ],

  "components/sections/Method.module.css": [
    ["font-size: 52px;", "font-size: 60px;"],
    ["font-size: 20px;", "font-size: 22.5px;"],
    ["font-size: 26px;", "font-size: 30px;"],
    ["font-size: 18px;", "font-size: 20px;"],
    ["font-size: 17px;", "font-size: 19px;"],
    ["font-size: 15px;", "font-size: 16.5px;"],
  ],

  "components/sections/Why.module.css": [
    ["font-size: 52px;", "font-size: 60px;"],
    ["font-size: 23px;", "font-size: 27px;"],
    ["font-size: 20px;", "font-size: 22.5px;"],
    ["font-size: 17.5px;", "font-size: 19.5px;"],
  ],

  "components/sections/Path.module.css": [
    ["font-size: 48px;", "font-size: 56px;"],
    ["font-size: 34px;", "font-size: 38px;"],
    ["font-size: 20px;", "font-size: 22.5px;"],
    ["font-size: 15px;", "font-size: 16.5px;"],
  ],

  "components/sections/Scenarios.module.css": [
    ["font-size: 52px;", "font-size: 60px;"],
    ["font-size: 20px;", "font-size: 22.5px;"],
    ["font-size: 16px;", "font-size: 18px;"],
    ["font-size: 15px;", "font-size: 16.5px;"],
    ["font-size: 13px;", "font-size: 14px;"],
    ["font-size: 12.5px;", "font-size: 13.5px;"],
  ],

  "components/sections/Companion.module.css": [
    ["font-size: 48px;", "font-size: 56px;"],
    ["font-size: 32px;", "font-size: 34px;"],
    ["font-size: 28px;", "font-size: 30px;"],
    ["font-size: 20px;", "font-size: 22.5px;"],
    ["font-size: 18px;", "font-size: 20px;"],
    ["font-size: 15px;", "font-size: 16.5px;"],
  ],

  "components/sections/Faq.module.css": [
    ["font-size: 52px;", "font-size: 60px;"],
    ["font-size: 21px;", "font-size: 24px;"],
    ["font-size: 20px;", "font-size: 22.5px;"],
    ["font-size: 18.5px;", "font-size: 20.5px;"],
    ["font-size: 17px;", "font-size: 18.5px;"],
    ["font-size: 15px;", "font-size: 16.5px;"],
    ["font-size: 32px;", "font-size: 34px;"],
    ["font-size: 28px;", "font-size: 30px;"],
  ],
};

let misses = 0;
for (const [file, pairs] of Object.entries(edits)) {
  let css = readFileSync(file, "utf8");
  for (const [from, to] of pairs) {
    if (!css.includes(from)) {
      console.log(`MISS  ${file}: ${from.replace(/\n/g, " ")}`);
      misses++;
      continue;
    }
    css = css.split(from).join(to);
  }
  writeFileSync(file, css);
}
console.log(misses ? `${misses} miss(es)` : "all applied");
