// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   TouchableWithoutFeedback,
//   Keyboard,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Feather } from '@expo/vector-icons';
// import { LOGIN_TRANSLATIONS, Lang } from './loginTranslations';
// import { MediaResponsive } from '../../utilitys/mediaQuery/mediaResponsive';
// import { createLoginStyles } from './createLoginStyles';

// const LANGUAGES: Lang[] = ['de', 'fr', 'en'];

// export function Loginscreens() {

//   const responsive = MediaResponsive();
//   const loginStyles = createLoginStyles(responsive);

//   const [lang, setLang] = useState<Lang>('de');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');

//   const t = LOGIN_TRANSLATIONS[lang];

//   const handleToggleLang = () => {
//     const nextIndex = (LANGUAGES.indexOf(lang) + 1) % LANGUAGES.length;
//     setLang(LANGUAGES[nextIndex]);
//   };

//   const handleLogin = () => {
//     if (!email.trim() || !password.trim()) {
//       setError(t.errorEmpty);
//       return;
//     }
//     setError('');
//     console.log('Login:', { email, password });
//   };

//   return (
//     <SafeAreaView style={loginStyles.safeArea}>
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <KeyboardAvoidingView
//           style={loginStyles.container}
//           behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         >
//           {/* Sprachumschalter */}
//           <View style={loginStyles.topBar}>
//             <TouchableOpacity onPress={handleToggleLang} style={loginStyles.langBtn}>
//               <Text style={loginStyles.langBtnText}>{lang.toUpperCase()}</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Logo & Titel */}
//           <View style={loginStyles.logoBox}>
//             <Feather name="scissors" size={26} color="#FFFFFF" />
//           </View>
//           <Text style={loginStyles.title}>{t.title}</Text>
//           <Text style={loginStyles.subtitle}>{t.subtitle}</Text>

//           {/* E-Mail */}
//           <View style={loginStyles.fieldGroup}>
//             <Text style={loginStyles.label}>{t.emailLabel}</Text>
//             <View style={loginStyles.inputRow}>
//               <Feather name="mail" size={18} color="#94A3B8" style={loginStyles.inputIcon} />
//               <TextInput
//                 style={loginStyles.input}
//                 placeholder={t.emailPlaceholder}
//                 placeholderTextColor="#94A3B8"
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 value={email}
//                 onChangeText={(text) => {
//                   setEmail(text);
//                   if (error) setError('');
//                 }}
//               />
//             </View>
//           </View>

//           {/* Passwort */}
//           <View style={loginStyles.fieldGroup}>
//             <Text style={loginStyles.label}>{t.passwordLabel}</Text>
//             <View style={loginStyles.inputRow}>
//               <Feather name="lock" size={18} color="#94A3B8" style={loginStyles.inputIcon} />
//               <TextInput
//                 style={loginStyles.input}
//                 placeholder={t.passwordPlaceholder}
//                 placeholderTextColor="#94A3B8"
//                 secureTextEntry={!showPassword}
//                 value={password}
//                 onChangeText={(text) => {
//                   setPassword(text);
//                   if (error) setError('');
//                 }}
//               />
//               <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
//                 <Feather
//                   name={showPassword ? 'eye-off' : 'eye'}
//                   size={18}
//                   color="#94A3B8"
//                 />
//               </TouchableOpacity>
//             </View>
//           </View>

//           {/* Passwort vergessen */}
//           <TouchableOpacity
//             style={loginStyles.forgotBtn}
//             onPress={() => console.log('Navigate: Forgot Password')}
//           >
//             <Text style={loginStyles.forgotText}>{t.forgotPassword}</Text>
//           </TouchableOpacity>

//           {error !== '' && <Text style={loginStyles.errorText}>{error}</Text>}

//           {/* Login-Button */}
//           <TouchableOpacity style={loginStyles.primaryBtn} onPress={handleLogin}>
//             <Text style={loginStyles.primaryBtnText}>{t.loginButton}</Text>
//           </TouchableOpacity>

//           {/* Trenner */}
//           <View style={loginStyles.dividerRow}>
//             <View style={loginStyles.dividerLine} />
//             <Text style={loginStyles.dividerText}>{t.orDivider}</Text>
//             <View style={loginStyles.dividerLine} />
//           </View>

