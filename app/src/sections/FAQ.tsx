import { useEffect, useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Какие данные собирает приложение?',
    answer:
      'Только никнейм и кодовое слово для идентификации. Мы не просим паспорт, телефон или почту. Ваша анонимность — наш приоритет.',
  },
  {
    question: 'Я не инвалид. Могу ли я помогать?',
    answer:
      'Конечно! Вы можете оценивать объекты как родитель с коляской или просто волонтёр. Чем больше людей участвует, тем точнее и полнее наша карта.',
  },
  {
    question: 'Информация устарела. Что делать?',
    answer:
      'Просто нажмите «Обновить статус» на карточке объекта. Система отдаёт приоритет свежим данным. За актуализацию информации начисляются бонусные баллы.',
  },
  {
    question: 'Что входит в Премиум-подписку за 59 ₽?',
    answer:
      'Приоритет отзывов, кнопка быстрого вызова помощника и доступ к кафетерию льгот от партнёров. Также премиум-пользователи получают удвоенные баллы за активность.',
  },
  {
    question: 'В каких городах вы работаете?',
    answer:
      'Запускаем пилот в 1-2 городах-миллионниках. Оставьте почту в форме подписки, чтобы узнать о запуске первыми! Планируем масштабирование на все 85 регионов России.',
  },
  {
    question: 'Как стать партнёром проекта?',
    answer:
      'Для бизнеса мы предлагаем аналитику и отчёты о доступности. Напишите нам на email@blagositi.ru — расскажем о возможностях сотрудничества.',
  },
];

export function FAQ() {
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
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="animate-on-scroll opacity-0 text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blago-dark mb-4">
              Вопросы и <span className="text-blago-primary">ответы</span>
            </h2>
            <p className="text-lg text-blago-gray">
              Всё, что вы хотели узнать о Благосити
            </p>
          </div>

          {/* Accordion */}
          <div className="animate-on-scroll opacity-0 stagger-1">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-blago-light-gray rounded-2xl px-6 border-none shadow-soft data-[state=open]:shadow-soft-lg transition-shadow"
                >
                  <AccordionTrigger className="text-left text-blago-dark font-semibold py-5 hover:no-underline hover:text-blago-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-blago-gray pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Additional help */}
          <div className="animate-on-scroll opacity-0 stagger-2 mt-10 text-center">
            <p className="text-blago-gray mb-4">
              Не нашли ответ на свой вопрос?
            </p>
            <a
              href="mailto:email@blagositi.ru"
              className="inline-flex items-center gap-2 text-blago-primary font-semibold hover:underline"
            >
              Напишите нам
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
