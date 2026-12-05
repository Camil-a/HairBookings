
import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MediaResponsive } from '../../../utilitys/mediaQuery/mediaResponsive';
import { createCalendarStyles } from './calenderStyles';
import { CALENDAR_TRANSLATIONS, Lang } from '../services/calender_translators';

type IconProps = React.ComponentProps<typeof Text> & {
  symbol: string;
  size?: number;
  color?: string;
};

type IconComponentProps = Omit<IconProps, 'symbol'>;

const Icon = ({ symbol, size = 18, color = '#94a3b8', style }: IconProps) => (
  <Text style={[{ fontSize: size, color, lineHeight: size, textAlign: 'center' }, style]}>
    {symbol}
  </Text>
);

const Calendar = (props: IconComponentProps) => <Icon symbol="▦" size={16} {...props} />;
const Clock = (props: IconComponentProps) => <Icon symbol="◷" size={16} {...props} />;
const Plus = (props: IconComponentProps) => <Icon symbol="+" size={18} color="white" {...props} />;
const Trash2 = (props: IconComponentProps) => <Icon symbol="⌫" size={18} {...props} />;
const Check = (props: IconComponentProps) => <Icon symbol="✓" color="white" {...props} />;
const X = (props: IconComponentProps) => <Icon symbol="×" {...props} />;

const TIME_SLOTS = ['07:00', '08:00', '09:00', '10:30', '13:00', '15:00', '17:00'];

type Appointment = {
  id: string;
  date: string;
  time: string;
};

