import * as ru from './resume';
import * as en from './resume.en';

export type Locale = 'ru' | 'en';

export const role = 'Product Manager / Product Owner';
export const { contactInfo, heroTags } = ru;

const translations = {
  ru: {
    name: ['Даниил', 'Иванов'],
    availability: 'Открыт к предложениям',
    intro: 'В ЦРЦТ вёл 8 цифровых проектов, 6 веду сейчас. Работал над инвестиционным приложением Банка ДОМ.РФ.',
    proof: 'ежедневных активных сессий в «Здоровье онлайн» после запуска сценария диспансерного наблюдения',
    cycle: 'Продуктовый цикл',
    steps: ['Исследование', 'Бэклог', 'Релиз', 'Метрики', 'Рост'],
    about: 'О себе',
    biography: 'В ЦРЦТ развиваю продукты в сфере цифрового здоровья и госуслуг. В Банке ДОМ.РФ работал над инвестиционным приложением и смежными системами.',
    value: 'Чем полезен',
    results: 'Результаты, которые можно измерить',
    cases: 'Кейсы и проекты',
    tasks: 'Что делал',
    outcomes: 'Результаты',
    experience: 'Опыт в продуктах и аналитике',
    architectureAchievement: 'Перевёл систему с монолита на микросервисы',
    architectureContribution: 'Провёл аудит системы, описал бизнес-домены, подготовил требования, пользовательские истории и критерии приёмки. Провёл приёмку реализованной функциональности.',
    skills: 'Профессиональные навыки',
    education: 'Образование',
    contact: 'Готов обсудить продуктовую или аналитическую роль',
    contactIntro: 'Ищу роль с ответственностью за продукт, работой с пользователями и измеримыми результатами.',
    navigation: 'Навигация по резюме',
    menu: 'Меню',
    skip: 'Перейти к содержанию',
    caseLink: 'К кейсу',
    email: 'Электронная почта',
    resumePM: 'Резюме PM',
    resumeBA: 'Резюме BA',
    resumeFormat: 'RU · DOCX',
    downloadResume: 'Скачать резюме',
    otherLanguage: 'English',
    languageLabel: 'Открыть английскую версию',
    languageCode: 'EN',
    currentLanguage: 'Русский',
    languageGroup: 'Язык страницы',
  },
  en: {
    name: ['Daniil', 'Ivanov'],
    availability: 'Open to work',
    intro: 'I’ve led 8 digital projects at CRCT and currently manage 6. Previously, I worked on Bank DOM.RF’s investment app.',
    proof: 'daily active sessions for Health Online after the prenatal follow-up workflow launched',
    cycle: 'Product cycle',
    steps: ['Discovery', 'Backlog', 'Release', 'Metrics', 'Growth'],
    about: 'About me',
    biography: 'At CRCT, I develop digital health and public-service products. At Bank DOM.RF, I worked on the investment app and related banking systems.',
    value: 'How I can help',
    results: 'Selected results',
    cases: 'Case studies and projects',
    tasks: 'My contribution',
    outcomes: 'Outcomes',
    experience: 'Product and analysis experience',
    architectureAchievement: 'Migrated a system from a monolith to microservices',
    architectureContribution: 'Audited the existing system, defined business domains, and wrote requirements, user stories, and acceptance criteria. Performed acceptance testing on the delivered functionality.',
    skills: 'Professional skills',
    education: 'Education',
    contact: 'Let’s discuss a product or analyst role',
    contactIntro: 'I’m looking for a role with product ownership, direct user contact, and measurable outcomes.',
    navigation: 'Résumé navigation',
    menu: 'Menu',
    skip: 'Skip to content',
    caseLink: 'Read the case study',
    email: 'Email',
    resumePM: 'PM résumé',
    resumeBA: 'BA résumé',
    resumeFormat: 'EN · DOCX',
    downloadResume: 'Download résumé',
    otherLanguage: 'Русский',
    languageLabel: 'Open the Russian version',
    languageCode: 'RU',
    currentLanguage: 'English',
    languageGroup: 'Page language',
  },
};

export function localize(locale: Locale) {
  const isEnglish = locale === 'en';
  return {
    data: isEnglish ? en : ru,
    text: translations[locale],
    languagePath: isEnglish ? '../' : './en/',
    otherLocale: isEnglish ? 'ru' : 'en',
    resumePM: isEnglish ? '../resume-product-manager-en.docx' : './resume-product-manager.docx',
    resumeBA: isEnglish ? '../resume-product-business-analyst-en.docx' : './resume-product-business-analyst.docx',
  };
}
