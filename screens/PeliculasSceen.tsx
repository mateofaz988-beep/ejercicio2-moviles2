
import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardPelicula from '../components/CardPelicula' // Importar el componente

export default function PeliculasScreen() {
  let URL = "https://jritsqmet.github.io/web-api/peliculas2.json"
  const [peliculas, setpeliculas] = useState([])

  useEffect(() => {
    leer()
    console.log(peliculas);
  }, [])

  async function leer() {
    try {
      const resp = await fetch(URL);
      const json = await resp.json();
      setpeliculas(json.peliculas); 
    } catch (err: any) {
      console.log(err.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>cartelera</Text>
      
      <FlatList
        data={peliculas}
        keyExtractor={(item: any) => item.titulo}
       // Dentro de tu FlatList
renderItem={({ item }: any) => (
  <CardPelicula pelicula={item} /> 
)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10
  }
})