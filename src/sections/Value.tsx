import { Rocket, FolderKanban, Users, BarChart3, CheckCircle, TrendingUp } from 'lucide-react';
import { localize } from '../data/locale';
import type { Locale } from '../data/locale';

const icons = [Rocket, FolderKanban, Users, BarChart3, CheckCircle, TrendingUp];

export default function Value({ locale }: { locale: Locale }) {
  const { data, text } = localize(locale);

  return (
    <section id="value" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" tabIndex={-1}>{text.value}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.valueCards.map(({ title, description }, index) => {
            const Icon = icons[index];
            return (
              <div key={title} className="rounded-2xl border bg-background p-6">
                <h3 className="mb-2 flex items-center gap-3 text-lg font-semibold">
                  <Icon size={20} className="shrink-0 text-primary" aria-hidden="true" />
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
