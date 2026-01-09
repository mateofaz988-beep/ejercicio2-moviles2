import { StyleSheet, Text, View, Image, Modal, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

export default function CardPelicula(props: any) {
  const [verModal, setverModal] = useState(false)

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity style={styles.container} onPress={() => setverModal(true)}>
        <Image 
          style={styles.img}
          source={{ uri: props.pelicula.enlaces.image }} 
        />
        <View style={styles.info}>
          <Text style={styles.titulo}>{props.pelicula.titulo}</Text>
          <Text style={styles.anio}>Año: {props.pelicula.anio}</Text>
        </View>

        <Modal visible={verModal} transparent={true} animationType="slide">
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContent}>
              <Text style={styles.modalHeader}>DETALLES</Text>
              <Text style={styles.modalTitle}>{props.pelicula.titulo}</Text>
              
              <Image 
                source={{ uri: props.pelicula.enlaces.image }} 
                style={styles.imgGrande} 
                resizeMode="contain"
              />
              
              <Text style={styles.modalDesc}>{props.pelicula.descripcion}</Text>
              
              <TouchableOpacity 
                style={styles.btnCerrar} 
                onPress={() => setverModal(false)}
              >
                <Text style={styles.btnText}>CERRAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#555',
    margin: 10,
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 5
  },
  img: {
    width: 90,
    height: 130,
    borderRadius: 15,
    backgroundColor: '#ccc'
  },
  info: {
    flex: 1,
    marginLeft: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white'
  },
  anio: {
    fontSize: 16,
    color: '#bbb'
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)'
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center'
  },
  modalHeader: {
    fontSize: 12,
    color: 'gray',
    fontWeight: 'bold'
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10
  },
  imgGrande: {
    width: 140,
    height: 200,
    borderRadius: 10,
    marginBottom: 15
  },
  modalDesc: {
    fontSize: 13,
    textAlign: 'center',
    color: '#444',
    marginBottom: 20
  },
  btnCerrar: {
    backgroundColor: 'red',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold'
  }
})