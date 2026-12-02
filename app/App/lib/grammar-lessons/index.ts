import type { GrammarLesson } from "./types";

import { lesson as pastSimple } from "./past-simple";
import { lesson as presentSimple } from "./present-simple";
import { lesson as presentContinuous } from "./present-continuous";
import { lesson as pastContinuous } from "./past-continuous";
import { lesson as presentPerfect } from "./present-perfect";
import { lesson as futureWillGoingTo } from "./future-will-going-to";
import { lesson as articles } from "./articles";
import { lesson as prepositionsOfTime } from "./prepositions-of-time";
import { lesson as prepositionsOfPlace } from "./prepositions-of-place";
import { lesson as modals } from "./modals";
import { lesson as questionTags } from "./question-tags";
import { lesson as comparatives } from "./comparatives-superlatives";

/* درس‌های نوشته‌شده، بر اساس اسلاگ موضوع. هر فایل خودش null می‌دهد
   اگر درسش هنوز نوشته نشده باشد؛ صفحهٔ موضوع و «امروز» فقط درس‌های
   آماده را نشان می‌دهند. */

const bySlug: Record<string, GrammarLesson | null> = {
  "past-simple": pastSimple,
  "present-simple": presentSimple,
  "present-continuous": presentContinuous,
  "past-continuous": pastContinuous,
  "present-perfect": presentPerfect,
  "future-will-going-to": futureWillGoingTo,
  articles,
  "prepositions-of-time": prepositionsOfTime,
  "prepositions-of-place": prepositionsOfPlace,
  modals,
  "question-tags": questionTags,
  "comparatives-superlatives": comparatives,
};

/* جای گزینه‌ها را می‌چرخاند تا جواب درست همیشه در یک ستون نباشد.
   چرخش قطعی است: برای هر پرسش به اندازهٔ شمارهٔ پرسش به‌علاوهٔ شمارهٔ
   درس جابه‌جا می‌شود، پس ترتیب هر بار یکی است و جواب درست هم عوض نمی‌شود. */
function spreadOptions(lesson: GrammarLesson, offset: number): GrammarLesson {
  const check = lesson.check.map((question, index) => {
    const size = question.options.length;
    const shift = (index + offset) % size;
    const options = [
      ...question.options.slice(shift),
      ...question.options.slice(0, shift),
    ];
    const answer = (question.answer - shift + size) % size;
    return { ...question, options, answer };
  });

  return { ...lesson, check };
}

const prepared: Record<string, GrammarLesson | null> = {};
Object.entries(bySlug).forEach(([slug, lesson], offset) => {
  prepared[slug] = lesson ? spreadOptions(lesson, offset) : null;
});

export function getGrammarLesson(slug: string): GrammarLesson | null {
  return prepared[slug] ?? null;
}

/** اسلاگ موضوع‌هایی که درسشان آماده است. */
export function readyLessonSlugs(): string[] {
  return Object.entries(prepared)
    .filter(([, lesson]) => lesson !== null)
    .map(([slug]) => slug);
}

export type { GrammarLesson, GrammarQuestion, GrammarRule } from "./types";
