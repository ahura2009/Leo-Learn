"use client";

import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { fa } from "../lib/curriculum";
import { CAFE_EVENT } from "../lib/home-state";
import home from "../home.module.css";

type Props = {
  doneDays: number;
  todayDone: boolean;
  onStartToday: () => void;
};

/* رویداد ویژهٔ هفته: هفتهٔ کافه با لئوی باریستا. نوار روزها پیشرفت
   چالش را نشان می‌دهد؛ دکمه چالش امروز را باز می‌کند. */
export function WeeklyEvent({ doneDays, todayDone, onStartToday }: Props) {
  const days = Array.from({ length: CAFE_EVENT.totalDays }, (_, i) => i + 1);
  const todayNumber = Math.min(CAFE_EVENT.totalDays, doneDays + 1);

  return (
    <section className={home.event} aria-labelledby="event-title">
      <div className={home.eventArt} aria-hidden="true">
        <Image
          src={assetPath("/images/Leo/leo-barista-360.webp")}
          width={118}
          height={158}
          alt=""
          priority
          draggable={false}
        />
      </div>

      <span className={home.eventTag}>
        <svg aria-hidden="true">
          <use href="#i-sparkle" />
        </svg>
        رویداد ویژه
      </span>
      <h2 id="event-title" className={home.eventTitle}>
        {CAFE_EVENT.title}
      </h2>
      <p className={home.eventLead}>{CAFE_EVENT.lead}</p>

      <div
        className={home.eventDays}
        role="progressbar"
        aria-label="روزهای انجام‌شدهٔ هفتهٔ کافه"
        aria-valuemin={0}
        aria-valuemax={CAFE_EVENT.totalDays}
        aria-valuenow={doneDays}
      >
        {days.map((day) => {
          const isDone = day <= doneDays;
          const isToday = !todayDone && day === todayNumber;
          return (
            <span
              key={day}
              className={`${home.day} ${isDone ? home.dayDone : ""} ${isToday ? home.dayToday : ""}`}
              aria-hidden="true"
            >
              {isDone ? (
                <svg width="12" height="12">
                  <use href="#i-check" />
                </svg>
              ) : (
                fa(day)
              )}
            </span>
          );
        })}
        <span className={home.eventDaysLabel}>
          {todayDone
            ? `${fa(doneDays)} از ${fa(CAFE_EVENT.totalDays)} روز انجام شد`
            : `روز ${fa(todayNumber)} از ${fa(CAFE_EVENT.totalDays)}`}
        </span>
      </div>

      <button
        className={home.eventCta}
        type="button"
        data-done={todayDone}
        disabled={todayDone}
        onClick={onStartToday}
      >
        {todayDone && (
          <svg aria-hidden="true">
            <use href="#i-check" />
          </svg>
        )}
        {todayDone ? "چالش امروز انجام شد" : "شروع چالش امروز"}
      </button>
    </section>
  );
}
