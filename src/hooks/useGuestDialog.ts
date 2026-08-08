import { useCallback, useRef, useState } from "react";
import type { Guest } from "../types";

export function useGuestDialog() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const openAddGuest = useCallback((trigger: HTMLElement | null) => {
    lastTrigger.current = trigger ?? (document.activeElement as HTMLElement | null);
    setEditingGuest(null);
    setIsDialogOpen(true);
  }, []);

  const openEditGuest = useCallback((guest: Guest, trigger: HTMLElement | null) => {
    lastTrigger.current = trigger ?? (document.activeElement as HTMLElement | null);
    setEditingGuest(guest);
    setIsDialogOpen(true);
  }, []);

  const completeClose = useCallback(() => {
    dialogRef.current?.close();
    setIsDialogOpen(false);
    setEditingGuest(null);
    window.setTimeout(() => lastTrigger.current?.focus(), 0);
  }, []);

  return {
    dialogRef,
    isDialogOpen,
    editingGuest,
    openAddGuest,
    openEditGuest,
    completeClose,
  };
}
