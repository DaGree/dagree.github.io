import { useEffect, useRef, useState } from 'react';
import { Send, MessageCircle, FileText, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer ref={sectionRef} className="relative w-full bg-white">
      {/* Subscribe Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16 lg:py-20 border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <div className="animate-on-scroll opacity-0">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blago-dark mb-4">
              Узнайте первыми о{' '}
              <span className="text-blago-primary">запуске</span> в вашем городе
            </h2>
            <p className="text-blago-gray mb-8">
              Подпишитесь на уведомления и будьте в числе первых пользователей
            </p>

            {subscribed ? (
              <div className="bg-blago-secondary/10 rounded-2xl p-6">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 bg-blago-secondary rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-blago-dark">
                      Спасибо за подписку!
                    </p>
                    <p className="text-sm text-blago-gray">
                      Мы сообщим вам о запуске
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  placeholder="Введите ваш email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 h-12 px-4 rounded-xl border-gray-200 focus:border-blago-primary focus:ring-blago-primary/20"
                />
                <Button
                  type="submit"
                  className="h-12 px-6 bg-blago-primary hover:bg-blago-primary/90 text-white rounded-xl font-semibold btn-hover"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Подписаться
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8 bg-blago-light-gray">
        <div className="max-w-7xl mx-auto">
          <div className="animate-on-scroll opacity-0 stagger-1 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo & Copyright */}
            <div className="flex flex-col items-center md:items-start">
              <img
                src="/images/image.png"
                alt="Благосити"
                className="h-12 w-auto mb-2"
              />
              <p className="text-sm text-blago-gray">
                © Благосити 2026. Город становится ближе.
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-blago-gray hover:text-blago-primary transition-colors"
              >
                <Shield className="w-4 h-4" />
                Политика конфиденциальности
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-blago-gray hover:text-blago-primary transition-colors"
              >
                <FileText className="w-4 h-4" />
                Публичная оферта
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-blago-gray hover:text-blago-primary transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Telegram-канал
              </a>
            </div>
          </div>

          {/* SEO Keywords (hidden) */}
          <div className="sr-only">
            Карта доступной среды, Доступность для инвалидов, Пандусы на карте,
            Приложение для маломобильных граждан, Безбарьерная среда, Социальный
            проект АСИ
          </div>
        </div>
      </div>
    </footer>
  );
}
