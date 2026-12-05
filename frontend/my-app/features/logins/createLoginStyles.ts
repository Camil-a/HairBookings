import { StyleSheet } from 'react-native';

type LoginResponsiveInfo = {
  isSmallPhone: boolean;
  height: number;
  width: number;
  isPhone: boolean;
  isTablet: boolean;
  isWeb: boolean;
  isMobile: boolean;
};

export const createLoginStyles = ({
  isSmallPhone,
  height,
  width,
  isTablet,
  isWeb,
  isMobile,
}: LoginResponsiveInfo) => {
  const isCompactHeight = height < 700;
  const logoSize = isSmallPhone || isCompactHeight ? 48 : 56;

  return StyleSheet.create({
   safeArea: {
      flex: 1,
      backgroundColor: '#FFFFFF',
    },
    flex: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: isTablet ? 48 : isSmallPhone ? 16 : 24,
      paddingVertical: isCompactHeight ? 16 : 24,
    },
    innerContainer: {
      width: '100%',
      maxWidth: isTablet ? 440 : width,
      alignSelf: 'center',
    },
    topBar: {
      alignItems: 'flex-end',
      marginBottom: isCompactHeight ? 12 : 24,
    },
    langBtn: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 8,
      backgroundColor: '#F1F5F9',
    },
    langBtnText: {
      fontSize: 12,
      fontWeight: '700',
      color: '#0F172A',
    },
    logoBox: {
      width: isSmallPhone || isCompactHeight ? 48 : 56,
      height: isSmallPhone || isCompactHeight ? 48 : 56,
      borderRadius: 16,
      backgroundColor: '#0F172A',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: isCompactHeight ? 16 : 24,
    },
    title: {
      fontSize: isSmallPhone || isCompactHeight ? 22 : 26,
      fontWeight: '700',
      color: '#0F172A',
      marginBottom: 6,
    },
    subtitle: {
      fontSize: isSmallPhone ? 14 : 15,
      color: '#64748B',
      marginBottom: isCompactHeight ? 20 : 28,
    },
    fieldGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: '#334155',
      marginBottom: 6,
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      height: 50,
      borderWidth: 1,
      borderColor: '#E2E8F0',
      borderRadius: 12,
      paddingHorizontal: 14,
      backgroundColor: '#F8FAFC',
    },
    inputIcon: {
      marginRight: 10,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: '#0F172A',
      borderColor: 'transparent',
      
    },
    forgotBtn: {
      alignSelf: 'flex-end',
      marginBottom: isCompactHeight ? 16 : 24,
    },
    forgotText: {
      fontSize: 13,
      fontWeight: '600',
      color: '#0B4F8A',
    },
    errorText: {
      fontSize: 13,
      color: '#EF4444',
      marginBottom: 12,
    },
    primaryBtn: {
      height: 52,
      borderRadius: 12,
      backgroundColor: '#0F172A',
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryBtnText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    dividerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: isCompactHeight ? 16 : 24,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: '#E2E8F0',
    },
    dividerText: {
      marginHorizontal: 12,
      fontSize: 13,
      color: '#94A3B8',
    },
    footerRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    footerText: {
      fontSize: 14,
      color: '#64748B',
    },
    registerText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#0B4F8A',
      marginLeft: 4,
    },
  });
};
