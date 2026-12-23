import type { ReactNode } from "react";

type FactRowProps = {
  label: string;
  value: ReactNode;
  /** Opens the detail view (layer 2) that explains this number; none = no link */
  onOpen?: () => void;
  linkText?: string;
};

/**
 * One fact in the school or suburb panel (layer 1): a label, a one-line value and a link
 * under it. The link opens the detail view with the method, source and charts,
 * so the panel itself stays short.
 */
export default function FactRow({
  label,
  value,
  onOpen,
  linkText = "How we got this",
}: FactRowProps) {
  return (
    <li className="fact-row">
      <span className="fact-row__label">{label}</span>
      <span className="fact-row__value">{value}</span>
      {onOpen && (
        <button type="button" className="fact-row__link" onClick={onOpen}>
          {linkText} ›
        </button>
      )}
    </li>
  );
}
