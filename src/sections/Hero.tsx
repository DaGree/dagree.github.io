import { ArrowRight, Download, Send } from 'lucide-react';
import { contactInfo, heroTags, localize, role } from '../data/locale';
import type { Locale } from '../data/locale';

export default function Hero({ locale }: { locale: Locale }) {
  const { data, text, resumePM, resumeBA } = localize(locale);

  return (
    <section id="profile" className="hero-dots flex min-h-screen items-center bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <div className="grid items-start gap-9 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="space-y-5">
              <h1 className="text-[clamp(2.6rem,10vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.035em]" tabIndex={-1}>
                {text.name[0]} <br className="hidden sm:block" />{text.name[1]}
              </h1>
              <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                {text.availability}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl lg:text-3xl">{role}</p>
              <p className="max-w-xl leading-relaxed text-muted-foreground sm:text-lg">
                <strong className="font-semibold text-foreground lg:hidden">{data.heroMetrics[0].value} {data.heroMetrics[0].label}. </strong>
                {text.intro}
              </p>
            </div>

            <a href="#case-health-online" className="inline-flex max-w-xl items-baseline gap-2 rounded-md text-sm font-medium leading-relaxed text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary sm:text-base">
              <span><strong>+35%</strong> {text.proof}</span>
              <ArrowRight size={15} className="shrink-0 self-center" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap gap-2.5">
              <a href={resumePM} download className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-foreground px-3 py-2 text-sm font-medium text-background hover:bg-primary sm:px-4">
                <Download size={16} aria-hidden="true" />
                <span>{text.resumePM} <span className="ml-1 text-xs text-white/90">{text.resumeFormat}</span></span>
              </a>
              <a href={resumeBA} download className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-background px-3 py-2 text-sm font-medium hover:border-primary hover:text-primary sm:px-4">
                <Download size={16} aria-hidden="true" />
                <span>{text.resumeBA} <span className="ml-1 text-xs text-muted-foreground">{text.resumeFormat}</span></span>
              </a>
              <a href={contactInfo.telegramLink} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 py-2 text-sm font-medium text-primary hover:bg-primary/10 sm:px-3">
                <Send size={16} aria-hidden="true" /> Telegram
              </a>
            </div>

            <div className="flex flex-wrap gap-2">
              {heroTags.map((tag) => (
                <span key={tag} className="rounded-lg border bg-muted px-2.5 py-1 text-sm text-muted-foreground">{tag}</span>
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5 lg:space-y-6">
            <div className="rounded-2xl bg-muted p-5 sm:p-6">
              <p className="mb-4 text-sm font-semibold text-muted-foreground">{text.cycle}</p>
              <ol className="flex flex-wrap items-center gap-2">
                {text.steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
                      index === 0 ? 'border-primary bg-primary text-primary-foreground'
                        : index === text.steps.length - 1 ? 'border-secondary bg-secondary text-secondary-foreground'
                          : 'bg-background'
                    }`}>{step}</span>
                    {index < text.steps.length - 1 && <ArrowRight size={14} className="text-muted-foreground" aria-hidden="true" />}
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {data.heroMetrics.map((metric) => (
                <div key={metric.label} className="min-w-0 rounded-2xl border bg-background p-3 sm:p-5">
                  <p className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
