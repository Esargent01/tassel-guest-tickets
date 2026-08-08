import { useState } from "react";
import { Button } from "../Button";
import { Menu } from "../Menu";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import type { Guest } from "../../types";
import styles from "./GuestList.module.css";

export type GuestListProps = {
  guests: Guest[];
  editable: boolean;
  onEdit: (guest: Guest, trigger: HTMLElement | null) => void;
  onRemove: (guest: Guest) => void;
};

export function GuestList({ guests, onEdit, onRemove }: GuestListProps) {
  const [openMenuGuestId, setOpenMenuGuestId] = useState<string | null>(null);

  return (
    <ol className={styles.list}>
      {guests.map((guest, index) => (
        <li key={guest.id} className={styles.row}>
          <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{guest.name}</h3>
            <p>{guest.email ?? "Email not provided"}</p>
          </div>
          <GuestRowActions
            guest={guest}
            isMenuOpen={openMenuGuestId === guest.id}
            onMenuOpenChange={(isOpen) => {
              setOpenMenuGuestId((activeGuestId) => {
                if (isOpen) return guest.id;
                return activeGuestId === guest.id ? null : activeGuestId;
              });
            }}
            onEdit={onEdit}
            onRemove={onRemove}
          />
        </li>
      ))}
    </ol>
  );
}

/**
 * Desktop keeps the inline Edit / Remove buttons; below 48rem they collapse into
 * a right-aligned kebab menu that's easy to reach with a thumb.
 */
function GuestRowActions({
  guest,
  isMenuOpen,
  onMenuOpenChange,
  onEdit,
  onRemove,
}: {
  guest: Guest;
  isMenuOpen: boolean;
  onMenuOpenChange: (isOpen: boolean) => void;
  onEdit: (guest: Guest, trigger: HTMLElement | null) => void;
  onRemove: (guest: Guest) => void;
}) {
  const isDesktop = useMediaQuery("(min-width: 48rem)");

  if (isDesktop) {
    return (
      <div className={styles.actions}>
        <Button onClick={(event) => onEdit(guest, event.currentTarget)}>Edit</Button>
        <Button variant="danger" onClick={() => onRemove(guest)}>
          Remove<span className="sr-only"> {guest.name}</span>
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.actions}>
      <Menu
        label={`Actions for ${guest.name}`}
        isOpen={isMenuOpen}
        onOpenChange={onMenuOpenChange}
        items={[
          { label: "Edit", onSelect: (trigger) => onEdit(guest, trigger) },
          { label: "Remove", danger: true, onSelect: () => onRemove(guest) },
        ]}
      />
    </div>
  );
}
