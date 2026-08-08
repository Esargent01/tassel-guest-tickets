# Tassel — Manage guest tickets

A mobile-first React + TypeScript prototype for a graduate managing a limited
guest-ticket allotment for a commencement ceremony.

The project is a front-end-only take-home exercise. It uses supplied mock data
and simulated asynchronous operations; there is no backend, authentication, or
payment workflow.

## What the experience supports

- Ceremony context: school, ceremony, date/time, and venue.
- Clear ticket capacity: claimed tickets, total allotment, and remaining
  capacity.
- Add a guest with a required name and optional email address.
- Update a guest’s details or remove a guest.
- Undo a guest removal.
- Loading, empty, full-allotment, load-error, and save-error states.
- Development-only controls for exercising each state and error boundary.

## Design direction

The visual system is a **Ceremony Wayfinding Ledger**: a midnight ceremony band
over a warm paper work surface, with indexed roster rows and fine rules in
place of dashboard cards. Allocation red is intentionally reserved for
capacity and decisive actions, while the main work area remains calm and
scannable.

The interface is designed mobile-first. On narrow screens, each guest’s
actions are tucked into a thumb-friendly kebab disclosure. At desktop widths,
the actions become visible inline controls.

## Accessibility

The prototype targets WCAG 2.1 AA and uses several AAA-oriented interaction
choices where practical:

- Semantic landmarks, labelled sections, and a skip link.
- Keyboard-accessible dialogs, menus, forms, and recovery actions.
- Visible high-contrast focus treatment.
- Native `<dialog>` for modal focus management.
- Plain-language validation and polite live-region confirmations.
- Required fields are expressed in both text and programmatic semantics.
- 44px targets are used for primary actions and mobile menu triggers.
- Exit motion respects `prefers-reduced-motion`.

The temporary removal toast currently uses more compact controls; this is a
known follow-up if the goal is a consistent 44 × 44px target across every
control.

## Architecture

`App` composes the screen and delegates behavior to focused hooks and
components.

| Area | Responsibility |
| --- | --- |
| `src/App.tsx` | Screen composition, dev-only failure controls, and component wiring. |
| `src/hooks/useGuestTickets.ts` | Mock loading, retry, guest mutations, notices, undo state, and derived allotment counts. |
| `src/hooks/useGuestDialog.ts` | Dialog state, selected guest, and focus restoration to the initiating control. |
| `src/utils/tickets.ts` | Pure roster-selection and ticket-count helpers. |
| `src/utils/useExitAnimation.ts` | Reusable exit presence, reduced-motion behavior, transition completion, and timeout fallback. |
| `src/components/GuestDialog` | Native dialog UI, guest form validation, and dialog-specific lifecycle. |
| `src/components/Menu` | A reusable, controllable/uncontrolled action disclosure with keyboard and focus-leave dismissal. |
| `src/components/GuestList` | Guest ledger rows and coordinated “only one guest menu open” state. |

### Reusable primitives

The component layer distinguishes between standalone primitives and feature
composition:

- `Button`, `Field`, `Menu`, `Meter`, and `Tooltip` are reusable UI building
  blocks.
- `GuestDialog`, `GuestList`, `AllocationSummary`, and `UndoToast` are
  feature-level compositions.
- `Menu` is uncontrolled by default for independent use. A caller can provide
  `isOpen` and `onOpenChange` to coordinate a group of sibling menus, as the
  guest list does.

## State behavior

The mock loader starts in a loading state and resolves to the supplied two
guest records. The development controls can switch the screen into these
states:

| State | Behavior |
| --- | --- |
| Loading | Skeleton/loading presentation while the mock request is pending. |
| Empty | No guest rows; an add-guest call to action remains available. |
| Full | Five mock guests are shown; adding is disabled while update and removal remain available. |
| Load error | A retry action repeats the simulated load operation. |
| Save error | Saving the form reports an inline error without losing entered values. |

Removing a guest creates an undo toast and announces the changed remaining
ticket count. Updating a guest or adding one produces a polite confirmation.

## Motion and transient UI

Entrance motion is CSS-driven using `@starting-style`, opacity, and transforms.
The dialog and compact action menu use `useExitAnimation` because their exit
must remain present long enough for the CSS transition to finish.

The hook:

1. starts an exit state;
2. completes it on `transitionend`;
3. uses a bounded timeout fallback if an event is missed; and
4. exits immediately when reduced motion is preferred.

Menus also close when focus moves outside their trigger/menu group, when
Escape is pressed, or when a pointer interaction occurs outside the menu.

## Local development

### Prerequisites

- Node.js 20 or later is recommended.
- npm.

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local URL when the development server is ready.

### Validate a production build

```bash
npm run build
```

This runs TypeScript project checks and produces a Vite build in `dist/`.

### Type-check only

```bash
npm run lint
```

Despite its script name, this command performs TypeScript checks rather than a
separate lint rule set.

## Mock data

The starter scenario is Arizona State University’s Spring 2026 Commencement at
Sun Devil Stadium. The application begins with two claimed tickets out of five:
Maria Delgado (with email) and James Okafor (without email).

Mock data lives in `src/data/mockGuests.ts`; the fake asynchronous loader and
retry helper live in `src/data/loadGuests.ts`.

## Scope and intentional omissions

This prototype intentionally does not include:

- a real API, persistence layer, or optimistic-server reconciliation;
- authentication, payments, or invitation delivery;
- an administrator experience;
- analytics or production error-reporting integration.

In a production implementation, the ticket and guest hooks would be adapted to
a typed API client, server validation would remain authoritative, and
destructive actions would be reconciled against the latest allotment.
