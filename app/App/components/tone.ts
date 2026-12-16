import home from "../home.module.css";
import type { EpisodeTone } from "../lib/curriculum";

/* نگاشت رنگ هر قسمت به کلاس CSS Module ماژول خانه.
   در هر جای صفحه (مسیر، مأموریت‌ها، نشان‌ها) از همین نگاشت استفاده می‌شود. */
export const toneClass: Record<EpisodeTone, string> = {
  green: home.toneGreen,
  sky: home.toneSky,
  sunny: home.toneSunny,
  coral: home.toneCoral,
  orange: home.toneOrange,
  greenDeep: home.toneGreenDeep,
  skyDeep: home.toneSkyDeep,
  coralDeep: home.toneCoralDeep,
  sunnyDeep: home.toneSunnyDeep,
  orangeDeep: home.toneOrangeDeep,
};
