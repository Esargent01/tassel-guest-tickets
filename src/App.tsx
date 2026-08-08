import { useState } from "react";
import {
  AllocationSummary,
  CeremonyBand,
  DemoControls,
  EmptyState,
  ErrorBoundary,
  GuestDialog,
  GuestList,
  GuestSection,
  LoadingState,
  SectionError,
  UndoToast,
} from "./components";
import { ceremony } from "./data";
import { useGuestDialog } from "./hooks/useGuestDialog";
import { useGuestTickets } from "./hooks/useGuestTickets";

/** Dev-only: throws on render so the error boundaries can be exercised. */
function Boom(): never {
  throw new Error("Simulated failure (dev toggle).");
}

function App() {
  const [forceSaveError, setForceSaveError] = useState(false);
  const [forceLoadError, setForceLoadError] = useState(false);
  const [forceSectionCrash, setForceSectionCrash] = useState(false);
  const [forceAppCrash, setForceAppCrash] = useState(false);
  const tickets = useGuestTickets({
    shouldFailLoad: forceLoadError,
    shouldFailSave: forceSaveError,
  });
  const dialog = useGuestDialog();

  async function handleSave(nextGuest: { name: string; email: string | null }) {
    await tickets.saveGuest(nextGuest, dialog.editingGuest);
  }

  return (
    <div className="app-shell">
      {forceAppCrash && <Boom />}
      <a className="skip-link" href="#main-content">Skip to guest tickets</a>
      <div className="live-region" role="status" aria-live="polite" aria-atomic="true">{tickets.notice}</div>

      <CeremonyBand
        title="Manage guest tickets"
        facts={[
          { label: "School", value: ceremony.school },
          { label: "Ceremony", value: ceremony.name },
          { label: "When", value: ceremony.date },
          { label: "Where", value: ceremony.venue },
        ]}
      />

      <main id="main-content" className="page-frame" tabIndex={-1}>
        {tickets.preview === "loading" ? (
          <LoadingState />
        ) : tickets.preview === "error" ? (
          <SectionError
            title="We couldn’t load your guests"
            message="The guest roster didn’t load. Check your connection and try again."
            onRetry={tickets.retryLoad}
          />
        ) : (
          <>
            <ErrorBoundary fallback={(reset) => <SectionError title="The allocation summary didn’t load" onRetry={reset} />}>
              <AllocationSummary
                claimed={tickets.claimed}
                total={ceremony.total}
                onAddGuest={dialog.openAddGuest}
              />
            </ErrorBoundary>

            <ErrorBoundary
              resetKeys={[forceSectionCrash]}
              fallback={(reset) => <SectionError title="Your guest list didn’t load" onRetry={reset} />}
            >
              {forceSectionCrash && <Boom />}
              <GuestSection
                title="Your guests"
                subtitle={tickets.claimed === 0 ? "Start with someone who should share the day." : "Each guest claims one ticket."}
              >
                {tickets.visibleGuests.length === 0 ? (
                  <EmptyState onAdd={(event) => dialog.openAddGuest(event.currentTarget)} />
                ) : (
                  <GuestList guests={tickets.visibleGuests} editable={tickets.preview !== "full"} onEdit={dialog.openEditGuest} onRemove={tickets.removeGuest} />
                )}
              </GuestSection>
            </ErrorBoundary>
          </>
        )}

        {tickets.undoGuest && <UndoToast guest={tickets.undoGuest} onUndo={tickets.undoRemove} onDismiss={tickets.dismissUndo} />}

        {import.meta.env.DEV && (
          <DemoControls
            preview={tickets.preview}
            onPreviewChange={tickets.setPreview}
            forceSaveError={forceSaveError}
            onForceSaveErrorChange={setForceSaveError}
            forceLoadError={forceLoadError}
            onForceLoadErrorChange={setForceLoadError}
            forceSectionCrash={forceSectionCrash}
            onForceSectionCrashChange={setForceSectionCrash}
            forceAppCrash={forceAppCrash}
            onForceAppCrashChange={setForceAppCrash}
          />
        )}
      </main>

      <GuestDialog
        dialogRef={dialog.dialogRef}
        isOpen={dialog.isDialogOpen}
        guest={dialog.editingGuest}
        onClose={dialog.completeClose}
        onSave={handleSave}
      />
    </div>
  );
}

export default App;
