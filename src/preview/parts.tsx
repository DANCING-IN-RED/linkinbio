"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { linkTargetProps } from "@/lib/format";
import { email, socials } from "./content";

export function Socials({ className }: { className?: string }) {
  return (
    <ul className={className} aria-label="Social">
      {socials.map((s) => (
        <li key={s.id}>
          <a href={s.url} {...linkTargetProps(s.url)} aria-label={s.label}>
            <Icon name={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Opens an email. The word also turns into the address, so it still works
 * where no mail app answers (in-app browsers, some desktops).
 */
export function Contact({ className, revealedClass }: { className?: string; revealedClass?: string }) {
  const [shown, setShown] = useState(false);
  return (
    <a
      href={`mailto:${email}`}
      onClick={() => setShown(true)}
      aria-label={`Contact, ${email}`}
      className={`${className ?? ""} ${shown ? (revealedClass ?? "") : ""}`}
    >
      {shown ? email : "Contact"}
    </a>
  );
}
