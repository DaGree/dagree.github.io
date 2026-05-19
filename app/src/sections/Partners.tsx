import { useEffect, useRef } from 'react';
import { Building2, GraduationCap, HeartHandshake, Landmark } from 'lucide-react';

const partners = [
  {
    name: 'АСИ',
    fullName: 'Агентство стратегических инициатив',
    icon: Landmark,
  },
  {
    name: 'РАНХиГС',
    fullName: 'Российская академия народного хозяйства',
    icon: GraduationCap,
  },
  {
    name: 'НКО',
    fullName: 'Региональные общественные организации',
    icon: HeartHandshake,
  },
  {
    name: 'Бизнес',
    fullName: 'Аптечные сети, банки, ТЦ',
    icon: Building2,
  },
];

export function Partners() {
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
      className="relative w-full py-16 lg:py-20 bg-blago-light-gray"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="animate-on-scroll opacity-0 text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blago-dark mb-3">
              Проект <span className="text-blago-primary">поддержали</span>
            </h2>
            <p className="text-blago-gray">
              Вместе делаем город доступнее
            </p>
          </div>

          {/* Partners Grid */}
          <div className="animate-on-scroll opacity-0 stagger-1 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-soft card-hover"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blago-primary/10 transition-colors">
                  <partner.icon className="w-8 h-8 text-gray-400 group-hover:text-blago-primary transition-colors" />
                </div>
                <h3 className="font-bold text-blago-dark mb-1">
                  {partner.name}
                </h3>
                <p className="text-xs text-blago-gray">{partner.fullName}</p>
              </div>
            ))}
          </div>

          {/* Additional info */}
          <div className="animate-on-scroll opacity-0 stagger-2 mt-10 text-center">
            <p className="text-sm text-blago-gray">
              Хотите стать партнёром проекта?{' '}
              <a
                href="mailto:email@blagositi.ru"
                className="text-blago-primary font-semibold hover:underline"
              >
                Свяжитесь с нами
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
