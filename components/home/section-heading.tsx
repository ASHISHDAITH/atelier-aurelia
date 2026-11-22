import type { ReactNode } from "react";

type SectionHeadingProps = { eyebrow: string; title: ReactNode; titleId?: string };

export function SectionHeading({ eyebrow, title, titleId }: SectionHeadingProps) {
  return <><p className="eyebrow">{eyebrow}</p><h2 className="section-title" id={titleId}>{title}</h2></>;
}
