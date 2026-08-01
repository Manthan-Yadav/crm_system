import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { translations, SupportedLanguage } from '../utils/translations';

export const useTranslation = () => {
  const language = useSelector((state: RootState) => (state.ui as any).language || 'en') as SupportedLanguage;

  const t = (key: string, fallback?: string): string => {
    const langDict = translations[language] || translations['en'];
    return langDict[key] || translations['en'][key] || fallback || key;
  };

  return { t, language };
};
