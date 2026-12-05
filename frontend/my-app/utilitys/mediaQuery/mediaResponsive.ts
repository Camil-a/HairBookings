
import { useWindowDimensions } from 'react-native';

export function MediaResponsive() {
  const { width, height } = useWindowDimensions();

  const isPhone = width < 768;
  const isTablet = width >= 768;
  const isSmallPhone = width < 375;
  const isWeb = width >= 1024;
  const isMobile = width < 768;


  return {
    width,
    height,
    isPhone,
    isTablet,
    isSmallPhone,
    isWeb,
    isMobile
  };
}