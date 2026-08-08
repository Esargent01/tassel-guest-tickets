import { useCallback, useEffect, useRef, useState } from "react";
import { ceremony, fullGuests, loadGuests } from "../data";
import type { Guest, PreviewState } from "../types";
import { getRemainingTickets, getTicketSource, getVisibleGuests } from "../utils/tickets";

type GuestTicketOptions = {
  shouldFailLoad: boolean;
  shouldFailSave: boolean;
};

export function useGuestTickets({ shouldFailLoad, shouldFailSave }: GuestTicketOptions) {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [preview, setPreview] = useState<PreviewState>("loading");
  const [notice, setNotice] = useState("");
  const [undoGuest, setUndoGuest] = useState<Guest | null>(null);
  const optionsRef = useRef({ shouldFailLoad, shouldFailSave });
  optionsRef.current = { shouldFailLoad, shouldFailSave };

  const retryLoad = useCallback(async () => {
    setPreview("loading");
    try {
      const loaded = await loadGuests({ fail: optionsRef.current.shouldFailLoad });
      setGuests(loaded);
      setPreview("ready");
    } catch {
      setPreview("error");
    }
  }, []);

  useEffect(() => {
    void retryLoad();
  }, [retryLoad]);

  const visibleGuests = getVisibleGuests({ preview, guests, fullGuests });
  const claimed = visibleGuests.length;
  const remaining = getRemainingTickets(ceremony.total, claimed);

  const saveGuest = useCallback(async (nextGuest: Omit<Guest, "id">, editingGuest: Guest | null) => {
    await new Promise((resolve) => window.setTimeout(resolve, 550));
    if (optionsRef.current.shouldFailSave) {
      throw new Error("We couldn’t save this guest. Check your connection and try again.");
    }

    if (editingGuest) {
      const source = getTicketSource({ preview, guests, fullGuests });
      setGuests(source.map((guest) => (guest.id === editingGuest.id ? { ...guest, ...nextGuest } : guest)));
      if (preview === "full") setPreview("ready");
      setNotice(`${nextGuest.name} was updated.`);
      return;
    }

    setGuests((current) => [...current, { id: crypto.randomUUID(), ...nextGuest }]);
    setNotice(`${nextGuest.name} was added to your guest tickets.`);
  }, [guests, preview]);

  const removeGuest = useCallback((guest: Guest) => {
    const source = getTicketSource({ preview, guests, fullGuests });
    setGuests(source.filter((item) => item.id !== guest.id));
    if (preview === "full") setPreview("ready");
    setUndoGuest(guest);
    setNotice(`${guest.name} was removed. You now have ${getRemainingTickets(ceremony.total, source.length - 1)} tickets remaining.`);
  }, [guests, preview]);

  const undoRemove = useCallback(() => {
    if (!undoGuest) return;
    setGuests((current) => [...current, undoGuest]);
    setNotice(`${undoGuest.name} was restored.`);
    setUndoGuest(null);
  }, [undoGuest]);

  return {
    preview,
    setPreview,
    notice,
    undoGuest,
    dismissUndo: () => setUndoGuest(null),
    visibleGuests,
    claimed,
    remaining,
    retryLoad,
    saveGuest,
    removeGuest,
    undoRemove,
  };
}
