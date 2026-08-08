import styles from "./Meter.module.css";

export type MeterProps = {
  value: number;
  max: number;
};

export function Meter({ value, max }: MeterProps) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className={styles.meter} aria-hidden="true">
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
