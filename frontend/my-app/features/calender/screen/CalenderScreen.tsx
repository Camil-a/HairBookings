import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Calendar } from 'react-native-calendars';

const COLORS = {
  selectedDay: '#000000',
  availableDay: '#4CAF50',
  unavailableDay: '#D32F2F',
  text: '#FFFFFF',
};

export default function CalendarScreen() {
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const times = [
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
  ];

  const handleDayPress = (day: { dateString: string }) => {
    const date = day.dateString;

    setSelectedDays((currentDays) => {
      if (currentDays.includes(date)) {
        // Tag entfernen
        return currentDays.filter((item) => item !== date);
      }

      // Tag hinzufügen
      return [...currentDays, date];
    });

    // Uhrzeit zurücksetzen
    setSelectedTime(null);
  };

  const markedDates = selectedDays.reduce((dates, date) => {
    dates[date] = {
      selected: true,
      selectedColor: COLORS.selectedDay,
    };

    return dates;
  }, {} as Record<string, any>);

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <Calendar
        onDayPress={handleDayPress}
        markedDates={markedDates}
      />

      {/* Ausgewählte Tage */}

      <Text style={{ marginTop: 20, fontSize: 18 }}>
        Ausgewählte Tage:
      </Text>

      {selectedDays.map((day) => (
        <Text key={day}>
          {day}
        </Text>
      ))}

      {/* Uhrzeiten */}

      {selectedDays.length > 0 && (
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontSize: 18 }}>
            Uhrzeit auswählen:
          </Text>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 10,
              marginTop: 10,
            }}
          >
            {times.map((time) => (
              <Pressable
                key={time}
                onPress={() => setSelectedTime(time)}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  backgroundColor:
                    selectedTime === time
                      ? COLORS.selectedDay
                      : '#EEEEEE',
                }}
              >
                <Text
                  style={{
                    color:
                      selectedTime === time
                        ? COLORS.text
                        : '#000000',
                  }}
                >
                  {time}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

    </View>
  );
}