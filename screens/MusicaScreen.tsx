import { StyleSheet, Text, View, TextInput, Button, Switch } from 'react-native'
import React, { useState, useEffect } from 'react'

export default function MusicaScreen() {
  const [cancion, setcancion] = useState("")
  const [tiempo, settiempo] = useState(0.0)
  const [genero, setgenero] = useState("")
  const [aceptar, setaceptar] = useState(false)

  function guardar() {
    if (aceptar && cancion.trim() !== "") {
      alert("Cancion Guardada")
      console.log({ cancion, tiempo, genero })
    } else {
      alert("Error: Se debe aceptar las condiciones y llenar el nombre")
    }
  }

  useEffect(() => {
    if (tiempo >= 6) {
      alert("Error: El tiempo máximo es de 6 minutos")
    }
  }, [tiempo])

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Musica</Text>

      <TextInput
        placeholder='Ingresar cancion'
        style={styles.input}
        onChangeText={(texto) => setcancion(texto)}
      />

      <TextInput
        placeholder='Ingresar tiempo'
        style={styles.input}
        keyboardType='numeric'
        onChangeText={(texto) => settiempo(+texto)}
      />

      <TextInput
        placeholder='Ingresar genero'
        style={styles.input}
        onChangeText={(texto) => setgenero(texto)}
      />

      <View style={styles.switchRow}>
        <Text>Acepta los términos</Text>
        <Switch 
          value={aceptar}
          onValueChange={(valor) => setaceptar(valor)}
        />
      </View>

      <Button 
        title='Guardar' 
        onPress={() => guardar()}
        color='#639b50'
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff'
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#f9f9f9'
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
    paddingHorizontal: 5
  }
})