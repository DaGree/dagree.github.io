import { Send, Mail, Github, Download } from 'lucide-react';
import { contactInfo, localize, role } from '../data/locale';
import type { Locale } from '../data/locale';

export default function Contact({ locale }: { locale: Locale }) {
  const { text, resumePM, resumeBA } = localize(locale);
  const links = [
    { href: contactInfo.telegramLink, label: 'Telegram', value: contactInfo.telegram, Icon: Send },
    { href: `mailto:${contactInfo.email}`, label: text.email, value: contactInfo.email, Icon: Mail },
    { href: contactInfo.github, label: 'GitHub', value: 'DaGree', Icon: Github },
  ];

  return (
    <section id="contact" className="contact-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title !mb-3" tabIndex={-1}>{text.contact}</h2>
        <p className="contact-muted mb-8 max-w-prose leading-relaxed">{text.contactIntro}</p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map(({ href, label, value, Icon }) => (
            <a key={href} href={href} className="contact-action">
              <Icon size={20} className="contact-muted shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="contact-muted block text-sm">{label}</span>
                <span className="block break-words font-semibold">{value}</span>
              </span>
            </a>
          ))}

          <a href={resumePM} download aria-label={`${text.resumeFormat} ${role} — ${text.downloadResume}`} className="contact-action contact-primary">
            <Download size={20} className="shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-sm text-white/90">{text.resumeFormat}</span>
              <span className="block font-semibold">{role}</span>
            </span>
          </a>
          <a href={resumeBA} download aria-label={`${text.resumeFormat} Business Analyst — ${text.downloadResume}`} className="contact-action lg:col-span-2">
            <Download size={20} className="contact-muted shrink-0" aria-hidden="true" />
            <span>
              <span className="contact-muted block text-sm">{text.resumeFormat}</span>
              <span className="block font-semibold">Business Analyst</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
