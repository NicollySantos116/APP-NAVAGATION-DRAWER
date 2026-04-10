import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.avatar}>🎀</Text>

      <Text style={styles.name}>Nicolly Rodrigues de Souza Santos</Text>

      <Text style={styles.info}>Turma: 3º Ano B</Text>
      <Text style={styles.info}>Curso: Desenvolvimento de Sistemas</Text>

      <Text style={styles.bio}>
        Apaixonado por tecnologia e programação!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    fontSize: 80,
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  info: {
    fontSize: 16,
  },
  bio: {
    marginTop: 10,
    fontStyle: 'italic',
  },
});