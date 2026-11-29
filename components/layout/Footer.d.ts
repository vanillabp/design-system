import * as React from "react";

export interface FooterLink {
  label: string;
  href: string;
  /** Mark shown right of the label, e.g. a brand icon which makes the link stand out. */
  icon?: React.ReactNode;
}

export interface FooterColumn { title: string; links: FooterLink[] }

/** The site footer on `--bg-subtle`: compact lockup and strapline left, link columns right. */
export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  columns?: FooterColumn[];
  /** Colophon line under the hairline — licence, copyright, credits. */
  note?: React.ReactNode;
  logoBase?: string;
}
export declare function Footer(props: FooterProps): JSX.Element;
