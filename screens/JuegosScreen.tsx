import { StyleSheet, Text, View, FlatList, Switch } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardJuegos from '../components/CardJuegos'

export default function JuegosScreen() {
  const URL = "https://jritsqmet.github.io/web-api/videojuegos.json"
  const [data, setdata] = useState([])
  // Estado para el Switch
  const [horizontal, sethorizontal] = useState(false)

  useEffect(() => {
    leer()
  }, [])

  async function leer() {
    try {
      const resp = await fetch(URL);
      const json = await resp.json();
      setdata(json.videojuegos); //
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Juegos</Text>
      
      {/* Switch para cambiar orientación */}
      <View style={styles.switchContainer}>
        <Text>{horizontal ? "Modo Horizontal" : "Modo Vertical"}</Text>
        <Switch 
          value={horizontal}
          onValueChange={(valor) => sethorizontal(valor)}
        />
      </View>

      <FlatList
        data={data}
        renderItem={({ item }) => (
          <CardJuegos juego={item} /> 
        )}
        keyExtractor={(item: any) => item.id}
        // Propiedad que cambia la orientación
        horizontal={horizontal}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10
  }
})