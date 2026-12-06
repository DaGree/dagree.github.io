import { Send, Mail, Github } from 'lucide-react';
import { contactInfo, localize, role } from '../data/locale';
import type { Locale } from '../data/locale';

export default function Footer({ locale }: { locale: Locale }) {
  const { text } = localize(locale);
  return (
    <footer className="footer-surface border-t border-white/10 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-semibold">{text.name.join(' ')}</p>
          <p className="contact-muted mt-1 text-xs">{role}</p>
        </div>
        <div className="flex items-center gap-1">
          <a href={contactInfo.telegramLink} aria-label="Telegram" className="footer-link"><Send size={18} aria-hidden="true" /></a>
          <a href={`mailto:${contactInfo.email}`} aria-label={text.email} className="footer-link"><Mail size={18} aria-hidden="true" /></a>
          <a href={contactInfo.github} aria-label="GitHub" className="footer-link"><Github size={18} aria-hidden="true" /></a>
        </div>
        <p className="contact-muted text-xs">2026</p>
      </div>
    </footer>
  );
}
