import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

export default function TestApp() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.box}>
        <Text>Élément 1</Text>
      </View>

      <View style={styles.box}>
        <Text>Élément 2</Text>
      </View>

      <View style={styles.box}>
        <Text>Élément 3</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 0,
  },

  contentContainer: {
    padding: 60,
  },

  box: {
    height: 200,
    backgroundColor: '#ddd',
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});