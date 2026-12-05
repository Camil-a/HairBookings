import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { sizes } from '../../../constants/sizes';
import { UseThemes } from '../../../themes/useThemes';
import { ProfilStyles } from '../profilStyles';
import { MediaResponsive } from '../../../utilitys/mediaQuery/mediaResponsive';
import { FAMILY_MEMBERS, LOOKBOOK_IMAGES } from '../users/profil';



export default function UserProfileScreen() {
  const { colors, theme } = UseThemes();
  const { isTablet } = MediaResponsive();

  const avatarSize = isTablet ? 120 : 96;
  const familyAvatarSize = isTablet ? 80 : 64;
  const lookbookSize = isTablet ? 180 : 140;

  const handleBack = () => {
    console.log('Retour');
  };

  const handleCancelAppointment = () => {
    console.log('Annulation du rendez-vous');
  };

  return (

    <View
      style={[
        ProfilStyles.safeArea,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <StatusBar
        style={theme === 'dark' ? 'light' : 'dark'}
      />
      

      <ScrollView
        style={ProfilStyles.scrollView}
        contentContainerStyle={[
          ProfilStyles.container,
          {
            paddingHorizontal: isTablet ? 32 : 20,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={ProfilStyles.header}>
          <TouchableOpacity
            style={[
              ProfilStyles.backButton,
              {
                backgroundColor: colors.background,
              },
            ]}
            onPress={handleBack}
            activeOpacity={0.7}
          >
            <Ionicons
              name="chevron-back"
              size={sizes.iconMedium}
              color={colors.textPrimary}
            />
          </TouchableOpacity>

          <Text
            style={[
              ProfilStyles.headerTitle,
              {
                color: colors.textPrimary,
              },
            ]}
          >
            SHEFA
          </Text>

          <View style={ProfilStyles.placeholder} />
        </View>

        {/* PROFIL PRINCIPAL */}
        <View style={ProfilStyles.profileSection}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
            }}
            style={[
              ProfilStyles.avatar,
              {
                width: avatarSize,
                height: avatarSize,
                borderRadius: avatarSize / 2,
              },
            ]}
          />

          <Text
            style={[
              ProfilStyles.profileName,
              {
                color: colors.textPrimary,
              },
            ]}
          >
            Sarah M.
          </Text>

          <View style={ProfilStyles.locationRow}>
            <Ionicons
              name="location-outline"
              size={sizes.iconSmall}
              color={colors.textMuted}
            />

            <Text
              style={[
                ProfilStyles.locationText,
                {
                  color: colors.textSecondary,
                },
              ]}
            >
              Montréal, QC
            </Text>
          </View>

          <View
            style={[
              ProfilStyles.badgeContainer,
              {
                backgroundColor: colors.background,
              },
            ]}
          >
            <MaterialIcons
              name="verified"
              size={sizes.iconSmall}
              color={colors.secondary}
            />

            <Text
              style={[
                ProfilStyles.badgeText,
                {
                  color: colors.textSecondary,
                },
              ]}
            >
              Verified Family
            </Text>
          </View>
        </View>

        {/* FAMILY PROFILES */}
        <View style={ProfilStyles.sectionContainer}>
          <Text
            style={[
              ProfilStyles.sectionTitle,
              {
                color: colors.textPrimary,
              },
            ]}
          >
            Espace Familial / Family Profiles
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={ProfilStyles.horizontalContent}
          >
            {FAMILY_MEMBERS.map((member) => (
              <TouchableOpacity
                key={member.id}
                style={[
                  ProfilStyles.familyCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
                activeOpacity={0.8}
                onPress={() => {
                  console.log('Profil sélectionné:', member.id);
                }}
              >
                <Image
                  source={{ uri: member.image }}
                  style={[
                    ProfilStyles.familyAvatar,
                    {
                      width: familyAvatarSize,
                      height: familyAvatarSize,
                      borderRadius: familyAvatarSize / 2,
                    },
                  ]}
                />

                <Text
                  style={[
                    ProfilStyles.familyRole,
                    {
                      color: colors.textPrimary,
                    },
                  ]}
                >
                  {member.role}
                </Text>

                <Text
                  style={[
                    ProfilStyles.familyDetails,
                    {
                      color: colors.textSecondary,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {member.details}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* LOOKBOOK */}
        <View style={ProfilStyles.sectionContainer}>
          <Text
            style={[
              ProfilStyles.sectionTitle,
              {
                color: colors.textPrimary,
              },
            ]}
          >
            Lookbook / Saved ProfilStyles
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={ProfilStyles.horizontalContent}
          >
            {LOOKBOOK_IMAGES.map((image, index) => (
              <TouchableOpacity
                key={`${image}-${index}`}
                activeOpacity={0.8}
                onPress={() => {
                  console.log('Look sélectionné:', index);
                }}
              >
                <Image
                  source={{ uri: image }}
                  style={[
                    ProfilStyles.lookbookImage,
                    {
                      width: lookbookSize,
                      height: lookbookSize,
                    },
                  ]}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* RENDEZ-VOUS */}
        <View
          style={[
            ProfilStyles.appointmentCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={ProfilStyles.appointmentHeader}>
            <Text
              style={[
                ProfilStyles.appointmentTitle,
                {
                  color: colors.textPrimary,
                },
              ]}
            >
              Upcoming appointment
            </Text>

            <View
              style={[
                ProfilStyles.pinBadge,
                {
                  backgroundColor: colors.background,
                },
              ]}
            >
              <Text
                style={[
                  ProfilStyles.pinText,
                  {
                    color: colors.textSecondary,
                  },
                ]}
              >
                Code PIN: 4829
              </Text>
            </View>
          </View>

          <Text
            style={[
              ProfilStyles.appointmentName,
              {
                color: colors.textPrimary,
              },
            ]}
          >
            Sarah M.
          </Text>

          <Text
            style={[
              ProfilStyles.appointmentLocation,
              {
                color: colors.textSecondary,
              },
            ]}
          >
            Montréal, QC
          </Text>

          <View style={ProfilStyles.appointmentFooterInfo}>
            <Ionicons
              name="calendar-outline"
              size={sizes.iconSmall}
              color={colors.textMuted}
            />

            <Text
              style={[
                ProfilStyles.appointmentSubText,
                {
                  color: colors.textMuted,
                },
              ]}
            >
              Appointment
            </Text>

            <Ionicons
              name="navigate-outline"
              size={sizes.iconSmall}
              color={colors.textMuted}
            />

            <Text
              style={[
                ProfilStyles.appointmentSubText,
                {
                  color: colors.textMuted,
                },
              ]}
            >
              2.3 mi
            </Text>
          </View>

          <TouchableOpacity
            style={[
              ProfilStyles.actionButton,
              {
                backgroundColor: colors.primary,
              },
            ]}
            onPress={handleCancelAppointment}
            activeOpacity={0.8}
          >
            <Text style={ProfilStyles.actionButtonText}>
              Cancel Now
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
