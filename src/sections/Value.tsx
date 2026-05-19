import { useScrollReveal } from '../hooks/useScrollReveal';
import { valueCards } from '../data/resume';
import { Rocket, FolderKanban, Users, BarChart3, CheckCircle, TrendingUp } from 'lucide-react';

const icons = [Rocket, FolderKanban, Users, BarChart3, CheckCircle, TrendingUp];

export default function Value() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section id="value" className="py-20 md:py-32 bg-[#F8F9FB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div
          ref={titleRef}
          className={`mb-14 transition-all duration-500 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight leading-tight">
            Помогаю командам двигаться от неопределенности к понятному продукту
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {valueCards.map((card, i) => {
            const Icon = icons[i];
            const { ref, isVisible } = useScrollReveal();
            return (
              <div
                key={card.title}
                ref={ref}
                className={`group bg-white rounded-3xl p-7 shadow-sm hover:shadow-lg hover:shadow-[#6D5DF6]/5 border border-gray-50 hover:border-[#6D5DF6]/10 transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-11 h-11 bg-[#6D5DF6]/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#6D5DF6] transition-colors duration-300">
                  <Icon
                    size={22}
                    className="text-[#6D5DF6] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#111827] mb-3 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
