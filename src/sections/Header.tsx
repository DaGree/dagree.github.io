import { useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { contactInfo, localize } from '../data/locale';
import type { Locale } from '../data/locale';
import { useActiveSection } from '../hooks/useActiveSection';

const navParents: Record<string, string> = { about: 'profile', education: 'skills' };

export default function Header({ locale }: { locale: Locale }) {
  const { data, text, languagePath, otherLocale, resumePM } = localize(locale);
  const details = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>();
  const activeSection = useActiveSection();
  const activeNav = navParents[activeSection] ?? activeSection;

  const closeMenu = () => {
    if (details.current?.open) details.current.open = false;
  };

  const links = data.navItems.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={activeNav === id ? 'location' : undefined}
      onClick={closeMenu}
      className="resume-nav-link"
    >
      {label}
    </a>
  ));

  const languageHref = activeSection === 'profile'
    ? languagePath
    : `${languagePath}#${activeSection}`;

  return (
    <header className="resume-header fixed inset-x-0 top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-[var(--header-height)] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#profile"
          onClick={closeMenu}
          className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold tracking-tight hover:text-primary"
        >
          {text.name.join(' ')}
        </a>
        <nav aria-label={text.navigation} className="hidden items-center xl:flex">
          {links}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-3 xl:flex">
            <a href={contactInfo.telegramLink} className="inline-flex min-h-11 items-center text-sm font-medium hover:text-primary">
              Telegram
            </a>
            <a href={resumePM} download className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-foreground px-3 text-sm font-medium text-background hover:bg-primary">
              <Download size={15} aria-hidden="true" />
              {text.resumePM}
            </a>
          </div>
          <div role="group" aria-label={text.languageGroup} className="flex items-center gap-1 whitespace-nowrap rounded-lg border px-1 text-xs font-semibold">
            <span lang={locale} aria-current="true" aria-label={text.currentLanguage} className="px-1 text-muted-foreground">
              {locale.toUpperCase()}
            </span>
            <a href={languageHref} hrefLang={otherLocale} aria-label={`${text.languageCode} — ${text.languageLabel}`} title={text.otherLanguage} className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-primary underline-offset-4 hover:underline">
              {text.languageCode}
            </a>
          </div>

          <details
            ref={details}
            className="resume-menu xl:hidden"
            onToggle={(event) => setMenuOpen(event.currentTarget.open)}
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.preventDefault();
                closeMenu();
                toggle.current?.focus();
              }
            }}
          >
            <summary ref={toggle} aria-label={text.menu} aria-controls="mobile-menu" aria-expanded={menuOpen} className="resume-menu-toggle flex size-11 cursor-pointer items-center justify-center rounded-lg hover:bg-muted">
              <Menu className="menu-open-icon" size={23} aria-hidden="true" />
              <X className="menu-close-icon" size={23} aria-hidden="true" />
            </summary>
            <nav id="mobile-menu" aria-label={text.navigation} className="resume-menu-panel absolute inset-x-0 top-full overflow-y-auto overscroll-contain border-y bg-background px-4 py-3 shadow-sm sm:px-6">
              {links}
              <div className="mt-2 border-t pt-2">
                <a href={contactInfo.telegramLink} className="resume-nav-link">Telegram</a>
                <a href={resumePM} download className="resume-nav-link">
                  {text.resumePM} ({text.resumeFormat})
                </a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
