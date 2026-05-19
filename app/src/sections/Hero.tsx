import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Apple, Play } from 'lucide-react';

export function Hero() {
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
      className="relative min-h-screen w-full overflow-hidden bg-white pt-20 pb-16 lg:pt-24 lg:pb-20"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blago-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-blago-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
            {/* Left column - Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
              {/* Logo */}
              <div className="animate-on-scroll opacity-0 mb-8">
                <img
                  src="/images/image.png"
                  alt="Благосити"
                  className="h-20 lg:h-24 w-auto"
                />
              </div>

              {/* Headline */}
              <h1 className="animate-on-scroll opacity-0 stagger-1 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blago-dark leading-tight mb-6">
                Город становится{' '}
                <span className="text-blago-primary">ближе</span>
              </h1>

              {/* Subheadline */}
              <p className="animate-on-scroll opacity-0 stagger-2 text-lg sm:text-xl text-blago-gray max-w-xl mb-8 leading-relaxed">
                Карта доступной среды, которую создают сами жители. Для людей с
                инвалидностью, пожилых и родителей с колясками.
              </p>

              {/* CTA Buttons */}
              <div className="animate-on-scroll opacity-0 stagger-3 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-blago-dark hover:bg-blago-dark/90 text-white rounded-2xl px-6 py-6 h-auto btn-hover"
                >
                  <Apple className="w-5 h-5 mr-2" />
                  <div className="text-left">
                    <div className="text-xs opacity-80">Скачать в</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </Button>
                <Button
                  size="lg"
                  className="bg-blago-dark hover:bg-blago-dark/90 text-white rounded-2xl px-6 py-6 h-auto btn-hover"
                >
                  <Play className="w-5 h-5 mr-2" />
                  <div className="text-left">
                    <div className="text-xs opacity-80">Скачать в</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </Button>
              </div>

              {/* Stats */}
              <div className="animate-on-scroll opacity-0 stagger-4 mt-10 flex flex-wrap justify-center lg:justify-start gap-8">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blago-primary">
                    11 млн+
                  </div>
                  <div className="text-sm text-blago-gray">человек в ЦА</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blago-primary">
                    85
                  </div>
                  <div className="text-sm text-blago-gray">регионов</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blago-primary">
                    UGC
                  </div>
                  <div className="text-sm text-blago-gray">платформа</div>
                </div>
              </div>
            </div>

            {/* Right column - Phone Mockup */}
            <div className="animate-on-scroll opacity-0 stagger-4 flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative">
                {/* Phone frame */}
                <div className="phone-mockup w-[280px] sm:w-[320px] animate-float">
                  <img
                    src="/images/image(1).png"
                    alt="Скриншот приложения Благосити"
                    className="w-full h-auto rounded-[40px]"
                  />
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-blago-primary/20 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blago-secondary/20 rounded-full blur-xl" />
                
                {/* Floating badge */}
                <div className="absolute -right-4 top-1/4 bg-white rounded-2xl shadow-soft-lg px-4 py-3 animate-pulse-soft">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blago-secondary rounded-full" />
                    <span className="text-sm font-medium text-blago-dark">
                      Доступно
                    </span>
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
