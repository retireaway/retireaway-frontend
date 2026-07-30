import * as React from "react";
import type { SpecialistT } from "#/types/specialist";

export function About({ specialist }: { specialist: SpecialistT }) {
  return (
    <>
      {specialist.overview.contents.map((section) => (
        <React.Fragment key={section.title}>
          <Paragraph title={section.title} body={section.body} />
          <div className="h-8" />
        </React.Fragment>
      ))}
    </>
  );
}

function Paragraph({ title, body }: { title: string; body: string }) {
  return (
    <section className="px-6 lg:p-0">
      <h3 className="w-min text-lg leading-tight font-semibold tracking-tight whitespace-nowrap text-neutral-800 lg:text-xl">
        {title}
      </h3>

      <div className="h-4" />

      <p className="text-sm leading-relaxed text-neutral-700">{body}</p>
    </section>
  );
}
