import { useEffect, useRef } from 'react';
import { Plus, Trophy, Building2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Plus,
    title: 'Добавь или оцени',
    description:
      'Нашли аптеку, кафе или подъезд? Отметьте на карте и оцените доступность по 15+ параметрам.',
    color: 'bg-blago-primary',
    lightColor: 'bg-blago-primary/10',
  },
  {
    number: '02',
    icon: Trophy,
    title: 'Получи баллы и помощь',
    description:
      'Геймификация за активность. Возможность вызвать помощника в 1 клик (Premium).',
    color: 'bg-blago-secondary',
    lightColor: 'bg-blago-secondary/10',
  },
  {
    number: '03',
    icon: Building2,
    title: 'Город становится доступнее',
    description:
      'Бизнес видит ваши отзывы в аналитике и устраняет барьеры. Вместе делаем город лучше!',
    color: 'bg-blago-warm',
    lightColor: 'bg-blago-warm/20',
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.classList.remove('opacity-0');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-28 bg-white"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 bg-blago-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-blago-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="animate-on-scroll opacity-0 text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blago-dark mb-4">
              Начните менять город за{' '}
              <span className="text-blago-primary">3 шага</span>
            </h2>
            <p className="text-lg text-blago-gray max-w-2xl mx-auto">
              Простой процесс, который делает город доступнее для всех
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`animate-on-scroll opacity-0 stagger-${index + 1} relative`}
              >
                {/* Step Card */}
                <div className="bg-blago-light-gray rounded-3xl p-8 h-full card-hover">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-2 text-7xl font-extrabold text-gray-200/50 select-none">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div
                    className={`relative z-10 w-16 h-16 ${step.lightColor} rounded-2xl flex items-center justify-center mb-6`}
                  >
                    <step.icon className={`w-8 h-8 ${step.color.replace('bg-', 'text-')}`} />
                  </div>

                  {/* Content */}
                  <h3 className="relative z-10 text-xl font-bold text-blago-dark mb-3">
                    {step.title}
                  </h3>
                  <p className="relative z-10 text-blago-gray leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector arrow (desktop only) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-5 transform -translate-y-1/2 z-20">
                    <div className="w-10 h-10 bg-white rounded-full shadow-soft flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-blago-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
