import { Button } from "../Button";
import { Meter } from "../Meter";
import styles from "./AllocationSummary.module.css";

export type AllocationSummaryProps = {
  claimed: number;
  total: number;
  onAddGuest: (trigger: HTMLElement) => void;
};

export function AllocationSummary({ claimed, total, onAddGuest }: AllocationSummaryProps) {
  const isFull = claimed >= total;
  const remaining = total - claimed;

  return (
    <section className={styles.allocation} aria-labelledby="allocation-title">
      <div className={styles.marker} aria-hidden="true">
        <span>{claimed}</span>
        <i>of</i>
        <span>{total}</span>
      </div>
      <div className={styles.copy}>
        <h2 id="allocation-title">{claimed} of {total} tickets claimed</h2>
        <p>
          {isFull
            ? "Your ticket allotment is fully claimed. Remove or update a guest to make a change."
            : `${remaining} ${remaining === 1 ? "ticket" : "tickets"} remaining for the people you want beside you.`}
        </p>
        <Meter value={claimed} max={total} />
      </div>
      <Button
        variant="primary"
        className={styles.action}
        disabled={isFull}
        onClick={(event) => onAddGuest(event.currentTarget)}
      >
        Add a guest
      </Button>
    </section>
  );
}
