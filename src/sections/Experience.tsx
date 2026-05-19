import { useScrollReveal } from '../hooks/useScrollReveal';
import { experienceTimeline } from '../data/resume';

export default function Experience() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section id="experience" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div
          ref={titleRef}
          className={`mb-14 transition-all duration-500 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight leading-tight">
            Опыт в продуктах, аналитике и цифровых сервисах
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 transform md:-translate-x-px" />

          <div className="space-y-12">
            {experienceTimeline.map((item, i) => {
              const { ref, isVisible } = useScrollReveal();
              const isEven = i % 2 === 0;

              return (
                <div
                  key={`${item.company}-${item.period}`}
                  ref={ref}
                  className={`relative transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  {/* Dot on timeline */}
                  <div
                    className={`absolute left-0 md:left-1/2 w-4 h-4 bg-white border-4 border-[#6D5DF6] rounded-full transform -translate-x-1.5 mt-1.5 z-10 ${
                      i === 0 ? 'animate-pulse' : ''
                    }`}
                  />

                  {/* Content */}
                  <div
                    className={`pl-10 md:pl-0 ${
                      isEven ? 'md:pr-12 md:text-right md:mr-auto md:ml-0 md:w-1/2' : 'md:pl-12 md:ml-auto md:mr-0 md:w-1/2'
                    }`}
                  >
                    <div className="bg-[#F8F9FB] rounded-2xl p-6 hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-gray-100">
                      <span className="inline-block px-3 py-1 bg-[#6D5DF6]/10 text-[#6D5DF6] text-xs font-bold rounded-lg mb-3">
                        {item.period}
                      </span>
                      <h3 className="text-lg font-bold text-[#111827] mb-1">
                        {item.company}
                      </h3>
                      <p className="text-sm font-semibold text-[#6D5DF6] mb-3">
                        {item.role}
                      </p>
                      <p className="text-sm text-[#4B5563] leading-relaxed mb-2">
                        {item.description}
                      </p>
                      {item.focus && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {item.focus.split(', ').map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 bg-gray-100 text-[#4B5563] text-xs rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
