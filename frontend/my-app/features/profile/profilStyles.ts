import {StyleSheet} from 'react-native';



export const ProfilStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  scrollView: {
    flex: 1,
  },

  container: {
    paddingTop: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  placeholder: {
    width: 42,
    height: 42,
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 32,
  },

  avatar: {
    marginBottom: 12,
  },

  profileName: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 10,
  },

  locationText: {
    fontSize: 14,
  },

  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },

  sectionContainer: {
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },

  horizontalContent: {
    gap: 12,
  },

  familyCard: {
    width: 145,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },

  familyAvatar: {
    marginBottom: 10,
  },

  familyRole: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },

  familyDetails: {
    fontSize: 12,
  },

  lookbookImage: {
    borderRadius: 16,
    marginRight: 0,
  },

  appointmentCard: {
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 20,
  },

  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },

  appointmentTitle: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },

  pinBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },

  pinText: {
    fontSize: 11,
    fontWeight: '600',
  },

  appointmentName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },

  appointmentLocation: {
    fontSize: 14,
    marginBottom: 14,
  },

  appointmentFooterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 18,
  },

  appointmentSubText: {
    fontSize: 12,
  },

  actionButton: {
    minHeight: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});