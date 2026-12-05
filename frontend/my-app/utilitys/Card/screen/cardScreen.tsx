import React from 'react';
import {
  Modal,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import cardStyles from '../cardStyles';
import { CardData } from '../types/card';
import { Ionicons } from '@expo/vector-icons';
import { Link,  useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../../themes/colors';


type CardStreamProps = {
  service: CardData;
  cardWidth?: number;
  imageHeight?: number;
  compact?: boolean;
  onPress?: (service: CardData) => void;
};

const CardScreen = ({
 cardWidth,
 imageHeight,
 compact = false,
 onPress,
 service,
 
}:CardStreamProps) => {
  const [isImagePreviewVisible, setIsImagePreviewVisible] = useState(false);
  const { width, height } = useWindowDimensions();

  const router = useRouter();

  const handleReservePress = () => {
    onPress?.(service);
    router.push('../routes/LoginRoute'); // ggf. an deinen Login-Pfad anpassen, z. B. '/auth/login'
  };
  return (
    <View
      style={[
        cardStyles.cardContainer,
        { width: compact ? '100%' : cardWidth },
      ]}
    >
      {/* Image */}
      <View
        style={[
          cardStyles.imageWrapper,
          { height: imageHeight },
        ]}
      >
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={`Agrandir l'image : ${service.title}`}
          activeOpacity={0.9}
          onPress={() => setIsImagePreviewVisible(true)}
          style={cardStyles.cardImageButton}
        >
          <Image
            source={{ uri: service.imageSource }}
            style={cardStyles.cardImage}
          />
        </TouchableOpacity>
        {compact && (
          <View style={cardStyles.categoryBadge}>
            <Text style={cardStyles.categoryBadgeText}>{service.category}</Text>
          </View>
        )}
      </View>

      {/* Informations */}
      <View style={[cardStyles.content, compact && cardStyles.compactContent]}>
        <Text
          style={[cardStyles.cardTitle, compact && cardStyles.compactTitle]}
          numberOfLines={2}
        >
          {service.title}
        </Text>

        {compact ? (
          <>
            <View style={cardStyles.compactDetails}>
              <Text style={cardStyles.compactProvider} numberOfLines={1}>
                {service.providerName}
              </Text>
              <Text style={cardStyles.compactRating}>★ {service.rating}</Text>
            </View>
            <View style={cardStyles.compactFooter}>
              <Text style={cardStyles.compactPrice} numberOfLines={1}>
                {service.price}
              </Text>
              <TouchableOpacity
                style={[cardStyles.button, cardStyles.compactButton]}
                onPress={handleReservePress}
                activeOpacity={0.8}
              >
                <Text style={cardStyles.buttonText}>Réserver</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={cardStyles.cardPrice}>{service.price}</Text>
            <Text style={cardStyles.providerText}>
              <Link href="/auth/userProfile">
                Par {service.providerName} •{' '}
              </Link>
              <Text style={cardStyles.rating}>★ {service.rating}</Text>
            </Text>
            <Text style={cardStyles.cardDuration}>{service.duration}</Text>
            <TouchableOpacity
              style={cardStyles.button}
              onPress={() => onPress?.(service)}
              activeOpacity={0.8}
            >
              <Text style={cardStyles.buttonText}>Réserver</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
      <Modal
        animationType="fade"
        onRequestClose={() => setIsImagePreviewVisible(false)}
        statusBarTranslucent
        transparent
        visible={isImagePreviewVisible}
      >
        <SafeAreaView style={cardStyles.imagePreview} edges={['top', 'bottom']}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Fermer l'image agrandie"
            onPress={() => setIsImagePreviewVisible(false)}
            style={cardStyles.imagePreviewClose}
          >
            <Ionicons name="close" size={26} color={colors.white} />
          </TouchableOpacity>
          <ScrollView
            contentContainerStyle={cardStyles.imagePreviewContent}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          >
            <Image
              source={{ uri: service.imageSource }}
              style={{ width: width - 32, height: height * 0.78 }}
              resizeMode="contain"
            />
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

export default CardScreen;