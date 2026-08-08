import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useExitAnimation } from "../../utils/useExitAnimation";
import styles from "./Menu.module.css";

export type MenuItem = {
  label: ReactNode;
  /** Receives the trigger element so callers can restore focus after a dialog closes. */
  onSelect: (trigger: HTMLElement | null) => void;
  danger?: boolean;
};

export type MenuProps = {
  /** Accessible label + tooltip for the kebab trigger. */
  label: string;
  items: MenuItem[];
  /** Optional controlled state for coordinated menu groups. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
};

/** Compact action disclosure that works independently or as part of a coordinated group. */
export function Menu({ label, items, isOpen: controlledOpen, onOpenChange }: MenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [isMenuPresent, setIsMenuPresent] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const {
    isExiting,
    requestExit,
    completeExit,
    resetExit,
  } = useExitAnimation({
    fallbackDuration: 220,
    onExitComplete: () => setIsMenuPresent(false),
  });
  const isOpen = controlledOpen ?? uncontrolledOpen;
  const setOpen = useCallback((nextOpen: boolean) => {
    if (controlledOpen === undefined) setUncontrolledOpen(nextOpen);
    onOpenChange?.(nextOpen);
  }, [controlledOpen, onOpenChange]);

  const closeMenu = useCallback((restoreFocus = false) => {
    if (!isOpen) return;
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, [isOpen, setOpen]);

  function toggleMenu() {
    if (isOpen) {
      closeMenu();
      return;
    }
    setOpen(true);
  }

  useEffect(() => {
    if (isOpen) {
      resetExit();
      setIsMenuPresent(true);
      return;
    }
    if (isMenuPresent) requestExit();
  }, [isMenuPresent, isOpen, requestExit, resetExit]);

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) closeMenu();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenu(true);
    }
    function onFocusIn(event: FocusEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) closeMenu();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [closeMenu, isOpen]);

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={label}
        onClick={toggleMenu}
      >
        <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
      </button>
      {isMenuPresent && (
        <ul
          id={menuId}
          className={styles.menu}
          aria-label={label}
          aria-hidden={isExiting || undefined}
          inert={isExiting || undefined}
          data-state={isExiting ? "closing" : "open"}
          onTransitionEnd={(event) => {
            if (isExiting && event.target === event.currentTarget && event.propertyName === "opacity") completeExit();
          }}
        >
          {items.map((item, index) => (
            <li key={index}>
              <button
                type="button"
                className={item.danger ? `${styles.item} ${styles.danger}` : styles.item}
                onClick={() => {
                  closeMenu();
                  item.onSelect(triggerRef.current);
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
