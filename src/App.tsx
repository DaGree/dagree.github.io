import type { MouseEvent } from 'react';
import { localize } from './data/locale';
import type { Locale } from './data/locale';
import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Value from './sections/Value';
import Results from './sections/Results';
import Cases from './sections/Cases';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function followAnchor(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link || link.hash.length < 2) return;

  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
  target.scrollIntoView();
  const focusTarget = target.querySelector<HTMLElement>('h1, h2, h3') ?? target;
  focusTarget.focus({ preventScroll: true });
}

export default function App({ locale }: { locale: Locale }) {
  const { text } = localize(locale);
  return (
    <div className="resume-page min-h-screen bg-background" onClick={followAnchor}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-background focus:p-3">
        {text.skip}
      </a>
      <Header locale={locale} />
      <main id="main" tabIndex={-1} className="resume-sections">
        <Hero locale={locale} />
        <About locale={locale} />
        <Value locale={locale} />
        <Results locale={locale} />
        <Cases locale={locale} />
        <Experience locale={locale} />
        <Skills locale={locale} />
        <Education locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
