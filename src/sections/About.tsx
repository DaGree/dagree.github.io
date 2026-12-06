import { Route, ChartNoAxesCombined, TrendingUp, Bot } from 'lucide-react';
import { localize } from '../data/locale';
import type { Locale } from '../data/locale';

const icons = [Route, ChartNoAxesCombined, TrendingUp, Bot];

export default function About({ locale }: { locale: Locale }) {
  const { data, text } = localize(locale);

  return (
    <section id="about" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" tabIndex={-1}>{text.about}</h2>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">{text.biography}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.aboutCards.map(({ title, description }, index) => {
              const Icon = icons[index];
              return (
                <div key={title} className="rounded-2xl bg-muted p-5">
                  <h3 className="mb-2 flex items-center gap-2 font-semibold">
                    <Icon size={18} className="shrink-0 text-primary" aria-hidden="true" />
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
