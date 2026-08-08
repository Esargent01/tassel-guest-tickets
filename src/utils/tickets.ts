import type { Guest, PreviewState } from "../types";

type TicketRoster = {
  preview: PreviewState;
  guests: Guest[];
  fullGuests: Guest[];
};

export function getVisibleGuests({ preview, guests, fullGuests }: TicketRoster): Guest[] {
  if (preview === "empty") return [];
  return preview === "full" ? fullGuests : guests;
}

export function getTicketSource({ preview, guests, fullGuests }: TicketRoster): Guest[] {
  return preview === "full" ? fullGuests : guests;
}

export function getRemainingTickets(total: number, claimed: number): number {
  return Math.max(0, total - claimed);
}
