import type { ReactNode } from "react";
import Icon from "../icons/Icon";
import "./DetailPanel.css";

type DetailPanelProps = {
  /** For screen readers: what the panel is about ("School details") */
  label: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * The result panel under the search card (a sheet at the bottom on phones)
 * with the details of what was picked: a school or a suburb.
 * It is only the frame: title, close button and a scroll area.
 */
export default function DetailPanel({
  label,
  onClose,
  children,
}: DetailPanelProps) {
  return (
    <aside className="detail-panel" aria-label={label}>
      <button
        type="button"
        className="detail-panel__close"
        onClick={onClose}
        aria-label="Close"
      >
        <Icon name="close" size={20} />
      </button>
      <div className="detail-panel__body">{children}</div>
    </aside>
  );
}
