import { useScrollReveal } from '../hooks/useScrollReveal';
import { results } from '../data/resume';
import { Users, TrendingUp, Clock, ThumbsDown, MousePointerClick, Timer } from 'lucide-react';

const icons = [Users, TrendingUp, Clock, ThumbsDown, MousePointerClick, Timer];
const accentColors = [
  'bg-[#6D5DF6]',
  'bg-[#14B8A6]',
  'bg-[#6D5DF6]',
  'bg-[#EF4444]',
  'bg-[#14B8A6]',
  'bg-[#6D5DF6]',
];

export default function Results() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section id="results" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div
          ref={titleRef}
          className={`mb-14 transition-all duration-500 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
            Результаты, которые можно измерить
          </h2>
        </div>

        {/* Results grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((result, i) => {
            const Icon = icons[i];
            const { ref, isVisible } = useScrollReveal();
            return (
              <div
                key={result.label}
                ref={ref}
                className={`group bg-[#F8F9FB] rounded-3xl p-7 hover:bg-white hover:shadow-lg hover:shadow-[#6D5DF6]/5 border border-transparent hover:border-gray-100 transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-11 h-11 ${accentColors[i]}/10 rounded-2xl flex items-center justify-center`}
                  >
                    <Icon
                      size={22}
                      className={`${accentColors[i].replace('bg-', 'text-')}`}
                    />
                  </div>
                  <span
                    className={`text-xs font-bold text-white px-2.5 py-1 rounded-lg ${accentColors[i]}`}
                  >
                    {result.value}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#111827] mb-2">
                  {result.label}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {result.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
