/* آواتارهای آمادهٔ پروفایل — عکس‌های کاراکتری، بدون نیاز به آپلود.
   شناسهٔ انتخاب‌شده در حساب کاربر ذخیره می‌شود.
   «لئو» عمداً این‌جا نیست: لئو همراهِ اپ است، نه آواتار کاربر. */

export const AVATARS = [
  { id: "a1", label: "پسر با عینک", src: "/images/avatars/avatar-01.webp" },
  { id: "a2", label: "دختر با موی بافته", src: "/images/avatars/avatar-02.webp" },
  { id: "a3", label: "پسر با هدفون", src: "/images/avatars/avatar-03.webp" },
  { id: "a4", label: "دختر با پولور راه‌راه", src: "/images/avatars/avatar-04.webp" },
  { id: "a5", label: "پسر با موی فر", src: "/images/avatars/avatar-05.webp" },
  { id: "a6", label: "دختر با عینک گرد", src: "/images/avatars/avatar-06.webp" },
  { id: "a7", label: "پسر با کراوات", src: "/images/avatars/avatar-07.webp" },
  { id: "a8", label: "دختر با هدفون", src: "/images/avatars/avatar-08.webp" },
  { id: "a9", label: "پسر با کت مشکی", src: "/images/avatars/avatar-09.webp" },
  { id: "a10", label: "دختر با کلاه کپ", src: "/images/avatars/avatar-10.webp" },
] as const;

export type AvatarId = (typeof AVATARS)[number]["id"];

export function avatarById(id: string | null | undefined) {
  return AVATARS.find((item) => item.id === id) ?? AVATARS[0];
}
