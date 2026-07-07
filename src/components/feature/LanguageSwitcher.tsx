import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'it', label: 'IT' },
  { code: 'de', label: 'DE' },
];

interface LanguageSwitcherProps {
  scrolled: boolean;
  isHome: boolean;
}

export default function LanguageSwitcher({ scrolled, isHome }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();
  const onLightBg = scrolled || !isHome;

  return (
    <div className="flex items-center gap-0">
      {languages.map((lang, i) => (
        <span key={lang.code} className="flex items-center">
          {i > 0 && (
            <span className={`w-px h-3 mx-1 ${onLightBg ? 'bg-primary-300/30' : 'bg-background-50/25'}`}></span>
          )}
          <button
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`px-1.5 py-0.5 text-[10px] font-semibold tracking-wider cursor-pointer whitespace-nowrap transition-colors duration-300 ${
              i18n.language === lang.code
                ? onLightBg
                  ? 'text-primary-600'
                  : 'text-background-50'
                : onLightBg
                  ? 'text-foreground-400 hover:text-foreground-700'
                  : 'text-background-50/50 hover:text-background-50/80'
            }`}
          >
            {lang.label}
          </button>
        </span>
      ))}
    </div>
  );
}