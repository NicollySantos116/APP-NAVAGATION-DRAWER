import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TarefasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Tarefas</Text>

      <View style={styles.card}>
        <Text style={styles.task}>✔ Entregar atividade de lógica</Text>
        <Text>Prazo: amanhã</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.task}>⏳ Revisar navegação</Text>
        <Text>Prazo: hoje</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.task}>✔ Estudar React Native</Text>
        <Text>Prazo: semana</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFF3E0',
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
  },
  task: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});