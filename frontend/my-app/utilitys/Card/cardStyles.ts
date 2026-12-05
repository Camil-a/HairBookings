import { sizes, spacing } from "../../constants/constantIndex";
import colors from "../../themes/colors";
import { StyleSheet } from 'react-native';


//const { width } = useWindowDimensions();


const cardStyles = StyleSheet.create({
  

  cardContainer: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.grayLight,
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 0,
    elevation: 3,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    
  },

  imageWrapper: {
    position: 'relative',
    height: 180,
    width: '100%',
  },

  cardImageButton: {
    width: '100%',
    height: '100%',
  },

  imagePreview: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.96)',
  },

  imagePreviewContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imagePreviewClose: {
    alignSelf: 'flex-end',
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  categoryBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    maxWidth: '80%',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#B18B54',
  },

  categoryBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },

   priceBadge: {
    position: 'absolute',
    top: spacing.small,
    right: spacing.small,

    paddingHorizontal: 12,
    paddingVertical: 6,

    borderRadius: 20,

    // backgroundColor: colors.secondary,
  },

  content: {
    padding: spacing.medium,
  },

  compactContent: {
    paddingHorizontal: 8,
    paddingTop: 7,
    paddingBottom: 8,
  },

  compactTitle: {
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 4,
  },

  compactDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 7,
  },

  compactProvider: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 10,
    marginRight: 4,
  },

  compactRating: {
    color: '#B18B54',
    fontSize: 10,
    fontWeight: '600',
  },

  compactFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },

  compactPrice: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 9,
    fontWeight: '600',
  },

  compactButton: {
    width: 'auto',
    height: 28,
    paddingHorizontal: 9,
    alignSelf: 'auto',
  },

  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardInfo: {
    padding: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
    
  },
  cardPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 4,
  },
  cardDuration: {
    fontSize: 12,
    color: colors.textSecondary,
  },

 

  providerText: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: spacing.medium,
  },

  rating: {
    color: '#FFD700',
  },

  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    height: 34,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },

  buttonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',

  },
});


export default cardStyles;