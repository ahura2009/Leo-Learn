"use client";

import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { avatarById } from "../lib/avatars";
import styles from "./Avatar.module.css";

/* آواتار کاربر: عکس کاراکتری انتخاب‌شده، و برای «لئو» چهرهٔ همراه اپ. */
export function Avatar({
  id,
  name,
  size = 88,
}: {
  id: string | null | undefined;
  name: string;
  size?: number;
}) {
  const style = { width: size, height: size };

  if (id === "leo") {
    return (
      <span
        className={styles.leo}
        style={{ ...style, borderRadius: Math.round(size * 0.32) }}
      >
        <Image
          src={assetPath("/images/leo-avatar.webp")}
          alt=""
          width={200}
          height={200}
          className={styles.image}
        />
      </span>
    );
  }

  const avatar = avatarById(id);

  return (
    <span className={styles.photo} style={style}>
      <Image
        src={assetPath(avatar.src)}
        alt={`آواتار ${name}`}
        width={96}
        height={96}
        className={styles.photoImage}
      />
    </span>
  );
}
