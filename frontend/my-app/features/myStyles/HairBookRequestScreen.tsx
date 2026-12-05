import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { getCopyByLang, MAX_PHOTOS } from './myStyleData';
import { LabeledInput, SectionHeader } from './LabeledInput';
import { INITIAL_FORM_STATE } from './HairRequestForm';

type Language = 'fr' | 'de' | 'en';
type LocationOptionId = 'home' | 'hairdresser' | 'salon' | 'agreed';

interface HairRequestFormState {
  photos: string[];
  styleName: string;
  description: string;
  desiredLength: string;
  desiredColor: string;
  extraStyleInfo: string;
  minBudget: string;
  maxBudget: string;
  desiredDate: string;
  desiredTime: string;
  alternativeAvailability: string;
  locationType: LocationOptionId | null;
  cityOrPostalCode: string;
  hairType: string;
  otherNotes: string;
}

const LANGUAGES: Language[] = ['fr', 'de', 'en'];

export default function HairBookRequestScreen() {
  const [lang, setLang] = useState<Language>('fr');
  const [form, setForm] = useState<HairRequestFormState>(INITIAL_FORM_STATE);

  const copy = getCopyByLang(lang);

  const updateField = <K extends keyof HairRequestFormState>(
    field: K,
    value: HairRequestFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePickPhotos = async () => {
    const remainingSlots = MAX_PHOTOS - form.photos.length;
    if (remainingSlots <= 0) {
      Alert.alert(
        'Limite atteinte',
        `Vous pouvez ajouter jusqu'à ${MAX_PHOTOS} photos maximum.`
      );
      return;
    }

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Permission requise',
        "Veuillez autoriser l'accès à vos photos pour ajouter une inspiration."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: remainingSlots,
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      const selectedUris = result.assets.map((asset) => asset.uri);
      updateField('photos', [...form.photos, ...selectedUris].slice(0, MAX_PHOTOS));
    }
  };

  const handleRemovePhoto = (indexToRemove: number) => {
    updateField(
      'photos',
      form.photos.filter((_, index) => index !== indexToRemove)
    );
  };

  const handleSelectLocation = (id: LocationOptionId) => {
    updateField('locationType', form.locationType === id ? null : id);
  };

  const handleSubmit = () => {
    if (!form.description.trim()) {
      Alert.alert('Champ requis', 'Veuillez renseigner la description de votre coiffure.');
      return;
    }

    // Hier an Backend/API anbinden
    console.log('Demande HairBook publiée:', { lang, ...form });
    Alert.alert('Demande publiée', 'Votre demande sur mesure a bien été enregistrée.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.brandTitle}>{copy.brandTitle}</Text>
              <Text style={styles.brandSubtitle}>{copy.brandSubtitle}</Text>
            </View>

            <View style={styles.headerRight}>
              <View style={styles.langSwitch}>
                {LANGUAGES.map((code) => {
                  const active = lang === code;
                  return (
                    <TouchableOpacity
                      key={code}
                      onPress={() => setLang(code)}
                      style={[styles.langBtn, active && styles.langBtnActive]}
                      activeOpacity={0.75}
                    >
                      <Text style={[styles.langText, active && styles.langTextActive]}>
                        {code.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <TouchableOpacity
                accessibilityLabel="Profil utilisateur"
                style={styles.profileButton}
                activeOpacity={0.7}
              >
                <Ionicons name="person-outline" size={22} color="#1F2937" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          {/* 01 — Inspiration */}
          <SectionHeader title={copy.section01} />
          <Pressable
            onPress={handlePickPhotos}
            style={({ pressed }) => [
              styles.uploadBox,
              pressed && styles.uploadBoxPressed,
            ]}
          >
            <Ionicons name="images-outline" size={28} color="#C5A028" />
            <Text style={styles.uploadTitle}>{copy.uploadTitle}</Text>
            <Text style={styles.uploadSubtitle}>{copy.uploadSubtitle}</Text>
            <Text style={styles.uploadLimit}>
              {copy.uploadLimit} ({form.photos.length}/{MAX_PHOTOS})
            </Text>
          </Pressable>

          {form.photos.length > 0 && (
            <View style={styles.photoPreviewRow}>
              {form.photos.map((uri, index) => (
                <View key={`${uri}-${index}`} style={styles.photoThumbWrapper}>
                  <Image source={{ uri }} style={styles.photoThumb} />
                  <TouchableOpacity
                    onPress={() => handleRemovePhoto(index)}
                    style={styles.removePhotoBtn}
                    accessibilityLabel="Supprimer la photo"
                  >
                    <Ionicons name="close" size={14} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          <Text style={styles.helperText}>{copy.uploadHelper}</Text>

          {/* 02 — Description de la coiffure */}
          <SectionHeader title={copy.section02} />
          <LabeledInput
            label={copy.styleNameLabel}
            placeholder={copy.styleNamePlaceholder}
            value={form.styleName}
            onChangeText={(text:any) => updateField('styleName', text)}
          />
          <LabeledInput
            label={copy.descriptionLabel}
            placeholder={copy.descriptionPlaceholder}
            value={form.description}
            onChangeText={(text: any) => updateField('description', text)}
            multilineInput
          />
          <LabeledInput
            label={copy.lengthLabel}
            placeholder={copy.lengthPlaceholder}
            value={form.desiredLength}
            onChangeText={(text:any) => updateField('desiredLength', text)}
          />
          <LabeledInput
            label={copy.colorLabel}
            placeholder={copy.colorPlaceholder}
            value={form.desiredColor}
            onChangeText={(text:any) => updateField('desiredColor', text)}
          />
          <LabeledInput
            label={copy.extraInfoLabel}
            placeholder={copy.extraInfoPlaceholder}
            value={form.extraStyleInfo}
            onChangeText={(text:any) => updateField('extraStyleInfo', text)}
          />

          {/* 03 — Budget */}
          <SectionHeader title={copy.section03} />
          <LabeledInput
            label={copy.minBudgetLabel}
            placeholder={copy.minBudgetPlaceholder}
            value={form.minBudget}
            onChangeText={(text:any) => updateField('minBudget', text)}
            keyboardType="numeric"
          />
          <LabeledInput
            label={copy.maxBudgetLabel}
            placeholder={copy.maxBudgetPlaceholder}
            value={form.maxBudget}
            onChangeText={(text:any) => updateField('maxBudget', text)}
            keyboardType="numeric"
          />
          <Text style={styles.helperText}>{copy.budgetHelper}</Text>

          {/* 04 — Date et disponibilité */}
          <SectionHeader title={copy.section04} />
          <LabeledInput
            label={copy.dateLabel}
            placeholder={copy.datePlaceholder}
            value={form.desiredDate}
            onChangeText={(text:any) => updateField('desiredDate', text)}
          />
          <LabeledInput
            label={copy.timeLabel}
            placeholder={copy.timePlaceholder}
            value={form.desiredTime}
            onChangeText={(text:any) => updateField('desiredTime', text)}
          />
          <LabeledInput
            label={copy.altAvailabilityLabel}
            placeholder={copy.altAvailabilityPlaceholder}
            value={form.alternativeAvailability}
            onChangeText={(text:any) => updateField('alternativeAvailability', text)}
          />

          {/* 05 — Lieu de rendez-vous */}
          <SectionHeader title={copy.section05} />
          <View style={styles.locationList}>
            {copy.locations.map((option:any) => {
              const optionId = option.id as LocationOptionId;
              const selected = form.locationType === optionId;
              return (
                <TouchableOpacity
                  key={option.id}
                  onPress={() => handleSelectLocation(optionId)}
                  style={[
                    styles.locationItem,
                    selected && styles.locationItemSelected,
                  ]}
                  activeOpacity={0.75}
                >
                  <Ionicons
                    name={option.icon}
                    size={18}
                    color={selected ? '#9A7B16' : '#374151'}
                  />
                  <Text
                    style={[
                      styles.locationLabel,
                      selected && styles.locationLabelSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <LabeledInput
            label={copy.cityLabel}
            placeholder={copy.cityPlaceholder}
            value={form.cityOrPostalCode}
            onChangeText={(text) => updateField('cityOrPostalCode', text)}
          />

          {/* 06 — Informations complémentaires */}
          <SectionHeader title={copy.section06} />
          <LabeledInput
            label={copy.hairTypeLabel}
            placeholder={copy.hairTypePlaceholder}
            value={form.hairType}
            onChangeText={(text:any) => updateField('hairType', text)}
          />
          <LabeledInput
            label={copy.otherNotesLabel}
            placeholder={copy.otherNotesPlaceholder}
            value={form.otherNotes}
            onChangeText={(text:any) => updateField('otherNotes', text)}
          />

          {/* Submit */}
          <TouchableOpacity
            onPress={handleSubmit}
            style={styles.submitButton}
            activeOpacity={0.85}
          >
            <Text style={styles.submitButtonText}>{copy.submitButton}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  langSwitch: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
  },
  langBtn: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    backgroundColor: '#FFFFFF',
  },
  langBtnActive: {
    backgroundColor: '#C5A028',
  },
  langText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#374151',
  },
  langTextActive: {
    color: '#FFFFFF',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  brandSubtitle: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#6B7280',
    marginTop: 2,
  },
  profileButton: {
    padding: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  uploadBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C5A028',
    borderRadius: 12,
    backgroundColor: '#FFFDF7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 22,
    paddingHorizontal: 16,
  },
  uploadBoxPressed: {
    opacity: 0.8,
  },
  uploadTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginTop: 8,
  },
  uploadSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
  },
  uploadLimit: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 6,
  },
  photoPreviewRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  photoThumbWrapper: {
    position: 'relative',
  },
  photoThumb: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  removePhotoBtn: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helperText: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 4,
  },
  locationList: {
    gap: 8,
    marginBottom: 14,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  locationItemSelected: {
    borderColor: '#C5A028',
    backgroundColor: '#FFFBEB',
  },
  locationLabel: {
    fontSize: 13,
    color: '#1F2937',
  },
  locationLabelSelected: {
    fontWeight: '600',
    color: '#9A7B16',
  },
  submitButton: {
    marginTop: 16,
    backgroundColor: '#C5A028',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});