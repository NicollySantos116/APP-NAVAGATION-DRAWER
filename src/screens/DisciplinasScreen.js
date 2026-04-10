import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DisciplinasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Disciplinas</Text>

      <View style={styles.card}>
        <Text style={styles.text}>📐 Matemática </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>📖 Português</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>💾 Banco de Dados</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>📱 React Native</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F1F8E9',
  },
  title: {
    fontSize: 24,
    marginBottom: 15,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  text: {
    fontSize: 16,
  },
});