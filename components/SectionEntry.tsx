import type { ReactNode } from "react";

export default function SectionEntry({
  id, title, dates, children,
}: {
  id: string;
  title: ReactNode;
  dates?: string;
  children: ReactNode;
}) {
  return (
    <section className="section-entry" id={id} aria-labelledby={`${id}-title`}>
      <header>
        <h3 id={`${id}-title`}>{title}</h3>
        {dates && <span>{dates}</span>}
      </header>
      {children}
    </section>
  );
}
