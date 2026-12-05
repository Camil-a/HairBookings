import React, { createContext, useContext, useState } from 'react';

export type Lang = 'fr' | 'de' | 'en';

const LANGUAGES: Lang[] = ['fr', 'de', 'en'];

export const CARD_TEXT = {
  fr: {
    reserve: 'Réserver',
    by: 'Par',
    enlargeLabel: "Agrandir l'image :",
    closeLabel: "Fermer l'image agrandie",
  },
  de: {
    reserve: 'Buchen',
    by: 'Von',
    enlargeLabel: 'Bild vergrößern:',
    closeLabel: 'Vergrößertes Bild schließen',
  },
  en: {
    reserve: 'Book',
    by: 'By',
    enlargeLabel: 'Enlarge image:',
    closeLabel: 'Close enlarged image',
  },
} as const;
