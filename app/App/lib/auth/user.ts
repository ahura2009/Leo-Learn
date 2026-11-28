import type { AuthUser } from "./types";
import { GOALS, type Goal, type Profile } from "../types";

/** پروفایل اپ فقط وقتی ساخته می‌شود که onboarding تمام شده باشد. */
export function profileFromUser(user: AuthUser | null): Profile | null {
  if (!user || !user.name || !user.onboardedAt) return null;

  const stored = (user.goals ?? []).filter((item): item is Goal =>
    GOALS.includes(item as Goal),
  );
  const primary = user.goal ?? "daily";
  const goals = stored.length > 0 ? stored : [primary];

  return {
    name: user.name,
    level: user.level ?? "A1",
    goal: goals[0] ?? primary,
    goals,
    scheduleDays: (user.scheduleDays ?? []).filter(
      (day) => Number.isInteger(day) && day >= 0 && day <= 6,
    ),
    scheduleTime: user.scheduleTime ?? "",
    avatar: user.avatar ?? "leo",
    bio: user.bio ?? "",
    dailyMinutes: user.dailyMinutes ?? 10,
    createdAt: user.createdAt,
    onboardedAt: user.onboardedAt,
  };
}

/** مقصد بعد از ورود: کاربر قدیمی به داشبورد، کاربر تازه به onboarding. */
export function destinationFor(user: AuthUser): "/App" | "/App/onboarding" {
  return user.onboardedAt ? "/App" : "/App/onboarding";
}