function getIsoDate(dateObj: Date) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatLocalizedDate(isoDate: string, locale: string) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  if (isNaN(dateObj.getTime())) return isoDate;

  return dateObj.toLocaleDateString(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function timeStringToDate(timeStr: string) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

const formatTime = (date: Date, locale: string) =>
  date.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

export function CalendarRenderScreen() {
  const [lang, setLang] = useState<Lang>('de');
  const t = CALENDAR_TRANSLATIONS[lang];

  const today = new Date();
  const [selectedDateObj, setSelectedDateObj] = useState(today);
  const [dateIso, setDateIso] = useState(getIsoDate(today));
  const [time, setTime] = useState('');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [confirmed, setConfirmed] = useState(false);

  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<'date' | 'time'>('date');

  const responsive = MediaResponsive();
  const calendarStyles = createCalendarStyles(responsive);


const LANGUAGES: Lang[] = ['de', 'fr', 'en'];

const handleToggleLang = () => {
  const nextIndex = (LANGUAGES.indexOf(lang) + 1) % LANGUAGES.length;
  setLang(LANGUAGES[nextIndex]);
};

  const quickDays = [
    { label: t.today, value: getIsoDate(today) },
    {
      label: t.tomorrow,
      value: getIsoDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)),
    },
    {
      label: t.dayAfterTomorrow,
      value: getIsoDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2)),
    },
  ];

  const isDuplicate = appointments.some((item) => item.date === dateIso && item.time === time);

  const onPickerChange = (event: DateTimePickerEvent, selectedValue?: Date) => {
    setShowPicker(Platform.OS === 'ios');

    if (event.type === 'set' && selectedValue) {
      if (pickerMode === 'date') {
        setDateIso(getIsoDate(selectedValue));
        setSelectedDateObj(selectedValue);
      } else {
        setTime(formatTime(selectedValue, t.locale));
      }
      setConfirmed(false);
    }
  };

  const handleQuickDaySelect = (isoString: string) => {
    setDateIso(isoString);
    const [y, m, d] = isoString.split('-').map(Number);
    setSelectedDateObj(new Date(y, m - 1, d));
    setConfirmed(false);
  };

  const handleAdd = () => {
    if (!dateIso || !time || isDuplicate) return;

    const newAppointment = { id: `${dateIso}-${time}`, date: dateIso, time };
    const updated = [...appointments, newAppointment].sort((a, b) =>
      `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
    );

    setAppointments(updated);
    setTime('');
    setConfirmed(false);
  };

  const handleRemove = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
    setConfirmed(false);
  };

  const canAdd = Boolean(dateIso && time && !isDuplicate);

  return (
    <SafeAreaView style={calendarStyles.safeArea} edges={['top']}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={calendarStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={calendarStyles.container}>
            <View style={calendarStyles.card}>

              {/* Kopfbereich + Sprachumschalter */}
              <View style={[calendarStyles.header]}>
                
                <View style={calendarStyles.haupttitel}>

                  {/* Überschrift und Untertitel */}
                  <Text style={calendarStyles.title}>{t.title}</Text>

                  <Text style={calendarStyles.subtitle}>{t.subtitle}</Text>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    const currentIndex = LANGUAGES.indexOf(lang);
                    const nextIndex = (currentIndex + 1) % LANGUAGES.length;
                    setLang(LANGUAGES[nextIndex]);
                  }}
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 8,
                    backgroundColor: '#F1F5F9',
                  }}
                >
                  <Text style={{ fontSize: 12, fontWeight: '700', color: '#0F172A' }}>
                    {lang.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Formular-Bereich */}
              <View style={calendarStyles.formSpace}>
                {/* SCHRITT 1: Datum wählen */}
                <View style={calendarStyles.section}>
                  <Text style={calendarStyles.label}>{t.step1}</Text>

                  <View style={calendarStyles.quickDaysGrid}>
                    {quickDays.map((day) => {
                      const active = dateIso === day.value;
                      return (
                        <TouchableOpacity
                          key={day.label}
                          style={[calendarStyles.quickDayBtn, active && calendarStyles.quickDayBtnActive]}
                          onPress={() => handleQuickDaySelect(day.value)}
                        >
                          <Text style={[calendarStyles.quickDayText, active && calendarStyles.quickDayTextActive]}>
                            {day.label}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <TouchableOpacity
                    style={calendarStyles.inputContainer}
                    onPress={() => {
                      if (Platform.OS !== 'web') {
                        setPickerMode('date');
                        setShowPicker(true);
                      }
                    }}
                  >
                    <Calendar size={16} />
                    {Platform.OS === 'web' ? (
                      
                      <input
                        type="date"
                        value={dateIso}
                        min={getIsoDate(new Date())}
                        onChange={(event) => {
                          setDateIso(event.target.value);
                          setConfirmed(false);
                        }}
                        style={calendarStyles.datestyle}
                      />
                    ) : (
                      <Text style={calendarStyles.inputText}>
                        {formatLocalizedDate(dateIso, t.locale)}
                      </Text>
                    )}
                  </TouchableOpacity>
                </View>

                {/* SCHRITT 2: Uhrzeit wählen */}
                <View style={calendarStyles.section}>
                  <Text style={calendarStyles.label}>{t.step2}</Text>

                  <View style={calendarStyles.timeSlotsGrid}>
                    {TIME_SLOTS.map((slot) => {
                      const active = time === slot;
                      const alreadyAdded = appointments.some(
                        (item) => item.date === dateIso && item.time === slot
                      );

                      return (
                        <TouchableOpacity
                          key={slot}
                          disabled={alreadyAdded}
                          style={[
                            calendarStyles.slotBtn,
                            alreadyAdded && calendarStyles.slotBtnDisabled,
                            active && calendarStyles.slotBtnActive,
                          ]}
                          onPress={() => {
                            setTime(slot);
                            setConfirmed(false);
                          }}
                        >
                          <Text
                            style={[
                              calendarStyles.slotText,
                              alreadyAdded && calendarStyles.slotTextDisabled,
                              active && calendarStyles.slotTextActive,
                            ]}
                          >
                            {slot}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <View style={[calendarStyles.inputContainer, calendarStyles.timeInput]}>
                    <TouchableOpacity
                      style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
                      onPress={() => {
                        if (Platform.OS !== 'web') {
                          setPickerMode('time');
                          setShowPicker(true);
                        }
                      }}
                    >
                      <Clock style={calendarStyles.inputIcon} />

                      {Platform.OS === 'web' ? (
                        <input
                          type="time"
                          value={time}
                          onChange={(event) => {
                            setTime(event.target.value);
                            setConfirmed(false);
                          }}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            border: 'none',
                            background: 'transparent',
                            fontSize: 16,
                            color: time ? '#1e293b' : '#94a3b8',
                            outline: 'none',
                          }}
                        />
                      ) : (
                        <Text style={[calendarStyles.inputText, !time && { color: '#94a3b8' }]}>
                          {time ? `${time} ${t.oclock}` : t.customTimePlaceholder}
                        </Text>
                      )}
                    </TouchableOpacity>

                    {time !== '' && (
                      <TouchableOpacity
                        onPress={() => {
                          setTime('');
                          setConfirmed(false);
                        }}
                        style={calendarStyles.clearTime}
                      >
                        <X size={16} color="#94a3b8" />
                      </TouchableOpacity>
                    )}
                  </View>

                  {showPicker && Platform.OS !== 'web' && (
                    <DateTimePicker
                      value={
                        pickerMode === 'time'
                          ? time
                            ? timeStringToDate(time)
                            : new Date()
                          : selectedDateObj
                      }
                      mode={pickerMode}
                      is24Hour
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      minimumDate={pickerMode === 'date' ? today : undefined}
                      onChange={onPickerChange}
                    />
                  )}

                  {isDuplicate && (
                    <Text style={calendarStyles.duplicateText}>{t.duplicateError}</Text>
                  )}

                  <TouchableOpacity
                    style={[calendarStyles.addBtn, !canAdd && calendarStyles.addBtnDisabled]}
                    onPress={handleAdd}
                    disabled={!canAdd}
                  >
                    <Plus />
                    <Text style={calendarStyles.addBtnText}>{t.addAppointment}</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* SCHRITT 3: Ihre Auswahl */}
              <View style={calendarStyles.selectionSection}>
                <Text style={calendarStyles.label}>
                  {t.step3} ({appointments.length})
                </Text>

                {appointments.length === 0 ? (
                  <View style={calendarStyles.emptySelection}>
                    <Text style={calendarStyles.emptySelectionText}>{t.emptySelection}</Text>
                  </View>
                ) : (
                  <View>
                    <View style={calendarStyles.appointmentList}>
                      {appointments.map((item) => (
                        <View key={item.id} style={calendarStyles.appointmentItem}>
                          <View>
                            <Text style={calendarStyles.appDate}>
                              {formatLocalizedDate(item.date, t.locale)}
                            </Text>
                            <Text style={calendarStyles.appTime}>
                              {item.time} {t.oclock}
                            </Text>
                          </View>
                          <TouchableOpacity
                            style={calendarStyles.removeBtn}
                            onPress={() => handleRemove(item.id)}
                            accessibilityLabel={t.removeLabel}
                          >
                            <Trash2 size={18} color="#94a3b8" />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </View>

                    <TouchableOpacity
                      style={calendarStyles.confirmBtn}
                      onPress={() => setConfirmed(true)}
                    >
                      <Check size={20} color="white" />
                      <Text style={calendarStyles.confirmBtnText}>{t.confirmAppointments}</Text>
                    </TouchableOpacity>

                    {confirmed && (
                      <Text style={calendarStyles.confirmationText}>
                        {appointments.length === 1
                          ? t.confirmedSingle
                          : t.confirmedMultiple(appointments.length)}
                      </Text>
                    )}
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

export default CalendarRenderScreen;