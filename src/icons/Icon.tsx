import { ICON_SHAPES, type IconName } from "./iconShapes";

type IconProps = {
  name: IconName;
  size?: number; // in px; the drawing is on a 24 × 24 grid
  // Read out by screen readers. Leave it out when text next to the icon
  // already says the same (then the icon is hidden from them).
  title?: string;
  className?: string;
  strokeWidth?: number; // line width on the 24 grid
};

// One icon of the set, as a line drawing in the current text colour:
//   <Icon name="school" />                 next to the word "School": decorative
//   <Icon name="phone" title="Phone" />    alone: screen readers say "Phone"
export default function Icon({ name, size = 24, title, className, strokeWidth = 1.75 }: IconProps) {
  const shape = ICON_SHAPES[name];
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {shape.paths.map((d) => (
        <path key={d} d={d} />
      ))}
      {shape.dashedPaths?.map((d) => (
        <path key={d} d={d} strokeDasharray="2.5 2.5" />
      ))}
      {shape.circles?.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}-${r}`} cx={cx} cy={cy} r={r} />
      ))}
      {shape.dots?.map(([cx, cy, r]) => (
        <circle key={`dot-${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
