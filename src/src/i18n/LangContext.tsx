import { createContext, useContext } from 'react';
import { Lang, translations } from './translations';

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof translations)['en'];
}

export const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
});

export function useLang() {
  return useContext(LangContext);
}
