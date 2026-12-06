import { localize } from '../data/locale';
import type { Locale } from '../data/locale';

export default function Experience({ locale }: { locale: Locale }) {
  const { data, text } = localize(locale);

  return (
    <section id="experience" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title" tabIndex={-1}>{text.experience}</h2>
        <div id="microservices" className="mb-6 rounded-2xl border bg-primary/10 p-5 sm:p-6">
          <h3 tabIndex={-1} className="text-balance text-lg font-bold text-primary sm:text-xl">
            {text.architectureAchievement}
          </h3>
          <p className="mt-2 max-w-prose leading-relaxed text-foreground">{text.architectureContribution}</p>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-1 w-px bg-border md:left-1/2" aria-hidden="true" />
          <ol className="space-y-6 md:space-y-8">
            {data.experienceTimeline.map((item, index) => (
              <li key={item.company} className="relative pl-7 md:pl-0">
                <span className="absolute left-1 top-6 size-3 -translate-x-1/2 rounded-full border-[3px] border-primary bg-background md:left-1/2" aria-hidden="true" />
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <div className="rounded-2xl bg-muted p-5 sm:p-6">
                    <p className="mb-2 inline-block rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">{item.period}</p>
                    <h3 className="text-lg font-bold">{item.company}</h3>
                    <p className="mb-2 mt-1 text-sm font-semibold text-primary">{item.role}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    {item.focus && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {item.focus.split(', ').map((tag) => (
                          <li key={tag} className="rounded-md border bg-background px-2 py-0.5 text-xs text-muted-foreground">{tag}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
