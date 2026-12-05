import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext'; // Pfad ggf. anpassen
import { profileStyles } from './profileStyles';
import { PROFILE_TRANSLATIONS } from './profileTranslations';

type ItemKey = keyof typeof PROFILE_TRANSLATIONS.fr.items;

type MenuItem = {
  key: ItemKey;
  icon: React.ComponentProps<typeof Feather>['name'];
  route: string;
};

const MENU_ITEMS: MenuItem[] = [
  { key: 'personalInfo', icon: 'user', route: '/personal-info' },
  { key: 'addresses', icon: 'map-pin', route: '/addresses' },
  { key: 'favorites', icon: 'heart', route: '/favorites' },
  { key: 'appointments', icon: 'calendar', route: '/appointments' },
  { key: 'wunschstyle', icon: 'star', route: '/my-style' },
  { key: 'payments', icon: 'credit-card', route: '/payments' },
  { key: 'rewards', icon: 'gift', route: '/rewards' },
  { key: 'notifications', icon: 'bell', route: '/notifications' },
  { key: 'security', icon: 'shield', route: '/security' },
  { key: 'support', icon: 'help-circle', route: '/support' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { lang } = useLanguage();
  const t = PROFILE_TRANSLATIONS[lang];

  const handleLogout = () => {
    Alert.alert(t.logoutTitle, t.logoutMessage, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.logout,
        style: 'destructive',
        onPress: () => router.replace('/login'),
      },
    ]);
  };

  return (
    <SafeAreaView style={profileStyles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={profileStyles.content}>
        {/* Header */}
        <View style={profileStyles.header}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
            }}
            style={profileStyles.avatar}
          />
          <View style={profileStyles.userInfo}>
            <Text style={profileStyles.name}>{t.name}</Text>
            <Text style={profileStyles.email}>client@email.com</Text>
            <Text style={profileStyles.status}>{t.status}</Text>
          </View>
          <TouchableOpacity
            style={profileStyles.editBtn}
            onPress={() => router.push('/personal-info')}
          >
            <Feather name="edit-2" size={18} color="#1E293B" />
          </TouchableOpacity>
        </View>

        <View style={profileStyles.divider} />

        {/* Menü-Einträge */}
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={profileStyles.row}
            onPress={() => router.push(item.route as never)}
          >
            <Feather name={item.icon} size={20} color="#1E293B" style={profileStyles.rowIcon} />
            <View style={profileStyles.rowText}>
              <Text style={profileStyles.rowTitle}>{t.items[item.key].title}</Text>
              <Text style={profileStyles.rowSubtitle}>{t.items[item.key].subtitle}</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#334155" />
          </TouchableOpacity>
        ))}

        <View style={profileStyles.divider} />

        {/* Abmelden */}
        <TouchableOpacity style={profileStyles.logoutRow} onPress={handleLogout}>
          <Feather name="log-out" size={18} color="#EF4444" style={profileStyles.rowIcon} />
          <Text style={profileStyles.logoutText}>{t.logout}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}