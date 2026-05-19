import { contactInfo } from '../data/resume';
import { Send, Mail, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 bg-[#0f111a] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Name */}
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">Даниил Иванов</p>
            <p className="text-xs text-gray-500">Product Manager / Product Owner</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a
              href={contactInfo.telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#6D5DF6] transition-colors"
              aria-label="Telegram"
            >
              <Send size={18} />
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-gray-400 hover:text-[#6D5DF6] transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#6D5DF6] transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>

          {/* Year */}
          <p className="text-xs text-gray-600">
            2026
          </p>
        </div>
      </div>
    </footer>
  );
}
