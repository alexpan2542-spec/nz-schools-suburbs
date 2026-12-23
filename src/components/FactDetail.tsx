import { useEffect, useRef, type ReactNode } from "react";

type FactDetailProps = {
  title: string;
  onBack: () => void;
  children: ReactNode;
};

/**
 * The detail view (layer 2): slides over the result panel, with a ← Back button.
 * It covers the panel (DetailPanel.css makes the panel its positioning box) and
 * scrolls on its own, so the rows keep their scroll position underneath.
 */
export default function FactDetail({
  title,
  onBack,
  children,
}: FactDetailProps) {
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Keyboard users land on Back; Esc also goes back.
    // (The element that opened the view gets the focus back: SchoolDetails.)
    backRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  return (
    <section className="fact-detail" aria-label={title}>
      <div className="fact-detail__bar">
        <button
          ref={backRef}
          type="button"
          className="fact-detail__back"
          onClick={onBack}
        >
          ← Back
        </button>
      </div>
      <div className="fact-detail__body">
        <h3 className="fact-detail__title">{title}</h3>
        {children}
      </div>
    </section>
  );
}
