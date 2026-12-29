import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "../icons/Icon";

type InfoTipProps = {
  info: string;
  /** What a screen reader says for the icon, e.g. "What is the Equity Index?" */
  label: string;
};

const GAP = 6; // between the icon and the tooltip
const MARGIN = 8; // keep the tooltip this far from the window edges

/**
 * An "i" icon that shows a short explanation on mouse hover or keyboard focus.
 *
 * The tooltip is drawn in document.body (a portal) with position: fixed. Inside
 * the school panel it would be cut off: the panel scrolls (overflow: auto), and
 * no z-index can draw a child outside a scrolling box.
 */
export default function InfoTip({ info, label }: InfoTipProps) {
  const tipId = useId();
  const iconRef = useRef<HTMLButtonElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<{ top: number; left: number } | null>(
    null,
  );

  // Place it after it renders (we need its size): above the icon, or below
  // when there isn't room above; right edge lined up with the icon.
  useLayoutEffect(() => {
    if (!open || !iconRef.current || !tipRef.current) return;
    const icon = iconRef.current.getBoundingClientRect();
    const tip = tipRef.current.getBoundingClientRect();
    const above = icon.top - GAP - tip.height;
    const top = above >= MARGIN ? above : icon.bottom + GAP;
    const left = Math.min(
      Math.max(MARGIN, icon.right - tip.width),
      window.innerWidth - tip.width - MARGIN,
    );
    setPlace({ top, left });
  }, [open]);

  // position: fixed doesn't follow the panel when it scrolls, so close instead
  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      setPlace(null);
    };
    window.addEventListener("scroll", close, true); // true: any scrolling box
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const show = () => setOpen(true);
  const hide = () => {
    setOpen(false);
    setPlace(null);
  };

  return (
    <span className="info-tip">
      <button
        ref={iconRef}
        type="button"
        className="info-tip__icon"
        aria-label={label}
        aria-describedby={open ? tipId : undefined}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        onKeyDown={(e) => e.key === "Escape" && hide()}
      >
        <Icon name="info" size={18} />
      </button>
      {open &&
        createPortal(
          <span
            ref={tipRef}
            role="tooltip"
            id={tipId}
            className="info-tip__text"
            // hidden until placed, so it never flashes in the wrong spot
            style={
              place
                ? { top: place.top, left: place.left }
                : { top: 0, left: 0, visibility: "hidden" }
            }
          >
            {info}
          </span>,
          document.body,
        )}
    </span>
  );
}
