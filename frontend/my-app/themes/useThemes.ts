


// Hook personnalisé pour accéder au thème facilement
//      → permet aux composants de récupérer le thème

import { useContext } from "react";
import { ThemeContext } from "./themeProvider";

export const UseThemes = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme doit être utilisé à l'intérieur d'un ThemeProvider",
    );
  }

  return context;
};
