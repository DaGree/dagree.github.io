import { useScrollReveal } from '../hooks/useScrollReveal';
import { cases } from '../data/resume';
import { CheckCircle2, ArrowRight, Building2 } from 'lucide-react';

export default function Cases() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section id="cases" className="py-20 md:py-32 bg-[#F8F9FB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div
          ref={titleRef}
          className={`mb-14 transition-all duration-500 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
            Кейсы и проекты
          </h2>
        </div>

        {/* Cases list */}
        <div className="space-y-6">
          {cases.map((caseItem, i) => {
            const { ref, isVisible } = useScrollReveal();
            return (
              <div
                key={caseItem.name}
                ref={ref}
                className={`group bg-white rounded-3xl border border-gray-100 hover:border-[#6D5DF6]/20 hover:shadow-lg hover:shadow-[#6D5DF6]/5 transition-all duration-300 overflow-hidden ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="p-6 sm:p-8 lg:p-10">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-3 h-3 rounded-full ${caseItem.accent}`}
                        />
                        <span className="text-xs font-semibold text-[#4B5563] uppercase tracking-wider">
                          {caseItem.category}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight mb-1">
                        {caseItem.name}
                      </h3>
                      <p className="text-sm font-medium text-[#6D5DF6]">
                        {caseItem.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-[#4B5563]">
                      <Building2 size={16} />
                      <span className="text-sm">{caseItem.category}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-base text-[#4B5563] leading-relaxed mb-6 max-w-3xl">
                    {caseItem.description}
                  </p>

                  {/* Two columns: Tasks & Results */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Tasks */}
                    <div>
                      <h4 className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4 flex items-center gap-2">
                        <ArrowRight size={14} className="text-[#6D5DF6]" />
                        Что делал
                      </h4>
                      <ul className="space-y-3">
                        {caseItem.tasks.map((task, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-3 text-sm text-[#4B5563] leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 bg-[#6D5DF6] rounded-full mt-2 flex-shrink-0" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Results */}
                    {caseItem.results.length > 0 && (
                      <div>
                        <h4 className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4 flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-[#14B8A6]" />
                          Результаты
                        </h4>
                        <ul className="space-y-3">
                          {caseItem.results.map((result, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-3 text-sm text-[#4B5563] leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-2 flex-shrink-0" />
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
