import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
  Switch,
  Alert,
  useWindowDimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons, MaterialIcons, Feather, Octicons } from '@expo/vector-icons';
import { HairstylistStyles } from '../styles/hairstylistStyles';
import colors from '../../../../../themes/colors';
import { ProfileHeaderScreen } from '../../../../../utilitys/ProfilHeader/profilHeaderScreen';
import { Profils } from '../../../../../utilitys/ProfilHeader/users/profile';
import { router } from 'expo-router';
import { sizes } from '../../../../../constants/sizes';
import { spacing } from '../../../../../constants/spacing';
import { CalendarRenderScreen } from '../../../../calender/screen/CalendarRenderScreen';



export default function HairstylistScreen() {
  const { width } = useWindowDimensions();

  //
  const profilName : string='Carole'
  const ProfilEmail : string ="caroleqgmai.com"
  const verify : string="Verify";
  const imageSource : string= 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300';
  
 const profile: Profils={
    imageSource:imageSource,
    name:profilName,
    email:ProfilEmail,
    verify:verify
}
 const configTitel='Configuration'

  // Détection des types d'écrans
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isWeb = width >= 1024;

  // Navigation mobile ('settings' ou 'calendar')
  const [currentScreen, setCurrentScreen] = useState<'settings' | 'calendar'>('settings');

  // États applicatifs
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 2, 3, 24]);

  const daysInJan = Array.from({ length: 31 }, (_, i) => i + 1);

  const toggleDayAvailability = (day: number) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter((d) => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  // ==========================================
  // BLOC 1 : PROFIL & SÉCURITÉ
  // ==========================================
  const renderProfileHeader = () => (
 <ProfileHeaderScreen
   profilWidth={0}
   profilHeight={0}
   service={profile}
  />

  );

  const renderProBanner = () => (
    <TouchableOpacity
      style={HairstylistStyles.proBanner}
      onPress={() => setCurrentScreen('calendar')}
      activeOpacity={0.8}
    >
      <Text style={HairstylistStyles.proBannerTitle}>👑 ESPACE PRO / COIFFEUR</Text>
      <Text style={HairstylistStyles.proBannerSubtitle}>
        Cochez vos jours libres (ils s'afficheront en vert)
      </Text>
    </TouchableOpacity>
  );

  const renderAccountMenu = () => (
    <View style={HairstylistStyles.sectionContainer}>
      <Text style={HairstylistStyles.sectionHeader}>INFORMATIONS PERSONNELLES</Text>
      
      <TouchableOpacity style={HairstylistStyles.row}>
        <View style={HairstylistStyles.rowLeft}>
          <MaterialIcons name="person-outline" size={20} color={colors.primary} style={HairstylistStyles.rowIcon} />
          <View>
            <Text style={HairstylistStyles.rowTitle}>Informations Personnelles</Text>
            <Text style={HairstylistStyles.rowSubtitle}>Nom, téléphone, adresse de résidence</Text>
          </View>
        </View>
        <MaterialIcons name="chevron-right" size={22} color={colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={HairstylistStyles.row}>
        <View style={HairstylistStyles.rowLeft}>
          <MaterialCommunityIcons name="hair-dryer-outline" size={20} color={colors.primary} style={HairstylistStyles.rowIcon} />
          <View>
            <Text style={HairstylistStyles.rowTitle}>Fiche Capillaire Privée</Text>
            <Text style={HairstylistStyles.rowSubtitle}>Type de cheveux (4C, 3A...), sensibilité</Text>
          </View>
        </View>
        <MaterialIcons name="chevron-right" size={22} color={colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={HairstylistStyles.row} onPress={() => setCurrentScreen('calendar')}>
        <View style={HairstylistStyles.rowLeft}>
          <MaterialCommunityIcons name="calendar-month-outline" size={20} color={colors.primary} style={HairstylistStyles.rowIcon} />
          <View>
            <Text style={HairstylistStyles.rowTitle}>Mes Disponibilités & RDV</Text>
            <Text style={HairstylistStyles.rowSubtitle}>Gérer l'agenda et les créneaux</Text>
          </View>
        </View>
        <MaterialIcons name="chevron-right" size={22} color={colors.textSecondary} />
      </TouchableOpacity>

      <Text style={[HairstylistStyles.sectionHeader, { marginTop: 20 }]}>PAIEMENTS & SÉQUESTRE</Text>

      <TouchableOpacity style={HairstylistStyles.row}>
        <View style={HairstylistStyles.rowLeft}>
          <MaterialCommunityIcons name="credit-card-outline" size={20} color={colors.primary} style={HairstylistStyles.rowIcon} />
          <View>
            <Text style={HairstylistStyles.rowTitle}>Moyens de Paiement</Text>
            <Text style={HairstylistStyles.rowSubtitle}>Comptes associés et Stripe</Text>
          </View>
        </View>
        <MaterialIcons name="chevron-right" size={22} color={colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={HairstylistStyles.row}>
        <View style={HairstylistStyles.rowLeft}>
          <MaterialCommunityIcons name="receipt-outline" size={20} color={colors.primary} style={HairstylistStyles.rowIcon} />
          <View>
            <Text style={HairstylistStyles.rowTitle}>Reçus & Factures</Text>
            <Text style={HairstylistStyles.rowSubtitle}>Télécharger vos reçus avec TPS/TVQ</Text>
          </View>
        </View>
        <MaterialIcons name="chevron-right" size={22} color={colors.textSecondary} />
      </TouchableOpacity>

      <View style={HairstylistStyles.row}>
        <View style={HairstylistStyles.rowLeft}>
          <Feather name="bell" size={18} color={colors.primary} style={HairstylistStyles.rowIcon} />
          <View>
            <Text style={HairstylistStyles.rowTitle}>Notifications Push</Text>
            <Text style={HairstylistStyles.rowSubtitle}>Rappels des rendez-vous par SMS</Text>
          </View>
        </View>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: '#CBD5E0', true: colors.primary }}
          thumbColor={colors.white}
        />
      </View>

      <TouchableOpacity style={HairstylistStyles.logoutButton}>
        <Text style={HairstylistStyles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );

  // ==========================================
  // BLOC 2 : CALENDRIER & CRÉNEAUX
  // ==========================================
  const renderCalendar = () => (<CalendarRenderScreen/> );

  // ==========================================
  // BLOC 3 : COMPTE SÉQUESTRATION & REVENUS (TABLET/WEB)
  // ==========================================
  const renderFinanceWidget = () => (
    <View style={HairstylistStyles.financeCard}>
      <Text style={HairstylistStyles.cardHeaderTitle}>Compte Séquestre Shefa</Text>
      <Text style={HairstylistStyles.cardHeaderSubtitle}>Revenus retenus jusqu'à confirmation du service</Text>
      
      <View style={HairstylistStyles.revenueBox}>
        <Text style={HairstylistStyles.revenueLabel}>Revenus Estimés :</Text>
        <Text style={HairstylistStyles.revenueAmount}>3 55,15 US$</Text>
      </View>

      <Text style={[HairstylistStyles.sectionHeader, { marginTop: 20 }]}>DISPONIBILITÉS DU SEMAINE</Text>
      <View style={HairstylistStyles.weeklyPillsRow}>
        {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((day, i) => (
          <View key={i} style={HairstylistStyles.weeklyPillCol}>
            <Text style={HairstylistStyles.weeklyPillLabel}>{day}</Text>
            <View style={HairstylistStyles.weeklyPillBar} />
          </View>
        ))}
      </View>
    </View>
  );

  // ==========================================
  // LAYOUT RENDER (RESPONSIVE CONFIGURATION)
  // ==========================================
  return (
    <SafeAreaView style={HairstylistStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {/* DESKTOP / LARGE WEB SCREEN (3 Colonnes) */}
      {isWeb && (
        <View style={HairstylistStyles.webContainer}>
          {/* Side Menu */}
          <View style={HairstylistStyles.webSidebar}>

            <TouchableOpacity
  onPress={() => router.back()}
  style={{ padding: spacing.xSmall }}
>
  <MaterialCommunityIcons
    name="home"
    size={sizes.iconMedium}
    color={colors.black}
  />
</TouchableOpacity>
            { renderProfileHeader() }
             {renderProBanner()}
       
         {/* Setting und configuration */}
         <ScrollView style={HairstylistStyles.webMiddleCol} showsVerticalScrollIndicator={false}>
            {renderAccountMenu()}
          </ScrollView>
          </View>

          {/* Right Section */}
          <ScrollView style={HairstylistStyles.webRightCol} showsVerticalScrollIndicator={false}>
            {renderCalendar()}
            {renderFinanceWidget()}
          </ScrollView>
        </View>
      )}


      {/* TABLET / LANDSCAPE SCREEN (2 Colonnes) */}
      {isTablet && (
        <ScrollView style={HairstylistStyles.tabletContainer} showsVerticalScrollIndicator={false}>
          <Text style={HairstylistStyles.pageTitle}>Profil & Espace Coiffeuse</Text>
          <View style={HairstylistStyles.tabletRow}>
            <View style={HairstylistStyles.tabletColumn}>
              {renderProfileHeader()}
              {renderProBanner()}
              {renderAccountMenu()}
            </View>
            <View style={HairstylistStyles.tabletColumn}>
              {renderCalendar()}
              {renderFinanceWidget()}
            </View>
          </View>
        </ScrollView>
      )}

      {/* ANDROID / SMARTPHONE SCREEN (Single Column with Navigation) */}
      {isMobile && (
        <View style={HairstylistStyles.mobileContainer}>
          <ScrollView contentContainerStyle={HairstylistStyles.mobileScrollContent} showsVerticalScrollIndicator={false}>
            <Text style={HairstylistStyles.pageTitle}>Profil</Text>
            {currentScreen === 'settings' ? (
              <>
                {renderProfileHeader()}
                {renderProBanner()}
                {renderAccountMenu()}
              </>
            ) : (
              renderCalendar()
            )}
          </ScrollView>

          {/* Bottom Bar Mobile */}
          <View style={HairstylistStyles.bottomNav}>
            <TouchableOpacity style={HairstylistStyles.navItem}>
              <Octicons name="home" size={22} color={colors.textSecondary} />
              <Text style={HairstylistStyles.navText}>Jobfeed</Text>
            </TouchableOpacity>
            <TouchableOpacity style={HairstylistStyles.navItem}>
              <MaterialCommunityIcons name="text-box-multiple-outline" size={22} color={colors.textSecondary} />
              <Text style={HairstylistStyles.navText}>Aufgaben</Text>
            </TouchableOpacity>
            <TouchableOpacity style={HairstylistStyles.navItem}>
              <MaterialCommunityIcons name="briefcase-check-outline" size={22} color={colors.textSecondary} />
              <Text style={HairstylistStyles.navText}>Meine Jobs</Text>
            </TouchableOpacity>
            <TouchableOpacity style={HairstylistStyles.navItem} onPress={() => setCurrentScreen('settings')}>
              <MaterialCommunityIcons name="account" size={22} color={colors.primary} />
              <Text style={[HairstylistStyles.navText, { color: colors.primary, fontWeight: 'bold' }]}>Profil</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
