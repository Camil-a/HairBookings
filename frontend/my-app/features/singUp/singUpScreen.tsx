import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type Lang = 'de' | 'en' | 'fr';

const LANGS: Lang[] = ['de', 'en', 'fr'];

const TRANSLATIONS: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    signUpButton: string;
    orDivider: string;
    hasAccount: string;
    loginLink: string;
    errEmpty: string;
    errEmail: string;
    errPassword: string;
  }
> = {
  de: {
    title: 'Konto erstellen',
    subtitle: 'Registriere dich, um deine Termine zu verwalten',
    nameLabel: 'Name',
    namePlaceholder: 'Max Mustermann',
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'name@beispiel.de',
    passwordLabel: 'Passwort',
    passwordPlaceholder: 'Mind. 6 Zeichen',
    signUpButton: 'Registrieren',
    orDivider: 'oder',
    hasAccount: 'Schon ein Konto?',
    loginLink: 'Anmelden',
    errEmpty: 'Bitte fülle alle Felder aus.',
    errEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    errPassword: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
  },
  en: {
    title: 'Create account',
    subtitle: 'Sign up to manage your appointments',
    nameLabel: 'Name',
    namePlaceholder: 'Jane Doe',
    emailLabel: 'Email address',
    emailPlaceholder: 'name@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Min. 6 characters',
    signUpButton: 'Sign up',
    orDivider: 'or',
    hasAccount: 'Already have an account?',
    loginLink: 'Sign in',
    errEmpty: 'Please fill in all fields.',
    errEmail: 'Please enter a valid email address.',
    errPassword: 'Password must be at least 6 characters long.',
  },
  fr: {
    title: 'Créer un compte',
    subtitle: 'Inscrivez-vous pour gérer vos rendez-vous',
    nameLabel: 'Nom',
    namePlaceholder: 'Jean Dupont',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'nom@exemple.fr',
    passwordLabel: 'Mot de passe',
    passwordPlaceholder: 'Min. 6 caractères',
    signUpButton: "S'inscrire",
    orDivider: 'ou',
    hasAccount: 'Vous avez déjà un compte ?',
    loginLink: 'Se connecter',
    errEmpty: 'Veuillez remplir tous les champs.',
    errEmail: 'Veuillez saisir une adresse e-mail valide.',
    errPassword: 'Le mot de passe doit contenir au moins 6 caractères.',
  },
};

export default function SignUpScreen() {
  const [lang, setLang] = useState<Lang>('de');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const t = TRANSLATIONS[lang];

  const handleCycleLang = () => {
    const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
    setLang(next);
  };

  const clearError = () => {
    if (error) setError('');
  };

  const handleSignUp = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      setError(t.errEmpty);
      return;
    }
    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setError(t.errEmail);
      return;
    }
    if (password.length < 6) {
      setError(t.errPassword);
      return;
    }

    setError('');
    console.log('SignUp submit:', { lang, name: trimmedName, email: trimmedEmail });
  };


    const router = useRouter();
  
    const handleReservePress = () => {
      router.push('/routes/LoginRoute'); // ggf. an deinen Login-Pfad anpassen, z. B. '/auth/login'
    };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.innerContainer}>
            {/* Language Switcher (DE -> EN -> FR) */}
            <View style={styles.topBar}>
              <TouchableOpacity onPress={handleCycleLang} style={styles.langBtn}>
                <Text style={styles.langBtnText}>{lang.toUpperCase()}</Text>
              </TouchableOpacity>
            </View>

            {/* Logo */}
            <View style={styles.logoBox}>
              <Feather name="scissors" size={24} color="#FFFFFF" />
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>{t.title}</Text>
            <Text style={styles.subtitle}>{t.subtitle}</Text>

            {/* Name */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.nameLabel}</Text>
              <View style={styles.inputRow}>
                <Feather name="user" size={18} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { outlineStyle: 'none' } as any]}
                  placeholder={t.namePlaceholder}
                  placeholderTextColor="#94A3B8"
                  autoCapitalize="words"
                  textContentType="name"
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    clearError();
                  }}
                />
              </View>
            </View>

            {/* Email */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.emailLabel}</Text>
              <View style={styles.inputRow}>
                <Feather name="mail" size={18} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { outlineStyle: 'none' } as any]}
                  placeholder={t.emailPlaceholder}
                  placeholderTextColor="#94A3B8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="emailAddress"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    clearError();
                  }}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.passwordLabel}</Text>
              <View style={styles.inputRow}>
                <Feather name="lock" size={18} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { outlineStyle: 'none' } as any]}
                  placeholder={t.passwordPlaceholder}
                  placeholderTextColor="#94A3B8"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="newPassword"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    clearError();
                  }}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Feather
                    name={showPassword ? 'eye-off' : 'eye'}
                    size={18}
                    color="#94A3B8"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {error !== '' && <Text style={styles.errorText}>{error}</Text>}

            {/* Submit */}
            <TouchableOpacity style={styles.primaryBtn} onPress={handleSignUp}>
              <Text style={styles.primaryBtnText}>{t.signUpButton}</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{t.orDivider}</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Footer */}
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>{t.hasAccount} </Text>
              <TouchableOpacity onPress={() => handleReservePress()}>
                <Text style={styles.loginLink}>{t.loginLink}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  innerContainer: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  langBtn: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  langBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#0B1120',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 24,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14,
    height: 52,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    height: '100%',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: '#0B1120',
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 13,
    color: '#94A3B8',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  footerText: {
    fontSize: 14,
    color: '#64748B',
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0284C7',
  },
});