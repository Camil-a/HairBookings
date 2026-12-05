
import {StyleSheet} from 'react-native';

// --- StyleSheet (entspricht dem Tailwind-Styling) ---

const COLORS = {
  primary: '#0B4F8A',
  primaryHover: '#093f6e',
  white: '#FFFFFF',
  bg: '#F8FAFC', // Hellgrauer Hintergrund
  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate400: '#94A3B8',
  slate500: '#64748B',
  slate600: '#475569',
  slate700: '#334155',
  slate800: '#1E293B',
  slate900: '#0F172A',
  rose600: '#E11D48',
  amber700: '#B45309',
  emerald800: '#065F46',
  emerald50: '#ECFDF5',
  emerald200: '#A7F3D0',
};



export const createCalendarStyles = ({
  isSmallPhone,
  isPhone,
  isTablet,
  isWeb,
  isMobile,
}: {
  isSmallPhone: boolean;
  isPhone: boolean;
  isTablet: boolean;
  isWeb: boolean;
  isMobile: boolean;
}) => {
  return StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 16,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',maxWidth: isWeb
  ? 750
  : isSmallPhone
    ? 340
    : isPhone
      ? 500
      : isTablet
        ? 650
        : 750,
    backgroundColor: COLORS.white,
    borderRadius: 24, // rounded-3xl (entspricht ca 36px im Web, hier etwas weniger für mobile)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5, // Shadow for Android
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)', // border-slate-200/80
    padding: 20, // p-5
    gap: 24, // space-y-6
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate100,
    paddingBottom: 16, // pb-4
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 20, // text-xl
    fontWeight: 'bold',
    color: COLORS.slate900,
  },

  haupttitel:{
    flex: 1,
    paddingRight: 8 
  },

  datestyle:{

      // border: 'none',
      // background: 'transparent',
      // fontSize: 16,
      // color: '#334155',
      // outline: 'none',
      borderWidth: 0,
      backgroundColor: 'transparent',
      fontSize: 16,
      color: '#334155',
      outlineWidth: 0,
     
                            
  },
  subtitle: {
    fontSize: 12, // text-xs
    color: COLORS.slate500,
    marginTop: 4, // mt-1
  },
  formSpace: {
    gap: 24, // space-y-6
  },
  section: {
    gap: 10, // space-y-2.5
  },
  label: {
    fontSize: 14, // text-sm
    fontWeight: 'bold',
    color: COLORS.slate800,
  },
  // Quick Days
  quickDaysGrid: {
    flexDirection: 'row',
    gap: 8, // gap-2
  },
  quickDayBtn: {
    flex: 1,
    paddingVertical: 10, // py-2 px-2
    paddingHorizontal: 8,
    borderRadius: 12, // rounded-xl
    backgroundColor: COLORS.slate50,
    borderWidth: 1,
    borderColor: COLORS.slate200,
    alignItems: 'center',
  },
  quickDayBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  quickDayText: {
    fontSize: 12, // text-xs
    fontWeight: '600',
    color: COLORS.slate700,
  },
  quickDayTextActive: {
    color: COLORS.white,
  },
  // Inputs (Date & Time)
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingLeft: 40, // pl-10
    paddingRight: 12, // pr-3
    paddingVertical: 10, // py-2.5
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: COLORS.slate200,
    backgroundColor: COLORS.white,
    height: 44, // Approximate
  },
  timeInput: {
    justifyContent: 'space-between',
  },
  inputIcon: {
    position: 'absolute',
    left: 14, // left-3.5
  },
  inputText: {
    fontSize: 14, // text-sm
    fontWeight: '500',
    color: COLORS.slate800,
  },
  clearTime: {
    padding: 4,
  },
  // Time Slots
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8, // gap-2 (Grid in RN is complex for wrapping, flexWrap is easier)
    marginBottom: 4,
  },
  slotBtn: {
    width: '23%', // Approximately 4 per row incl gap
    paddingVertical: 10, // py-2
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: COLORS.slate200,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    marginBottom: 4,
  },
  slotBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  slotBtnDisabled: {
    backgroundColor: COLORS.slate100,
    borderColor: COLORS.slate200,
  },
  slotText: {
    fontSize: 12, // text-xs
    fontWeight: '600',
    color: COLORS.slate700,
  },
  slotTextActive: {
    color: COLORS.white,
  },
  slotTextDisabled: {
    color: COLORS.slate400,
  },
  duplicateText: {
    fontSize: 12, // text-xs
    color: COLORS.amber700,
    marginTop: -8,
  },
  // Add Button
  addBtn: {
    width: '100%',
    paddingVertical: 12, // py-3 px-4
    paddingHorizontal: 16,
    borderRadius: 12, // rounded-xl
    flexDirection: 'row',
    // items: 'center',
    justifyContent: 'center',
    gap: 8, // gap-2
    backgroundColor: COLORS.primary,
  },
  addBtnDisabled: {
    backgroundColor: COLORS.slate200,
  },
  addBtnText: {
    fontSize: 14, // text-sm
    fontWeight: '600',
    color: COLORS.white,
  },
  // Selection Section
  selectionSection: {
    paddingTop: 16, // pt-4
    borderTopWidth: 1,
    borderTopColor: COLORS.slate100,
    gap: 12, // space-y-3
  },
  emptySelection: {
    backgroundColor: COLORS.slate50,
    borderWidth: 1,
    borderColor: COLORS.slate200,
    borderStyle: 'dashed',
    borderRadius: 16, // rounded-2xl
    padding: 16, // p-4
    alignItems: 'center',
  },
  emptySelectionText: {
    fontSize: 12, // text-xs
    color: COLORS.slate500,
    textAlign: 'center',
  },
  appointmentList: {
    gap: 8, // space-y-2
    marginBottom: 16,
  },
  appointmentItem: {
    flexDirection: 'row',
    // items: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.slate50,
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)', // border-slate-200/80
    borderRadius: 16, // rounded-2xl
    paddingHorizontal: 14, // px-3.5 py-2.5
    paddingVertical: 10,
  },
  appDate: {
    fontSize: 14, // sm:text-sm (defaulting to slightly larger for mobile readability)
    fontWeight: 'bold',
    color: COLORS.slate900,
  },
  appTime: {
    fontSize: 14,
    color: COLORS.slate600,
    marginTop: 2,
  },
  removeBtn: {
    padding: 8,
    marginRight: -8,
  },
  confirmBtn: {
    width: '100%',
    paddingVertical: 12, // py-3 px-4
    borderRadius: 100, // rounded-full
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  confirmBtnText: {
    color: COLORS.white,
    fontSize: 14, // text-sm
    fontWeight: 'bold',
  },
  confirmationText: {
    fontSize: 12, // text-xs
    fontWeight: '500',
    color: COLORS.emerald800,
    backgroundColor: COLORS.emerald50,
    borderWidth: 1,
    borderColor: COLORS.emerald200,
    borderRadius: 12, // rounded-xl
    padding: 12, // p-3
    textAlign: 'center',
  },
});
}
