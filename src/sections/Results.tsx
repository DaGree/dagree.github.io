import { ArrowRight, Users, TrendingUp, Clock, ThumbsDown, MousePointerClick, Timer } from 'lucide-react';
import { localize } from '../data/locale';
import type { Locale } from '../data/locale';

const icons = [Users, TrendingUp, Clock, ThumbsDown, MousePointerClick, Timer];
const accents = [
  'bg-primary text-primary-foreground',
  'bg-secondary text-secondary-foreground',
  'bg-primary text-primary-foreground',
  'bg-destructive text-destructive-foreground',
  'bg-secondary text-secondary-foreground',
  'bg-primary text-primary-foreground',
];

export default function Results({ locale }: { locale: Locale }) {
  const { data, text } = localize(locale);

  return (
    <section id="results" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" tabIndex={-1}>{text.results}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.results.map(({ value, label, description, caseId }, index) => {
            const Icon = icons[index];
            return (
              <div key={label} className="rounded-2xl bg-muted p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <Icon size={22} className="text-primary" aria-hidden="true" />
                  <span className={`rounded-lg px-2.5 py-1 text-sm font-bold tabular-nums ${accents[index]}`}>{value}</span>
                </div>
                <h3 className="mb-2 text-base font-bold">{label}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                {caseId && (
                  <a
                    href={`#${caseId}`}
                    aria-label={`${text.caseLink} — ${data.cases.find(({ id }) => id === caseId)?.name}, ${value} ${label}`}
                    className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
                  >
                    {text.caseLink} <ArrowRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
