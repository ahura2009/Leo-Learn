"use client";

import { fa } from "../lib/curriculum";
import home from "../home.module.css";

type Props = {
  seasonId: number;
  episodeNumber: number;
  unitNumber: number;
};

/* نوار بالای مسیر: سمت راست «فصل ۱: قسمت ۴» و سمت چپ «درس ۱». */
export function SeasonBar({ seasonId, episodeNumber, unitNumber }: Props) {
  return (
    <div className={home.seasonBar}>
      <span className={home.seasonBarTitle}>
        فصل {fa(seasonId)}: قسمت {fa(episodeNumber)}
      </span>
      <span className={home.seasonBarUnit}>درس {fa(unitNumber)}</span>
    </div>
  );
}
