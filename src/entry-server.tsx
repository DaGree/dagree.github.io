import { renderToString } from 'react-dom/server';
import App from './App';
import type { Locale } from './data/locale';

export function renderResume(locale: Locale) {
  return renderToString(<App locale={locale} />);
}
