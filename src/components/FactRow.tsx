import type { ReactNode } from "react";
import Icon from "../icons/Icon";
import type { IconName } from "../icons/iconShapes";

type FactRowProps = {
  label: string;
  /** The app's icon for this fact (icons/iconShapes.ts), in front of the label */
  icon?: IconName;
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
  icon,
  value,
  onOpen,
  linkText = "How we got this",
}: FactRowProps) {
  return (
    <li className="fact-row">
      <span className="fact-row__label">
        {icon && <Icon name={icon} size={18} className="fact-row__icon" />}
        <span>{label}</span>
      </span>
      <span className="fact-row__value">{value}</span>
      {onOpen && (
        <button type="button" className="fact-row__link" onClick={onOpen}>
          {linkText} ›
        </button>
      )}
    </li>
  );
}
