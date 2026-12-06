import { CheckCircle2, ArrowRight } from 'lucide-react';
import { localize } from '../data/locale';
import type { Locale } from '../data/locale';

export default function Cases({ locale }: { locale: Locale }) {
  const { data, text } = localize(locale);

  return (
    <section id="cases" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" tabIndex={-1}>{text.cases}</h2>
        <div className="space-y-5">
          {data.cases.map((item) => (
            <article id={item.id} key={item.id} aria-labelledby={`${item.id}-title`} className="rounded-2xl border bg-background p-5 sm:p-8 lg:p-9">
              <h3 id={`${item.id}-title`} tabIndex={-1} className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">{item.name}</h3>
              <p className="mb-3 mt-2 text-sm font-semibold text-primary">{item.role}</p>
              <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <span className={`size-2 shrink-0 rounded-full ${item.accent}`} aria-hidden="true" />
                {item.category}
              </p>
              <p className="mb-5 max-w-prose leading-relaxed text-muted-foreground">{item.description}</p>
              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-bold">
                    <ArrowRight size={16} className="text-primary" aria-hidden="true" />
                    {text.tasks}
                  </h4>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                    {item.tasks.map((task) => <li key={task}>{task}</li>)}
                  </ul>
                </div>
                {item.results.length > 0 && (
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-bold">
                      <CheckCircle2 size={16} className="text-secondary" aria-hidden="true" />
                      {text.outcomes}
                    </h4>
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-secondary">
                      {item.results.map((result) => <li key={result}>{result}</li>)}
                    </ul>
                  </div>
                )}
              </div>
              {item.projectLink && (
                <a href={item.projectLink.href} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-primary underline underline-offset-4">
                  {item.projectLink.label}
                  <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
