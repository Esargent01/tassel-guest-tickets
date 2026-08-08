import type { Guest } from "../types";
import { initialGuests } from "./mockGuests";

/**
 * Retry a flaky async operation a few times, then give up. Used for
 * non-critical/background loads so transient failures self-heal silently
 * instead of surfacing an error to the user on the first blip.
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  { retries = 1, delay = 300 }: { retries?: number; delay?: number } = {},
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt < retries) await new Promise((resolve) => window.setTimeout(resolve, delay));
    }
  }
  throw lastError;
}

/**
 * Mock async load of the guest roster. `fail` forces every attempt to reject,
 * so the load-error state and its retry can be exercised from the dev panel.
 * Transient failures are absorbed by withRetry before an error ever surfaces.
 */
export function loadGuests(
  { fail = false, delay = 600 }: { fail?: boolean; delay?: number } = {},
): Promise<Guest[]> {
  return withRetry(
    () =>
      new Promise<Guest[]>((resolve, reject) => {
        window.setTimeout(() => {
          if (fail) reject(new Error("Guest roster failed to load."));
          else resolve(initialGuests);
        }, delay);
      }),
    { retries: 1, delay: 300 },
  );
}
