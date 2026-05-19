import { useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  Camera,
  Shield,
  Trophy,
  PhoneCall,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const screenshots = [
  {
    src: '/images/image(1).png',
    alt: 'Карточка места с рейтингом и атрибутами доступности',
  },
  {
    src: '/images/image(2).png',
    alt: 'Форма оценки доступности объекта',
  },
  {
    src: '/images/image(3).png',
    alt: 'Раздел скидок и предложений',
  },
  {
    src: '/images/image(6).png',
    alt: 'Рейтинг кланов и геймификация',
  },
  {
    src: '/images/image(7).png',
    alt: 'Выбор категории пользователя',
  },
];

const features = [
  {
    icon: Accessibility,
    title: 'Детальная оценка',
    description:
      'Пандусы, двери, санузлы, тактильная плитка, шрифт Брайля — 15+ параметров',
    color: 'text-blago-primary',
    bgColor: 'bg-blago-primary/10',
  },
  {
    icon: Camera,
    title: 'Фото и отзывы',
    description: 'Прикрепляйте снимки для наглядности и помощи другим',
    color: 'text-blago-secondary',
    bgColor: 'bg-blago-secondary/10',
  },
  {
    icon: Shield,
    title: 'Анонимность',
    description: 'Только никнейм и кодовое слово. Никаких паспортных данных',
    color: 'text-blago-warm',
    bgColor: 'bg-blago-warm/20',
  },
  {
    icon: Trophy,
    title: 'Геймификация',
    description: 'Станьте экспертом доступности в своём районе',
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
  },
  {
    icon: PhoneCall,
    title: 'Вызов помощника',
    description: 'Связь с волонтёром для сложных ситуаций (Premium)',
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
  },
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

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

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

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
              Функционал, созданный для{' '}
              <span className="text-blago-primary">реальной жизни</span>
            </h2>
            <p className="text-lg text-blago-gray max-w-2xl mx-auto">
              Всё, что нужно для комфортного передвижения по городу
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Screenshot Carousel */}
            <div className="animate-on-scroll opacity-0 stagger-1 relative">
              <div className="relative mx-auto w-full max-w-[320px]">
                {/* Phone frame */}
                <div className="phone-mockup bg-black rounded-[40px] overflow-hidden shadow-glow">
                  <div className="relative aspect-[9/19.5] overflow-hidden">
                    {screenshots.map((screenshot, index) => (
                      <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-500 ${
                          index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <img
                          src={screenshot.src}
                          alt={screenshot.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-6">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="w-10 h-10 rounded-full shadow-soft bg-white hover:bg-gray-50"
                    onClick={prevSlide}
                  >
                    <ChevronLeft className="w-5 h-5 text-blago-dark" />
                  </Button>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-6">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="w-10 h-10 rounded-full shadow-soft bg-white hover:bg-gray-50"
                    onClick={nextSlide}
                  >
                    <ChevronRight className="w-5 h-5 text-blago-dark" />
                  </Button>
                </div>

                {/* Dots indicator */}
                <div className="flex justify-center gap-2 mt-6">
                  {screenshots.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        index === currentSlide
                          ? 'bg-blago-primary w-8'
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Features Grid */}
            <div className="animate-on-scroll opacity-0 stagger-2">
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-5 lg:p-6 shadow-soft card-hover"
                  >
                    <div
                      className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-lg font-bold text-blago-dark mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-blago-gray leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Additional info */}
              <div className="mt-8 p-6 bg-blago-primary/5 rounded-2xl border border-blago-primary/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blago-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">₽</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-blago-dark mb-1">
                      Премиум-подписка
                    </h4>
                    <p className="text-sm text-blago-gray">
                      Всего 59 ₽/мес — приоритет отзывов, кнопка вызова помощника
                      и доступ к кафетерию льгот от партнёров
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
