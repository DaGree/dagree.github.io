import { localize } from '../data/locale';
import type { Locale } from '../data/locale';

export default function Skills({ locale }: { locale: Locale }) {
  const { data, text } = localize(locale);
  return (
    <section id="skills" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" tabIndex={-1}>{text.skills}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.skillGroups.map((group) => (
            <div key={group.title} className="min-w-0 rounded-2xl border bg-background p-5">
              <h3 className="mb-3 flex items-center gap-2 font-bold">
                <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="min-w-0 max-w-full rounded-lg bg-muted px-2.5 py-1 text-sm leading-snug text-muted-foreground [overflow-wrap:anywhere]">{skill}</li>
                ))}
              </ul>
              {group.example && (
                <a href={`#${group.example.id}`} className="mt-2 inline-flex min-h-11 items-center rounded-md text-sm font-medium text-primary underline underline-offset-4">
                  {group.example.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
