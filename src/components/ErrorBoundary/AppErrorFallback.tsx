import { Button } from "../Button";
import styles from "./ErrorBoundary.module.css";

export type AppErrorFallbackProps = {
  onReload?: () => void;
};

/** Full-surface fallback for a critical failure — the only recovery is a reload. */
export function AppErrorFallback({ onReload = () => window.location.reload() }: AppErrorFallbackProps) {
  return (
    <div className={styles.app} role="alert">
      <div className={styles.appInner}>
        <p className={styles.mark} aria-hidden="true">!</p>
        <h1>Something went wrong</h1>
        <p>The page ran into an unexpected problem. Reloading usually fixes it.</p>
        <Button variant="primary" onClick={onReload}>Reload the page</Button>
      </div>
    </div>
  );
}
