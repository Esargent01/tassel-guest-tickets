import type { Guest } from "../types";

// Mock data only. Kept out of the visual components so they stay purely
// presentational; App wires this in as props. In production this would come
// from an API, not a static module.

export const ceremony = {
  school: "Arizona State University",
  name: "Spring 2026 Commencement",
  date: "Monday, May 11, 2026 · 5:00 PM",
  venue: "Sun Devil Stadium",
  total: 5,
};

export const initialGuests: Guest[] = [
  { id: "g1", name: "Maria Delgado", email: "maria@example.com" },
  { id: "g2", name: "James Okafor", email: null },
];

export const fullGuests: Guest[] = [
  ...initialGuests,
  { id: "g3", name: "Amara Singh", email: null },
  { id: "g4", name: "Noah Bennett", email: null },
  { id: "g5", name: "Rina Patel", email: null },
];