//           {/* Registrieren Link */}
//           <View style={loginStyles.footerRow}>
//             <Text style={loginStyles.footerText}>{t.noAccount}</Text>
//             <TouchableOpacity onPress={() => console.log('Navigate: Register')}>
//               <Text style={loginStyles.registerText}>{t.registerLink}</Text>
//             </TouchableOpacity>
//           </View>
//         </KeyboardAvoidingView>
//       </TouchableWithoutFeedback>
//     </SafeAreaView>
//   );


// }

// export default Loginscreens;




import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
;
import { LOGIN_TRANSLATIONS, Lang } from './loginTranslations';
import { MediaResponsive } from '../../utilitys/mediaQuery/mediaResponsive';
import { createLoginStyles } from './createLoginStyles';
import { Link, useRouter } from 'expo-router';
import AppInput from '../../utilitys/Input/AppInput';

const LANGUAGES: Lang[] = ['de', 'fr', 'en'];

export function Loginscreens() {
  const responsive = MediaResponsive();
  const styles = createLoginStyles(responsive);

  const [lang, setLang] = useState<Lang>('de');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const t = LOGIN_TRANSLATIONS[lang];

  const handleToggleLang = () => {
    const nextIndex = (LANGUAGES.indexOf(lang) + 1) % LANGUAGES.length;
    setLang(LANGUAGES[nextIndex]);
  };

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      setError(t.errorEmpty);
      return;
    }
    setError('');
    console.log('Login:', { email, password });
  };
  
  const router = useRouter();
   const handleReservePress = () => {
    handleLogin?.();
    router.push('../routes/ProfileRoute'); // ggf. an deinen Login-Pfad anpassen, z. B. '/auth/login'
  };


   const handleSignUpPress = () => {
    // router.push('/routes/SignUpRoute');
      router.push('/routes/SignUpRoute');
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

            {/* container */}
            <View style={styles.innerContainer}>

              {/* Language Toggle */}
              <View style={styles.topBar}>
                <TouchableOpacity onPress={handleToggleLang} style={styles.langBtn}>
                  <Text style={styles.langBtnText}>{lang.toUpperCase()}</Text>
                </TouchableOpacity>
              </View>
              
              {/* Logo */}
              <View style={styles.logoBox}>
                <Feather name="scissors" size={24} color="#FFFFFF" />
              </View>
             
              {/* Title and Subtitle */}
              <Text style={styles.title}>{t.title}</Text>
              <Text style={styles.subtitle}>{t.subtitle}</Text>

              {/* Email Input */}
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>{t.emailLabel}</Text>
                
                {/* Email Input */}
                <View style={styles.inputRow}>
                  <Feather name="mail" size={18} color="#94A3B8" style={styles.inputIcon} />
                  <TextInput
                  style={[
                      styles.input,
                      { outlineStyle: 'none' } as any, // entfernt den Browser-Focus-Rahmen im Web
                    ]}                    
                    placeholder={t.emailPlaceholder}
                    placeholderTextColor="#94A3B8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    textContentType="emailAddress"
                     editable={true}

                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      if (error) setError('');
                    }}
                  />
                </View>
    
             
              </View>
               
               {/* Password Input */}
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>{t.passwordLabel}</Text>
                <View style={styles.inputRow}>
                  <Feather name="lock" size={18} color="#94A3B8" style={styles.inputIcon} />
                  <TextInput
                  style={[
                      styles.input,
                      { outlineStyle: 'none' } as any, // entfernt den Browser-Focus-Rahmen im Web
                    ]}
                    placeholder={t.passwordPlaceholder}
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={!showPassword}
                    textContentType="password"
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      if (error) setError('');
                    }}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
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

              <TouchableOpacity
                style={styles.forgotBtn}
                onPress={() => console.log('Navigate: Forgot Password')}
              >
                <Text style={styles.forgotText}>{t.forgotPassword}</Text>
              </TouchableOpacity>

              {error !== '' && <Text style={styles.errorText}>{error}</Text>}

              <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
                <Text style={styles.primaryBtnText}>{t.loginButton}</Text>
              </TouchableOpacity>

                {/*footer  */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>{t.orDivider}</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.footerRow}>
                <Text style={styles.footerText}>{t.noAccount}</Text>
                <TouchableOpacity onPress={handleSignUpPress}>
                  <Text style={styles.registerText}>{t.registerLink}</Text>
                </TouchableOpacity>
              </View>
            </View>


          </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default Loginscreens;