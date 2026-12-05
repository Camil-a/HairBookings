
import {StyleSheet} from 'react-native';
import colors from '../../themes/colors';
import { themeColors } from '../../themes/themeColors';


export const ProfilHeaderStyles = StyleSheet.create({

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

})