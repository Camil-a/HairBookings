import colors from "../../themes/colors";
import {StyleSheet} from 'react-native';



export const langStyles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    marginBottom: 4,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E2D6C1',
    backgroundColor: '#FAF7F2',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1F1F1F',
  },
  subLabel: {
    fontSize: 12,
    color: colors.grayText,
  },
});