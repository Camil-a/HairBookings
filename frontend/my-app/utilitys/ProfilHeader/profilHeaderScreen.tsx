import { View, Text, Image } from "react-native";
import { ProfilHeaderStyles } from "./profileHeader";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import colors from "../../themes/colors";
import { Profils } from "./users/profile";



 
type ProfilPros = {
  profilWidth: number;
  profilHeight: number;
  verify?: string;
  service: Profils
};

  export const ProfileHeaderScreen = ({profilWidth,profilHeight, service}: ProfilPros) => (
    <View style={ProfilHeaderStyles.profileHeaderCard}>
      <View style={ProfilHeaderStyles.profilePicWrapper}>
        <Image
          source={{ uri: service.imageSource }}
          style={ProfilHeaderStyles.profilePic}
        />
        <View style={ProfilHeaderStyles.editBadge}>
          <MaterialCommunityIcons name="pencil" size={12} color={colors.white} />
        </View>
      </View>
      <View style={ProfilHeaderStyles.profileInfoText}>
        <Text style={ProfilHeaderStyles.profileName}>{service.name}</Text>
        <Text style={ProfilHeaderStyles.profileEmail}>{service.email}</Text>
        <Text style={ProfilHeaderStyles.vipBadge}>👑 {service.verify}</Text>
      </View>
    </View>
  );
  