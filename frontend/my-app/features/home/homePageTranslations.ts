export type Language = 'en' | 'de' | 'fr';
export type CategoryId =
  | 'all'
  | 'women'
  | 'men'
  | 'children'
  | 'locks'
  | 'myStyle';

export const LANGUAGES: { code: Language; label: string; shortLabel: string }[] = [
  { code: 'fr', label: 'Français', shortLabel: 'FR' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'de', label: 'Deutsch', shortLabel: 'DE' },
  // Weitere Sprachen einfach hier ergänzen, z. B.:
  // { code: 'es', label: 'Español', shortLabel: 'ES' },
];

export const UI_TEXTS: Record<
  Language,
  {
    searchPlaceholder: string;
    noResults: string;
    noResultsFor: (query: string) => string;
    categories: Record<CategoryId, string>;
    tabs: {
      Home: string;
      Discover: string;
      Bookings: string;
      Shop: string;
      Profile: string;
    };
  }
> = {
  fr: {
    searchPlaceholder: 'Rechercher styles, coiffeurs...',
    noResults: 'Aucun résultat.',
    noResultsFor: (query) => `Aucun résultat pour « ${query} ».`,
    categories: {
      all: 'Toutes',
      women: 'Femmes',
      men: 'Hommes',
      children: 'Enfants',
      locks: 'Locks',
      myStyle: 'MonStyle',
    },
    tabs: {
      Home: 'Home',
      Discover: 'Discover',
      Bookings: 'Bookings',
      Shop: 'Shop',
      Profile: 'Profile',
    },
  },
  en: {
    searchPlaceholder: 'Search styles, hairstylists...',
    noResults: 'No results found.',
    noResultsFor: (query) => `No results for "${query}".`,
    categories: {
      all: 'All',
      women: 'Women',
      men: 'Men',
      children: 'Children',
      locks: 'Locks',
      myStyle: 'MyStyle',
    },
    tabs: {
      Home: 'Home',
      Discover: 'Discover',
      Bookings: 'Bookings',
      Shop: 'Shop',
      Profile: 'Profile',
    },
  },
  de: {
    searchPlaceholder: 'Styles, Friseure suchen...',
    noResults: 'Keine Ergebnisse.',
    noResultsFor: (query) => `Keine Ergebnisse für „${query}“.`,
    categories: {
      all: 'Alle',
      women: 'Frauen',
      men: 'Männer',
      children: 'Kinder',
      locks: 'Locks',
      myStyle: 'MeinStyle',
    },
    tabs: {
      Home: 'Start',
      Discover: 'Entdecken',
      Bookings: 'Buchungen',
      Shop: 'Shop',
      Profile: 'Profil',
    },
  },
};