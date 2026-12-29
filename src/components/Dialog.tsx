import { useEffect, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import "./Dialog.css";

type DialogProps = {
  title: string;
  onClose: () => void; // the parent unmounts the dialog
  children: ReactNode;
};

// A modal built on the browser's own <dialog> (same as KiwiTrail's HelpDialog).
// showModal() gives us, for free: Esc closes it, focus stays inside, the page
// behind can't be clicked, and a ::backdrop to darken the page.
// The parent renders this only while it should be open.
export default function Dialog({ title, onClose, children }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // On mount, open it as a modal: syncing with the browser's own open/closed
  // state, so it belongs in an effect. The guard is for StrictMode (effects run
  // twice in development).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // A click on the dark backdrop lands on the <dialog> element itself (the
  // content is inside .dialog__body), so target === dialog means "outside".
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  }

  return (
    // onClose: fired by Esc, the ✕ button and a backdrop click (they all call
    // dialog.close()), so there is one way out
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={handleClick}
    >
      <div className="dialog__body">
        <header className="dialog__header">
          <h2 id="dialog-title">{title}</h2>
          <button
            type="button"
            className="dialog__close"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
          >
            ✕
          </button>
        </header>
        <div className="dialog__content">{children}</div>
      </div>
    </dialog>
  );
}
