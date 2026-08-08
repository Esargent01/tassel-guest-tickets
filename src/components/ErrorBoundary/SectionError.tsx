import { Button } from "../Button";
import styles from "./ErrorBoundary.module.css";

export type SectionErrorProps = {
  title?: string;
  message?: string;
  onRetry: () => void;
};

/** Inline, recoverable error for a single section — keeps the rest of the page alive. */
export function SectionError({
  title = "This section didn’t load",
  message = "Something went wrong while showing this part of the page.",
  onRetry,
}: SectionErrorProps) {
  return (
    <div className={styles.section} role="alert">
      <div className={styles.sectionCopy}>
        <h3>{title}</h3>
        <p>{message}</p>
      </div>
      <Button onClick={onRetry}>Retry</Button>
    </div>
  );
}
