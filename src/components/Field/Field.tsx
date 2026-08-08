import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import styles from "./Field.module.css";

export type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: ReactNode;
  help?: ReactNode;
  optional?: boolean;
};

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { id, label, help, optional, required, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const helpId = help ? `${id}-help` : undefined;
  const describedByValue = [describedBy, helpId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        <span className={styles.name}>
          {label}
          {required && <span className={styles.req} aria-hidden="true"> *</span>}
        </span>
        {optional && <span className={styles.optional}>Optional</span>}
      </label>
      <input
        ref={ref}
        id={id}
        required={required}
        aria-required={required || undefined}
        aria-describedby={describedByValue}
        {...rest}
      />
      {help && <p id={helpId}>{help}</p>}
    </div>
  );
});
