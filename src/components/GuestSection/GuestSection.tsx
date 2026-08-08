import type { ReactNode } from "react";
import styles from "./GuestSection.module.css";

export type GuestSectionProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function GuestSection({ title, subtitle, children }: GuestSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="guest-title">
      <div className={styles.heading}>
        <h2 id="guest-title">{title}</h2>
        <p>{subtitle}</p>
      </div>
      {children}
    </section>
  );
}
