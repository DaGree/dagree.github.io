import { useEffect, useRef, useState } from 'react';
import { Coffee, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const amounts = [100, 300, 500];

export function Donate() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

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

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setDialogOpen(true);
  };

  const handleCustomAmount = () => {
    setSelectedAmount(null);
    setDialogOpen(true);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-28 bg-gradient-to-b from-blago-light-gray to-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blago-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="animate-on-scroll opacity-0 flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-blago-warm/20 rounded-full flex items-center justify-center animate-pulse-soft">
                <Coffee className="w-10 h-10 text-blago-warm" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-400 rounded-full flex items-center justify-center">
                <Heart className="w-3 h-3 text-white fill-white" />
              </div>
            </div>
          </div>

          {/* Header */}
          <h2 className="animate-on-scroll opacity-0 stagger-1 text-3xl sm:text-4xl lg:text-5xl font-bold text-blago-dark mb-4">
            Поддержите нас чашечкой кофе{' '}
            <span className="inline-block">☕️</span>
          </h2>

          <p className="animate-on-scroll opacity-0 stagger-2 text-lg text-blago-gray mb-8 leading-relaxed">
            Благосити — независимый проект. Мы не берём денег с обычных
            пользователей. Ваши чаевые идут на оплату серверов, доработку
            приложения и поддержку волонтёров.
          </p>

          {/* Amount Buttons */}
          <div className="animate-on-scroll opacity-0 stagger-3 flex flex-wrap justify-center gap-3 mb-6">
            {amounts.map((amount) => (
              <button
                key={amount}
                onClick={() => handleAmountClick(amount)}
                className="px-6 py-3 bg-white rounded-full shadow-soft text-blago-dark font-semibold hover:shadow-soft-lg hover:text-blago-primary transition-all duration-300 btn-hover border border-gray-100"
              >
                {amount} ₽
              </button>
            ))}
            <button
              onClick={handleCustomAmount}
              className="px-6 py-3 bg-blago-primary text-white rounded-full shadow-glow font-semibold hover:shadow-lg transition-all duration-300 btn-hover"
            >
              Другая сумма
            </button>
          </div>

          {/* Note */}
          <p className="animate-on-scroll opacity-0 stagger-4 text-sm text-blago-gray">
            <span className="text-blago-primary">♥</span> Каждый рубль
            приближает нас к безбарьерной среде
          </p>
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-blago-dark">
              Поддержка проекта Благосити
            </DialogTitle>
            <DialogDescription className="text-blago-gray">
              {selectedAmount
                ? `Вы выбрали сумму: ${selectedAmount} ₽`
                : 'Введите сумму поддержки'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            {!selectedAmount && (
              <div>
                <label className="block text-sm font-medium text-blago-dark mb-2">
                  Сумма (₽)
                </label>
                <input
                  type="number"
                  placeholder="Введите сумму"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blago-primary focus:ring-2 focus:ring-blago-primary/20 outline-none transition-all"
                />
              </div>
            )}

            <div className="p-4 bg-blago-light-gray rounded-xl">
              <p className="text-sm text-blago-gray">
                После нажатия кнопки вы будете перенаправлены на страницу оплаты.
                Все платежи безопасны и защищены.
              </p>
            </div>

            <Button
              className="w-full bg-blago-primary hover:bg-blago-primary/90 text-white rounded-xl py-6 h-auto font-semibold"
              onClick={() => {
                alert('Спасибо за поддержку! (Демо-режим)');
                setDialogOpen(false);
              }}
            >
              <Heart className="w-5 h-5 mr-2" />
              Поддержать проект
            </Button>

            <p className="text-xs text-center text-gray-400">
              Платёж обрабатывается через защищённое соединение
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
