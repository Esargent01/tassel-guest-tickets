import type { PreviewState } from "../../types";
import styles from "./DemoControls.module.css";

// DEV-ONLY. This panel is gated behind import.meta.env.DEV by App and is never
// shipped to production. In production these required states would be specified
// in a Figma mockup / handoff, not exposed as UI.

export type DemoControlsProps = {
  preview: PreviewState;
  onPreviewChange: (state: PreviewState) => void;
  forceSaveError: boolean;
  onForceSaveErrorChange: (value: boolean) => void;
  forceLoadError: boolean;
  onForceLoadErrorChange: (value: boolean) => void;
  forceSectionCrash: boolean;
  onForceSectionCrashChange: (value: boolean) => void;
  forceAppCrash: boolean;
  onForceAppCrashChange: (value: boolean) => void;
};

export function DemoControls({
  preview,
  onPreviewChange,
  forceSaveError,
  onForceSaveErrorChange,
  forceLoadError,
  onForceLoadErrorChange,
  forceSectionCrash,
  onForceSectionCrashChange,
  forceAppCrash,
  onForceAppCrashChange,
}: DemoControlsProps) {
  return (
    <details className={styles.controls}>
      <summary>
        Prototype controls <span className={styles.badge}>Dev only</span>
      </summary>
      <p>
        Use these to review the required states and failure paths. Not part of the graduate product —
        in production these would live in a Figma mockup, not shipped UI.
      </p>

      <label>
        View state{" "}
        <select value={preview} onChange={(event) => onPreviewChange(event.target.value as PreviewState)}>
          <option value="ready">Default</option>
          <option value="loading">Loading</option>
          <option value="empty">Empty</option>
          <option value="full">Allotment full</option>
          <option value="error">Load error</option>
        </select>
      </label>

      <p className={styles.subhead}>Failure simulation</p>
      <label>
        <input type="checkbox" checked={forceSaveError} onChange={(event) => onForceSaveErrorChange(event.target.checked)} />
        Make the next save fail
      </label>
      <label>
        <input type="checkbox" checked={forceLoadError} onChange={(event) => onForceLoadErrorChange(event.target.checked)} />
        Keep failing the data load (Retry stays broken)
      </label>
      <label>
        <input type="checkbox" checked={forceSectionCrash} onChange={(event) => onForceSectionCrashChange(event.target.checked)} />
        Crash the guest section (render error)
      </label>
      <label>
        <input type="checkbox" checked={forceAppCrash} onChange={(event) => onForceAppCrashChange(event.target.checked)} />
        Crash the whole app (critical error)
      </label>
    </details>
  );
}
