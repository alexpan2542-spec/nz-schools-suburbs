import Icon from "../icons/Icon";
import type { IconName } from "../icons/iconShapes";
import type { Project } from "../types/projects";

type ProjectPreviewProps = { project: Project };

/**
 * The picture on the left of a project card: its screenshot, or (until there
 * is one) a small drawn map in the style of the app's markers.
 */
export default function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.image) {
    return <img src={project.image} alt="" loading="lazy" />;
  }

  return (
    <svg
      viewBox="0 0 320 200"
      role="presentation"
      className="project-preview__map"
    >
      <rect width="320" height="200" fill="#eef3ea" />
      {/* A river */}
      <path
        d="M-10 150 C 70 120, 120 190, 200 150 S 300 90, 330 110"
        stroke="#aecbfa"
        strokeWidth="14"
        fill="none"
      />
      {/* Suburb outlines (grey dashed) and a school zone (green dashed) */}
      <path
        d="M30 30 L140 20 L160 95 L60 110 Z"
        fill="none"
        stroke="#5f6368"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <path
        d="M160 95 L260 40 L300 120 L190 140 Z"
        fill="none"
        stroke="#5f6368"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <path
        d="M110 50 L230 45 L245 125 L120 130 Z"
        fill="none"
        stroke="#188038"
        strokeWidth="4"
        strokeDasharray="10 8"
      />
      <Marker
        x={175}
        y={85}
        colour="#188038"
        icon="school"
        label="Y1–8"
      />
      <Marker
        x={80}
        y={70}
        colour="#1a73e8"
        icon="rent"
        label="$620"
      />
      <Marker
        x={250}
        y={100}
        colour="#1a73e8"
        icon="rent"
        label="$590"
      />
    </svg>
  );
}

type MarkerProps = {
  x: number;
  y: number;
  colour: string;
  icon: IconName;
  label: string;
};

/** Same look as the map markers: white circle, coloured icon, label pill below */
function Marker({ x, y, colour, icon, label }: MarkerProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="14" fill="#fff" stroke={colour} strokeWidth="2" />
      {/* The app's line icon, 18 px, centred in the circle */}
      <g transform="translate(-9 -9)" color={colour}>
        <Icon name={icon} size={18} strokeWidth={2.1} />
      </g>
      <rect
        x="-21"
        y="18"
        width="42"
        height="16"
        rx="8"
        fill="#fff"
        stroke="#dadce0"
      />
      <text
        y="30"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="#3c4043"
      >
        {label}
      </text>
    </g>
  );
}
