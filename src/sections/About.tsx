import { useScrollReveal } from '../hooks/useScrollReveal';
import { aboutCards } from '../data/resume';
import { Route, BarChart3, TrendingUp, Bot } from 'lucide-react';

const icons = [Route, BarChart3, TrendingUp, Bot];

export default function About() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();

  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div
          ref={titleRef}
          className={`mb-16 transition-all duration-500 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight max-w-4xl leading-tight">
            Продуктовый специалист, который умеет доводить идеи до работающего
            результата
          </h2>
        </div>

        {/* Description + Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — Description */}
          <div
            ref={textRef}
            className={`transition-all duration-500 delay-100 ${
              textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-6">
              Я работаю на стыке продукта, бизнес-анализа, SEO, UX и delivery.
              Умею быстро погружаться в сложные предметные области, находить
              реальные проблемы пользователей и бизнеса, структурировать
              требования, собирать понятный backlog и доводить функциональность
              до релиза.
            </p>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Мой сильный фокус: не просто описать задачу, а понять, зачем она
              нужна, как повлияет на продукт, какие метрики должна изменить и как
              команда поймет, что решение действительно сработало.
            </p>
          </div>

          {/* Right — Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutCards.map((card, i) => {
              const Icon = icons[i];
              const { ref, isVisible } = useScrollReveal();
              return (
                <div
                  key={card.title}
                  ref={ref}
                  className={`group bg-[#F8F9FB] rounded-3xl p-6 hover:bg-white hover:shadow-lg hover:shadow-[#6D5DF6]/5 border border-transparent hover:border-[#6D5DF6]/10 transition-all duration-300 hover:-translate-y-1 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-10 h-10 bg-[#6D5DF6]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#6D5DF6] transition-colors duration-300">
                    <Icon
                      size={20}
                      className="text-[#6D5DF6] group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] mb-2">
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
      </div>
    </section>
  );
}
