import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function InicioScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎓 Portal do Aluno</Text>

      <Text style={styles.subtitle}>
        Bem-vindo ao aplicativo escolar!
      </Text>

      <Text style={styles.text}>
        Aqui você pode acessar suas disciplinas, tarefas e informações do seu perfil de forma rápida e organizada.
      </Text>

      <Button title="Abrir Menu" onPress={() => navigation.openDrawer()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
});