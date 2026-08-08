import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { Button } from "../Button";
import { Field } from "../Field";
import type { Guest } from "../../types";
import { useExitAnimation } from "../../utils/useExitAnimation";
import styles from "./GuestDialog.module.css";

export type GuestDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  isOpen: boolean;
  guest: Guest | null;
  onClose: () => void;
  onSave: (guest: Omit<Guest, "id">) => Promise<void>;
};

export function GuestDialog({ dialogRef, isOpen, guest, onClose, onSave }: GuestDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const {
    isExiting: closing,
    requestExit: requestClose,
    completeExit: finishClose,
    resetExit,
  } = useExitAnimation({ onExitComplete: onClose });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    if (!dialog.open) dialog.showModal();
    setName(guest?.name ?? "");
    setEmail(guest?.email ?? "");
    setError("");
    resetExit();

    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 0);
    return () => window.clearTimeout(focusTimer);
  }, [dialogRef, guest, isOpen, resetExit]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Enter your guest’s name before saving.");
      nameRef.current?.focus();
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave({ name: name.trim(), email: email.trim() || null });
      requestClose();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "We couldn’t save this guest. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog
      className={styles.dialog}
      ref={dialogRef}
      aria-labelledby="guest-dialog-title"
      data-closing={closing || undefined}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      onTransitionEnd={(event) => {
        if (closing && event.target === event.currentTarget && event.propertyName === "opacity") finishClose();
      }}
    >
      <div className={styles.heading}>
        <h2 id="guest-dialog-title">{guest ? "Update guest details" : "Add a guest"}</h2>
        <button type="button" className={styles.close} onClick={requestClose} aria-label="Close guest form" title="Close">×</button>
      </div>
      <form noValidate onSubmit={submit}>
        {error && (
          <div className={styles.error} role="alert">
            <strong>Couldn’t save guest</strong>
            <p>{error}</p>
          </div>
        )}
        <Field
          ref={nameRef}
          id="guest-name"
          label="Guest name"
          required
          help="Required"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(error && !name.trim())}
        />
        <Field
          id="guest-email"
          type="email"
          label="Email address"
          optional
          help="We’ll only use this for ticket updates."
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <div className={styles.actions}>
          <Button onClick={requestClose}>Cancel</Button>
          <Button type="submit" variant="primary" className={styles.submit} disabled={saving}>
            {saving ? "Saving…" : guest ? "Update guest" : "Add guest"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
