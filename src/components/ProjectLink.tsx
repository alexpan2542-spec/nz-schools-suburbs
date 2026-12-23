import type { ReactNode } from "react";
import { Link } from "react-router";

type ProjectLinkProps = {
  /** "/..." = a page in this app; anything else = another site */
  href: string;
  className?: string;
  /** A second link to the same place (e.g. the preview picture): hidden from
   *  screen readers and skipped by the Tab key */
  decorative?: boolean;
  children: ReactNode;
};

/**
 * A page in this app: <Link> (the router changes the page, no reload).
 * Another site: a normal <a> that opens in a new tab.
 */
export default function ProjectLink({
  href,
  className,
  decorative,
  children,
}: ProjectLinkProps) {
  const hidden = decorative ? { "aria-hidden": true, tabIndex: -1 } : {};
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className} {...hidden}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noreferrer"
      {...hidden}
    >
      {children}
    </a>
  );
}
