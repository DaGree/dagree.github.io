import { useEffect, useState } from 'react';
import { ArrowRight, Download, Send } from 'lucide-react';
import { heroMetrics, heroTags } from '../data/resume';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      id="profile"
      className="relative min-h-screen flex items-center bg-white overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle, #6D5DF6 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Name */}
            <div
              className={`transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#6D5DF6]/5 text-[#6D5DF6] text-sm font-medium rounded-full mb-6">
                <span className="w-1.5 h-1.5 bg-[#6D5DF6] rounded-full animate-pulse" />
                Open to work
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#111827] tracking-tight leading-[0.95]">
                Даниил
                <br />
                Иванов
              </h1>
            </div>

            {/* Role */}
            <div
              className={`transition-all duration-700 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#111827] tracking-tight">
                Product Manager / Product Owner
              </p>
              <p className="text-lg text-[#4B5563] mt-2">
                с сильной аналитикой, SEO и delivery-бэкграундом
              </p>
            </div>

            {/* Description */}
            <div
              className={`transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl">
                Запускаю и развиваю цифровые продукты на стыке fintech, healthtech,
                B2G и SEO. Помогаю командам превращать бизнес-задачи и
                пользовательские боли в понятный roadmap, backlog, релизы и
                измеримые результаты.
              </p>
            </div>

            {/* CTAs */}
            <div
              className={`flex flex-wrap gap-3 transition-all duration-700 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a
                href="./resume-product-manager.docx"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#111827] text-white font-medium rounded-2xl hover:bg-[#2d2f36] transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                <Download size={18} />
                Резюме PM
              </a>
              <a
                href="./resume-product-business-analyst.docx"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#111827] font-medium rounded-2xl border border-gray-200 hover:border-[#6D5DF6]/30 hover:bg-[#6D5DF6]/5 transition-all duration-200"
              >
                <Download size={18} />
                Резюме BA
              </a>
              <a
                href="https://t.me/DaGree"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-[#6D5DF6] font-medium rounded-2xl hover:bg-[#6D5DF6]/5 transition-all duration-200"
              >
                <Send size={18} />
                Telegram
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Tags */}
            <div
              className={`flex flex-wrap gap-2 transition-all duration-700 delay-400 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {heroTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-gray-50 text-[#4B5563] text-sm font-medium rounded-lg border border-gray-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right content — Process flow + Metrics */}
          <div className="lg:col-span-5 space-y-8">
            {/* Process flow card */}
            <div
              className={`bg-[#F8F9FB] rounded-3xl p-6 sm:p-8 transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="text-xs font-semibold text-[#4B5563] uppercase tracking-wider mb-5">
                Продуктовый цикл
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {['Discovery', 'Backlog', 'Release', 'Metrics', 'Growth'].map(
                  (step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold ${
                          i === 0
                            ? 'bg-[#6D5DF6] text-white'
                            : i === 4
                            ? 'bg-[#14B8A6] text-white'
                            : 'bg-white text-[#111827] border border-gray-200'
                        }`}
                      >
                        {step}
                      </span>
                      {i < 4 && (
                        <ArrowRight
                          size={14}
                          className="text-[#4B5563] flex-shrink-0"
                        />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Metrics grid */}
            <div
              className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-400 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#6D5DF6]/20 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
                    {metric.value}
                  </p>
                  <p className="text-sm text-[#4B5563] mt-1 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
