import { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const availableTimes = [
  '08:00',
  '10:00',
  '12:00',
  '14:00',
  '16:00',
  '18:00',
  '20:00',
  '22:00',
];

export default function TimeScreen() {
  const [time, setTime] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>

      {/* Aktuelle Uhrzeit */}
      <Text style={styles.currentTime}>
        {time.toLocaleTimeString('de-DE', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })}
      </Text>

      <Text style={styles.title}>
        Uhrzeit auswählen
      </Text>

      {/* Auswahl */}
      <View style={styles.timesContainer}>
        {availableTimes.map((item) => (
          <Pressable
            key={item}
            onPress={() => setSelectedTime(item)}
            style={[
              styles.timeButton,
              selectedTime === item && styles.selectedButton,
            ]}
          >
            <Text
              style={[
                styles.timeButtonText,
                selectedTime === item && styles.selectedButtonText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Auswahl anzeigen */}
      {selectedTime && (
        <Text style={styles.selectedText}>
          Ausgewählt: {selectedTime}
        </Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  currentTime: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 40,
  },

  title: {
    fontSize: 22,
    marginBottom: 20,
  },

  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },

  timeButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },

  selectedButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },

  timeButtonText: {
    fontSize: 18,
  },

  selectedButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  selectedText: {
    marginTop: 30,
    fontSize: 18,
  },
});