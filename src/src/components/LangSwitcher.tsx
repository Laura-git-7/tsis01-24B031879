import { Globe } from 'lucide-react';
import { LANGS, Lang } from '../i18n/translations';

interface Props {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const labels: Record<Lang, string> = { kk: 'Қазақша', ru: 'Русский', en: 'English' };

export default function LangSwitcher({ lang, setLang }: Props) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-pink-200 bg-white/90 p-1 shadow-sm">
      <Globe className="ml-1.5 h-4 w-4 text-slate-400" aria-hidden="true" />
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          data-testid={`lang-${l}`}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={
            'rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500 ' +
            (lang === l
              ? 'bg-rose-600 text-white'
              : 'text-slate-600 hover:bg-pink-50 hover:text-slate-900')
          }
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
}
