import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Switch, Alert } from 'react-native';

export default function FormularioScreen() {
  // Estados para capturar la información
  const [nombre, setnombre] = useState("");
  const [edad, setedad] = useState("");
  const [genero, setgenero] = useState(false); // false = Masculino, true = Femenino

  // Función para mostrar el mensaje (basada en tu imagen image_75446b)
  function mensaje() {
    let gen = "Masculino";

    if (genero) {
      gen = "Femenino";
    }

    Alert.alert(
      "Mensaje",
      `El usuario ${nombre} con ${edad} años y género ${gen} se ha registrado.`
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Formulario</Text>

      <TextInput
        placeholder='Ingresa nombre'
        onChangeText={(texto) => setnombre(texto)}
        style={styles.input}
        value={nombre}
      />

      <TextInput
        placeholder='Ingresa edad'
        onChangeText={(texto) => setedad(texto)}
        style={styles.input}
        keyboardType='numeric'
        value={edad}
      />

      {/* Fila de género (basada en image_74cccc) */}
      <View style={styles.fila}>
        <Text style={{ fontSize: 18 }}>Género (M/F): </Text>
        <Switch
          value={genero}
          onValueChange={(valor) => setgenero(valor)}
        />
      </View>

      <Button title='Guardar' onPress={() => mensaje()} color="#2196F3" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    backgroundColor: '#f9f9f9',
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  fila: {
    flexDirection: 'row', // Línea 36 de tu imagen
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 20,
    paddingHorizontal: 10
  }
});