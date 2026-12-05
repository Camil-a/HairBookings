
import {StyleSheet} from 'react-native';
import { themeColors } from '../../themes/themeColors';
import colors from '../../themes/colors';

export const homeStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: themeColors.light.background,
  },
  container: {
    flex: 1,
    backgroundColor: themeColors.light.background,
  },

  content: {
    flexGrow: 1,
    paddingTop: 8,
    paddingBottom: 24,
  },
  
  mainScroll: {
    flex: 1,
  },

  mainScrollContent: {
    paddingBottom: 50,
  },

  logoText: {
    fontSize: 26,
    fontWeight: '800',
    color: themeColors.light.primary,
    letterSpacing: 1.5,
  },
  
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
  },
 
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingTop: 4,
    paddingBottom: 30,
    rowGap: 14,
  },

  masonryGrid: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 4,
    paddingBottom: 24,
  },

  masonryColumn: {
    flex: 1,
    gap: 12,
  },

  emptySearchResult: {
    paddingVertical: 36,
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 14,
  },

  bottomNavigation: {
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.grayLight,
  },

  bottomNavigationItems: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    minHeight: 58,
    paddingHorizontal: 8,
    paddingTop: 6,
  },

  navigationItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    minHeight: 46,
  },

  navigationLabel: {
    color: colors.grayText,
    fontSize: 10,
  },

  navigationLabelActive: {
    color: '#B18B54',
    fontWeight: '700',
  },

  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.grayLight,
    shadowColor: themeColors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
 

 
});