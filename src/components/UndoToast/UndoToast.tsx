import { Tooltip } from "../Tooltip";
import type { Guest } from "../../types";
import styles from "./UndoToast.module.css";

export type UndoToastProps = {
  guest: Guest;
  onUndo: () => void;
  onDismiss: () => void;
};

export function UndoToast({ guest, onUndo, onDismiss }: UndoToastProps) {
  return (
    <aside className={styles.toast} aria-label="Guest removed">
      <span className={styles.message}><strong>{guest.name}</strong> removed</span>
      <button type="button" onClick={onUndo}>Undo</button>
      <Tooltip label="Dismiss">
        <button className={styles.dismiss} type="button" onClick={onDismiss} aria-label="Dismiss removal message">×</button>
      </Tooltip>
    </aside>
  );
}
