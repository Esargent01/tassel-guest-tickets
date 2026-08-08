import styles from "./LoadingState.module.css";

export function LoadingState() {
  return (
    <div className={styles.loading} role="status" aria-live="polite">
      <span className="sr-only">Loading guest tickets</span>
      <div className={`${styles.skeleton} ${styles.allocationSkeleton}`} aria-hidden="true" />
      <div className={`${styles.skeleton} ${styles.line}`} aria-hidden="true" />
      <div className={`${styles.skeleton} ${styles.line} ${styles.short}`} aria-hidden="true" />
      <div className={`${styles.skeleton} ${styles.row}`} aria-hidden="true" />
      <div className={`${styles.skeleton} ${styles.row}`} aria-hidden="true" />
    </div>
  );
}
