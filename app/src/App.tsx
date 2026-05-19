import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { ProblemSolution } from './sections/ProblemSolution';
import { HowItWorks } from './sections/HowItWorks';
import { Features } from './sections/Features';
import { ForBusiness } from './sections/ForBusiness';
import { Donate } from './sections/Donate';
import { FAQ } from './sections/FAQ';
import { Partners } from './sections/Partners';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags (for SSR) */}
      <head>
        <title>
          Благосити — Карта доступности города для всех | UGC-сервис доступной
          среды
        </title>
        <meta
          name="description"
          content="Помогите сделать город удобнее для 11 млн человек. Оценивайте пандусы, лифты и санузлы. Присоединяйтесь к социальному проекту Благосити."
        />
        <meta
          name="keywords"
          content="Карта доступной среды, Доступность для инвалидов, Пандусы на карте, Приложение для маломобильных граждан, Безбарьерная среда, Социальный проект АСИ"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Благосити — Карта доступности города" />
        <meta
          property="og:description"
          content="UGC-сервис для создания безбарьерной среды. Город становится бличе."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://blagositi.ru" />
      </head>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Problem → Solution Section */}
        <div id="about">
          <ProblemSolution />
        </div>

        {/* How It Works Section */}
        <div id="how-it-works">
          <HowItWorks />
        </div>

        {/* Features Section */}
        <div id="features">
          <Features />
        </div>

        {/* For Business Section */}
        <div id="business">
          <ForBusiness />
        </div>

        {/* Donate Section */}
        <Donate />

        {/* FAQ Section */}
        <div id="faq">
          <FAQ />
        </div>

        {/* Partners Section */}
        <Partners />

        {/* Footer with Subscribe */}
        <div id="subscribe">
          <Footer />
        </div>
      </main>
    </div>
  );
}

export default App;
