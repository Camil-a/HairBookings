import {StyleSheet} from 'react-native';
import colors from '../../../../../themes/colors';
import { themeColors } from '../../../../../themes/themeColors';
import { typography } from '../../../../../constants/typography';



// ==========================================
// STYLES STYLESHEET (ADAPTATIFS)
// ==========================================

 export const HairstylistStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.light.background,
  },
  pageTitle: {
    fontSize: typography.bodySize,
    fontWeight: 'bold',
    color: themeColors.light.primary,
    marginBottom: 15,
  },

  /* LAYOUT WEB DESKTOP */
  webContainer: {
    flex: 1,
    flexDirection: 'row',
    maxWidth: 1400,
    alignSelf: 'center',
    width: '100%',
    padding: 20,
  },
  webSidebar: {
    width: 320,
    paddingRight: 20,
    borderRightWidth: 1,
    borderColor: colors.grayBorder,
  },
  webMiddleCol: {
    flex: 1,
    paddingHorizontal: 20,
  },
  webRightCol: {
    width: 420,
    paddingLeft: 20,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: themeColors.light.primary,
    marginBottom: 20,
  },
  sidebarMenuRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayBorder,
  },
  sidebarMenuText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  /* LAYOUT TABLET */
  tabletContainer: {
    flex: 1,
    padding: 20,
  },
  tabletRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tabletColumn: {
    width: '48%',
  },

  /* LAYOUT MOBILE */
  mobileContainer: {
    flex: 1,
  },
  mobileScrollContent: {
    padding: 16,
    paddingBottom: 90,
  },

  /* PROFIL HEADER CARD */
  profileHeaderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor:colors.grayBorder,
  },
  profilePicWrapper: {
    position: 'relative',
    marginRight: 14,
  },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: themeColors.light.primary,
    padding: 4,
    borderRadius: 10,
  },
  profileInfoText: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  profileEmail: {
    fontSize: 12,
    color:colors.textSecondary,
  },
  vipBadge: {
    fontSize: 11,
    color: colors.accent,
    fontWeight: 'bold',
    marginTop: 4,
  },

  /* BANNIÈRE PRO */
  proBanner: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: colors.accent,
  },
  proBannerTitle: {
    color: colors.accent,
    fontWeight: 'bold',
    fontSize: 12,
  },
  proBannerSubtitle: {
    color: colors.white,
    fontSize: 11,
    marginTop: 4,
  },

  /* LISTE MENUS */
  sectionContainer: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.accent,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  row: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.grayBorder,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rowIcon: {
    marginRight: 12,
  },
  rowTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 10,
    color: colors.textSecondary,
  },
  logoutButton: {
    backgroundColor: colors.dangerBg,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  logoutText: {
    color: colors.dangerText,
    fontWeight: 'bold',
    fontSize: 13,
  },

  /* CALENDRIER & WIDGETS */
  calendarCard: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.grayBorder,
    marginBottom: 20,
  },
  cardHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  cardHeaderSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  backButton: {
    marginBottom: 10,
  },
  backButtonText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 13,
  },
  monthSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    backgroundColor: colors.background,
    borderRadius: 8,
    marginBottom: 12,
  },
  monthText: {
    fontWeight: 'bold',
    color: colors.primary,
  },
  monthArrow: {
    fontWeight: 'bold',
    fontSize: 16,
    color: colors.primary,
  },
  weekDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  weekDayText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.textSecondary,
    width: '13%',
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emptyCell: {
    width: '13%',
    height: 36,
    marginBottom: 6,
  },
  dayCell: {
    width: '13%',
    height: 36,
    backgroundColor: colors.white,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.grayBorder,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    position: 'relative',
  },
  dayCellAvailable: {
    backgroundColor: colors.greenBg,
    borderColor: colors.greenBorder,
  },
  dayCellUnselected: {
    backgroundColor: colors.white,
  },
  dayNumber: {
    fontSize: 11,
    color: colors.textPrimary,
  },
  dayNumberAvailable: {
    color: colors.greenBorder,
    fontWeight: 'bold',
  },
  checkIcon: {
    position: 'absolute',
    top: 1,
    right: 2,
    fontSize: 8,
    color: colors.greenBorder,
    fontWeight: 'bold',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 3,
    marginRight: 6,
    borderWidth: 1,
    borderColor: colors.grayBorder,
  },
  legendText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  slotsContainer: {
    marginTop: 10,
  },
  slotRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },
  slotText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  slotEdit: {
    fontSize: 11,
    color: colors.accent,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 12,
  },

  /* CARD FINANCE */
  financeCard: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.grayBorder,
    marginBottom: 20,
  },
  revenueBox: {
    backgroundColor: colors.activeBlueBg,
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  revenueLabel: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  revenueAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 2,
  },
  weeklyPillsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  weeklyPillCol: {
    alignItems: 'center',
  },
  weeklyPillLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  weeklyPillBar: {
    width: 20,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.grayBorder,
  },

  /* BOTTOM NAVIGATION MOBILE */
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: colors.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.grayBorder,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

