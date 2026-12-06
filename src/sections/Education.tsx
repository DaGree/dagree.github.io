import { GraduationCap } from 'lucide-react';
import { localize } from '../data/locale';
import type { Locale } from '../data/locale';

export default function Education({ locale }: { locale: Locale }) {
  const { data, text } = localize(locale);

  return (
    <section id="education" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" tabIndex={-1}>{text.education}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {data.education.map((item) => (
            <div key={item.degree} className="flex items-start gap-3 rounded-2xl bg-muted p-5">
              <GraduationCap size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.degree}</p>
                {item.period && <p className="mt-2 text-xs font-semibold text-primary">{item.period}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
