import { useEffect, useRef } from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

export function ProblemSolution() {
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
      className="relative w-full py-20 lg:py-28 bg-blago-light-gray"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="animate-on-scroll opacity-0 text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blago-dark mb-4">
              11 миллионов причин создать{' '}
              <span className="text-blago-primary">Благосити</span>
            </h2>
            <p className="text-lg text-blago-gray max-w-2xl mx-auto">
              Каждый день миллионы людей сталкиваются с неизвестностью перед
              выходом из дома
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Problem Card */}
            <div className="animate-on-scroll opacity-0 stagger-1 bg-white rounded-3xl p-8 lg:p-10 shadow-soft card-hover">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-blago-dark">
                  Проблема
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-blago-gray leading-relaxed">
                  <span className="font-semibold text-blago-dark">
                    Неизвестность перед выходом.
                  </span>{' '}
                  Есть ли пандус? Войдёт ли коляска? Нужно ли звать на помощь?
                </p>

                <ul className="space-y-3">
                  {[
                    'Нет достоверной информации о доступности места',
                    'Психологический дискомфорт при необходимости вызвать помощь',
                    'Физические барьеры — отсутствие пандусов, узкие двери',
                    'Снижение социальной активности и изоляция',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-blago-gray text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Arrow for desktop */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="animate-on-scroll opacity-0 stagger-2 w-16 h-16 bg-blago-primary rounded-full flex items-center justify-center shadow-glow">
                <ArrowRight className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Solution Card */}
            <div className="animate-on-scroll opacity-0 stagger-3 bg-white rounded-3xl p-8 lg:p-10 shadow-soft card-hover border-2 border-blago-primary/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-blago-primary/10 rounded-2xl flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-blago-primary" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-blago-dark">
                  Решение
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-blago-gray leading-relaxed">
                  <span className="font-semibold text-blago-primary">
                    Благосити
                  </span>{' '}
                  — UGC-сервис, где каждый объект проверен реальными людьми.
                  Актуальная карта в вашем смартфоне.
                </p>

                <ul className="space-y-3">
                  {[
                    'Пользователи сами создают и актуализируют карту',
                    '15+ параметров доступности для каждого объекта',
                    'Геймификация за активность в приложении',
                    'Вызов помощника в 1 клик (Premium)',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-blago-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-blago-gray text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
