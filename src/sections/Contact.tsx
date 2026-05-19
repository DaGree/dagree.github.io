import { useScrollReveal } from '../hooks/useScrollReveal';
import { contactInfo } from '../data/resume';
import { Send, Mail, Github, Download, ExternalLink } from 'lucide-react';

export default function Contact() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal();

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div
          ref={titleRef}
          className={`mb-12 transition-all duration-500 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Готов обсудить продуктовую или аналитическую роль
          </h2>
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-3xl">
            Ищу роль, где важны продуктовая ответственность, сильная аналитика,
            работа с пользователями, SEO/growth-мышление и умение доводить
            решения до релиза.
          </p>
        </div>

        {/* Contact buttons */}
        <div
          ref={contentRef}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-all duration-500 delay-100 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {/* Telegram */}
          <a
            href={contactInfo.telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 bg-white/5 hover:bg-[#6D5DF6] rounded-2xl p-5 border border-white/10 hover:border-[#6D5DF6] transition-all duration-300"
          >
            <div className="w-11 h-11 bg-[#6D5DF6]/20 group-hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors">
              <Send size={20} className="text-[#6D5DF6] group-hover:text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 group-hover:text-white/70 transition-colors">Telegram</p>
              <p className="text-base font-semibold text-white">{contactInfo.telegram}</p>
            </div>
            <ExternalLink
              size={14}
              className="text-gray-500 group-hover:text-white/70 ml-auto transition-colors"
            />
          </a>

          {/* Email */}
          <a
            href={`mailto:${contactInfo.email}`}
            className="group flex items-center gap-4 bg-white/5 hover:bg-[#6D5DF6] rounded-2xl p-5 border border-white/10 hover:border-[#6D5DF6] transition-all duration-300"
          >
            <div className="w-11 h-11 bg-[#6D5DF6]/20 group-hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors">
              <Mail size={20} className="text-[#6D5DF6] group-hover:text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 group-hover:text-white/70 transition-colors">Email</p>
              <p className="text-base font-semibold text-white">{contactInfo.email}</p>
            </div>
            <ExternalLink
              size={14}
              className="text-gray-500 group-hover:text-white/70 ml-auto transition-colors"
            />
          </a>

          {/* GitHub */}
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 bg-white/5 hover:bg-[#6D5DF6] rounded-2xl p-5 border border-white/10 hover:border-[#6D5DF6] transition-all duration-300"
          >
            <div className="w-11 h-11 bg-[#6D5DF6]/20 group-hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors">
              <Github size={20} className="text-[#6D5DF6] group-hover:text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 group-hover:text-white/70 transition-colors">GitHub</p>
              <p className="text-base font-semibold text-white">DaGree</p>
            </div>
            <ExternalLink
              size={14}
              className="text-gray-500 group-hover:text-white/70 ml-auto transition-colors"
            />
          </a>

          {/* Resume PM */}
          <a
            href="./resume-product-manager.docx"
            download
            className="group flex items-center gap-4 bg-[#6D5DF6] hover:bg-[#5a4de0] rounded-2xl p-5 border border-[#6D5DF6] transition-all duration-300 sm:col-span-2 lg:col-span-1"
          >
            <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center">
              <Download size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm text-white/70">Скачать</p>
              <p className="text-base font-semibold text-white">Резюме PM</p>
            </div>
          </a>

          {/* Resume BA */}
          <a
            href="./resume-product-business-analyst.docx"
            download
            className="group flex items-center gap-4 bg-white/5 hover:bg-[#14B8A6] rounded-2xl p-5 border border-white/10 hover:border-[#14B8A6] transition-all duration-300 sm:col-span-2 lg:col-span-2"
          >
            <div className="w-11 h-11 bg-[#14B8A6]/20 group-hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors">
              <Download size={20} className="text-[#14B8A6] group-hover:text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-400 group-hover:text-white/70 transition-colors">Скачать</p>
              <p className="text-base font-semibold text-white">Резюме Product / Business Analyst</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
