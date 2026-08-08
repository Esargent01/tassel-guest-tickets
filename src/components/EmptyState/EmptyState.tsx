import type { MouseEvent } from "react";
import { Button } from "../Button";
import styles from "./EmptyState.module.css";

export type EmptyStateProps = {
  onAdd: (event: MouseEvent<HTMLButtonElement>) => void;
};

export function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <p className={styles.mark} aria-hidden="true">—</p>
      <h3>No guest tickets claimed yet</h3>
      <p>Add the first person you’d like to celebrate with.</p>
      <Button onClick={onAdd}>Add a guest</Button>
    </div>
  );
}
