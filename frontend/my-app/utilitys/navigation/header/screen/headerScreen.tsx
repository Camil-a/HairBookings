import { Text, TouchableOpacity, View } from "react-native";
import { headerStyles } from "../headerStyles";
import { Ionicons } from '@expo/vector-icons';
import { logoStyles } from "../../../../constants/logoText";
import colors from "../../../../themes/colors";
import { sizes } from "../../../../constants/sizes";
import { router } from 'expo-router';

type headProps = {
  imageHeight?: number;
  onFilterPress?: () => void;
};

export function HeaderScreen(
  {
    imageHeight,
    onFilterPress,
  }:headProps
) {
    return (
  <View style={[
    headerStyles.header,
    {
      height:imageHeight
    }
    ]}>

        {/* --- LOGO --- */}
        <Text style={logoStyles.logoText}>SHEFA</Text>

        {/* --- BOUTON DE NOTIFICATION --- */}
        <View style={headerStyles.actions}>
          <TouchableOpacity
            accessibilityLabel="Afficher les filtres"
            onPress={onFilterPress}
            style={headerStyles.actionButton}
          >
            <Ionicons name="options-outline" size={sizes.iconMedium} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityLabel="Ouvrir le profil"
            onPress={() => router.push('/auth/userProfile')}
            style={headerStyles.profileButton}
          >
            <Ionicons name="person" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    );

}