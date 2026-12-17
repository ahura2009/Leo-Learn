"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore, useState } from "react";
import { assetPath } from "@/lib/asset-path";
import { fa } from "../lib/curriculum";
import { activePowerOf, leagueById, powerById, standingFor } from "../lib/league";
import { getLeagueServerSnapshot, getLeagueSnapshot, subscribeLeague } from "../lib/league-store";
import { getCurrentCredentials, subscribeSession } from "../lib/auth/store";
import l from "../league.module.css";
import shell from "../shell.module.css";
import { LeagueEmblem } from "./LeagueEmblem";

type Props = {
  open: boolean;
  onClose: () => void;
  onGoLeague: () => void;
};

/* شیت پروفایل: آواتار، نام، نشان لیگ، نشان Eternals کنار نام (برای اعضای
   جاودانان)، قدرت انتخاب‌شده و خلاصهٔ جایگاه این هفته. */
export function ProfileSheet({ open, onGoLeague }: Props) {
  const state = useSyncExternalStore(subscribeLeague, getLeagueSnapshot, getLeagueServerSnapshot);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const refresh = () => setNow(Date.now());
    const first = window.setTimeout(refresh, 0);
    const id = window.setInterval(refresh, 15000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [open]);

  const creds = useSyncExternalStore(subscribeSession, getCurrentCredentials, () => null);
  const league = leagueById(state.leagueId);
  const isEternal = league.id === "eternals";
  const activePower = activePowerOf(state);
  const power = activePower ? powerById(activePower) : null;
  const view = now !== null ? standingFor(state, now) : null;

  return (
    <div
      className={`${shell.sheet} ${open ? shell.sheetOpen : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-title"
      aria-hidden={!open}
    >
      <span className={shell.grabber} aria-hidden="true" />

      <div className={l.profileHead}>
        <span className={l.profileAvatar}>
          <Image
            src={assetPath("/images/avatars/avatar-03.webp")}
            width={58}
            height={58}
            alt=""
            draggable={false}
          />
        </span>
        <div className={l.profileWho}>
          <div className={l.profileNameRow}>
            <h2 id="profile-title" className={l.profileName}>
              {state.name}
            </h2>
            {isEternal && <LeagueEmblem league="eternals" size={24} className={l.nameEmblem} />}
          </div>
          <div className={l.profileLeague} data-league={league.id}>
            <LeagueEmblem league={league.id} size={22} />
            <span>
              لیگ {league.name} <i dir="ltr">{league.latin}</i>
            </span>
          </div>
        </div>
      </div>

      {creds && (
        <div className={l.profileCred}>
          <div>
            <span>شماره موبایل</span>
            <b dir="ltr">{creds.phone}</b>
          </div>
          <div>
            <span>رمز عبور</span>
            <b dir="ltr">{creds.password ?? "در این نشست ساخته نشده"}</b>
          </div>
        </div>
      )}

      {isEternal && (
        <div className={l.profilePower} data-has={power ? "true" : "false"}>
          <span className={l.profilePowerIc} aria-hidden="true">
            <svg>
              <use href={`#${power ? power.icon : "i-sparkle"}`} />
            </svg>
          </span>
          <div className={l.profilePowerBody}>
            <p className={l.kicker}>قدرت ویژهٔ جاودانان</p>
            {power ? (
              <>
                <b className={l.profilePowerName}>{power.title}</b>
                <span className={l.profilePowerDesc}>{power.summary}</span>
              </>
            ) : (
              <span className={l.profilePowerDesc}>هنوز قدرتی انتخاب نکرده‌ای — از صفحهٔ لیگ انتخابش کن.</span>
            )}
          </div>
        </div>
      )}

      <div className={l.profileStats}>
        <div className={l.profileStat}>
          <b>{view ? fa(view.weeklyXp) : "…"}</b>
          <span>XP این هفته</span>
        </div>
        <div className={l.profileStat}>
          <b>{view ? fa(view.me.rank) : "…"}</b>
          <span>رتبهٔ این هفته</span>
        </div>
        <div className={l.profileStat}>
          <b>{fa(league.tier)}</b>
          <span>از {fa(9)} لیگ</span>
        </div>
      </div>

      <button
        className={`ll-btn ll-btn--primary ${l.profileBtn}`}
        type="button"
        tabIndex={open ? 0 : -1}
        onClick={onGoLeague}
      >
        رفتن به صفحهٔ لیگ
      </button>
    </div>
  );
}
