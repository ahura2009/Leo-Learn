"use client";

import type { CSSProperties } from "react";
import { fa } from "../lib/curriculum";
import { DAILY_QUESTS, questsDoneCount, type HomeState, type QuestDef } from "../lib/home-state";
import home from "../home.module.css";
import { toneClass } from "./tone";

function QuestRow({ quest, current }: { quest: QuestDef; current: number }) {
  const cur = Math.min(quest.target, current);
  const done = cur >= quest.target;
  const pct = (cur / quest.target) * 100;

  return (
    <li className={`${home.quest} ${toneClass[quest.tone]}`} data-done={done}>
      <span className={home.questIc} aria-hidden="true">
        <svg>
          <use href={`#${quest.icon}`} />
        </svg>
      </span>
      <div className={home.questBody}>
        <div className={home.questTop}>
          <span className={home.questTitle}>{quest.title}</span>
          <span className={home.questReward}>+{fa(quest.rewardXp)} XP</span>
        </div>
        <div className={home.questBarRow}>
          <div
            className={home.questBar}
            role="progressbar"
            aria-label={quest.title}
            aria-valuemin={0}
            aria-valuemax={quest.target}
            aria-valuenow={cur}
          >
            <span className={home.questFill} style={{ width: `${pct}%` } as CSSProperties} />
          </div>
          <span className={home.questCount}>
            {fa(cur)} از {fa(quest.target)}
          </span>
        </div>
      </div>
      {done && (
        <span className={home.questCheck} aria-label="انجام شد">
          <svg aria-hidden="true">
            <use href="#i-check" />
          </svg>
        </span>
      )}
    </li>
  );
}

/* مأموریت‌های روزانه با نوار پیشرفت و جایزهٔ XP. */
export function DailyQuests({ state }: { state: HomeState }) {
  const doneCount = questsDoneCount(state);

  return (
    <section className={home.panel} aria-labelledby="quests-title">
      <div className={home.panelHead}>
        <div>
          <p className={home.panelKicker}>هر روز تازه</p>
          <h2 id="quests-title" className={home.panelTitle}>
            مأموریت‌های امروز
          </h2>
        </div>
        <span className={home.countPill}>
          {fa(doneCount)} از {fa(DAILY_QUESTS.length)} انجام شد
        </span>
      </div>
      <ul className={home.questList}>
        {DAILY_QUESTS.map((quest) => (
          <QuestRow key={quest.id} quest={quest} current={state.quests[quest.id]} />
        ))}
      </ul>
    </section>
  );
}
