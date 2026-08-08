export type Guest = { id: string; name: string; email: string | null };

export type PreviewState = "ready" | "loading" | "empty" | "full" | "error";
