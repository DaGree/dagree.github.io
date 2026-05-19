import { useEffect, useRef } from 'react';
import { BarChart3, MessageSquare, PiggyBank, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const businessFeatures = [
  {
    icon: BarChart3,
    title: 'Платная аналитика',
    description:
      'Понимание реальных потребностей клиентов с ОВЗ. Детальные отчёты и дашборды.',
  },
  {
    icon: MessageSquare,
    title: 'Управление репутацией',
    description:
      'Прямой диалог с лояльной аудиторией. Получайте обратную связь и улучшайте сервис.',
  },
  {
    icon: PiggyBank,
    title: 'Снижение затрат',
    description:
      'Тратьте бюджет только на то, что действительно нужно посетителям. Data-driven решения.',
  },
];

export function ForBusiness() {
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
      className="relative w-full py-20 lg:py-28 bg-blago-dark overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blago-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blago-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="animate-on-scroll opacity-0 text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Благосити для бизнеса:{' '}
              <span className="text-blago-primary-light">Data-driven доступность</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Подключайтесь к платформе и получайте ценные инсайты от реальных
              пользователей
            </p>
          </div>

          {/* Business Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {businessFeatures.map((feature, index) => (
              <div
                key={index}
                className={`animate-on-scroll opacity-0 stagger-${index + 1} group`}
              >
                <div className="h-full bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-blago-primary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blago-primary/30 transition-colors">
                    <feature.icon className="w-7 h-7 text-blago-primary-light" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="animate-on-scroll opacity-0 stagger-4 text-center">
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 rounded-2xl px-8 py-6 h-auto text-base font-semibold btn-hover"
            >
              Подключить бизнес-аккаунт
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 lg:gap-16">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blago-primary-light">
                  50-200 тыс ₽
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  средний чек в год
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blago-primary-light">
                  500 тыс - 5 млн ₽
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  контракты B2G
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blago-primary-light">
                  ~70 млн ₽
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  потенциал к году 3
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
