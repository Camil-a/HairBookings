import React, { createContext, useContext, useState } from 'react';
import { COPY_BY_LANG, Language } from './myStyleData';

type Translations = (typeof COPY_BY_LANG)[Language];
export type LocationOptionId = 'home' | 'hairdresser' | 'salon' | 'agreed';

export interface HairRequestFormState {
  photos: string[];
  styleName: string;
  description: string;
  desiredLength: string;
  desiredColor: string;
  extraStyleInfo: string;
  minBudget: string;
  maxBudget: string;
  desiredDate: string;
  desiredTime: string;
  alternativeAvailability: string;
  locationType: LocationOptionId | null;
  cityOrPostalCode: string;
  hairType: string;
  otherNotes: string;
}

export const INITIAL_FORM_STATE: HairRequestFormState = {
  photos: [],
  styleName: '',
  description: '',
  desiredLength: '',
  desiredColor: '',
  extraStyleInfo: '',
  minBudget: '',
  maxBudget: '',
  desiredDate: '',
  desiredTime: '',
  alternativeAvailability: '',
  locationType: null,
  cityOrPostalCode: '',
  hairType: '',
  otherNotes: '',
};

// interface LanguageContextValue {
//   lang: Language;
//   setLang: (lang: Language) => void;
//   t: Translations;
// }

// const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

// interface LanguageProviderProps {
//   children: React.ReactNode;
//   initialLang?: Language;
// }

// export function LanguageProvider({
//   children,
//   initialLang = 'fr',
// }: LanguageProviderProps) {
//   const [lang, setLang] = useState<Language>(initialLang);

//   const value: LanguageContextValue = {
//     lang,
//     setLang,
//     t: COPY_BY_LANG[lang] ?? COPY_BY_LANG.fr,
//   };

//   return (
//     <LanguageContext.Provider value={value}>
//       {children}
//     </LanguageContext.Provider>
//   );
// }

// export function useLanguage(): LanguageContextValue {
//   const ctx = useContext(LanguageContext);
//   if (!ctx) {
//     throw new Error('useLanguage muss innerhalb eines LanguageProvider verwendet werden.');
//   }
//   return ctx;
// }