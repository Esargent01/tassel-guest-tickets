import type { ReactNode } from "react";
import styles from "./Tooltip.module.css";

export type TooltipProps = {
  /** Visible tooltip text. The trigger keeps its own aria-label as the a11y name. */
  label: string;
  children: ReactNode;
  placement?: "top" | "bottom";
};

/**
 * Lightweight CSS tooltip for icon-only controls. Shows on hover and keyboard
 * focus; `aria-hidden` so screen readers rely on the trigger's aria-label, not
 * this. Fades under normal motion, appears instantly under reduced motion.
 */
export function Tooltip({ label, children, placement = "top" }: TooltipProps) {
  return (
    <span className={styles.wrap}>
      {children}
      <span className={`${styles.tip} ${styles[placement]}`} role="tooltip" aria-hidden="true">
        {label}
      </span>
    </span>
  );
}
