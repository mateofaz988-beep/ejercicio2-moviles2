import { StyleSheet, Text, View, Image, Modal, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'

export default function CardJuegos(props: any) {
  const [verModal, setverModal] = useState(false)

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity style={styles.container} onPress={() => setverModal(true)}>
        <Image 
          style={styles.img}
          source={{ uri: props.juego.imagen }} 
        />
        <View style={styles.info}>
          <Text style={styles.titulo}>{props.juego.titulo}</Text>
          <Text style={styles.plataforma}>Plataforma: {props.juego.plataforma[0]}</Text>
        </View>

        <Modal visible={verModal} transparent={true} animationType="slide">
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContent}>
              <Text style={styles.modalHeader}>DETALLES</Text>
              <Text style={styles.modalTitle}>{props.juego.titulo}</Text>
              
              <Image 
                source={{ uri: props.juego.imagen }} 
                style={styles.imgGrande} 
                resizeMode="contain"
              />
              
              <View style={styles.scrollDesc}>
                <Text style={styles.modalDesc}>{props.juego.descripcion}</Text>
              </View>
              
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
    height: 110,
    borderRadius: 15,
  },
  info: {
    flex: 1,
    marginLeft: 20,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white'
  },
  plataforma: {
    fontSize: 14,
    color: '#bbb'
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)'
  },
  modalContent: {
    width: '85%',
    maxHeight: '80%',
    backgroundColor: 'white',
    borderRadius: 25,
    padding: 20,
    alignItems: 'center'
  },
  modalHeader: {
    fontSize: 12,
    color: 'gray',
    fontWeight: 'bold'
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 10,
    textAlign: 'center'
  },
  imgGrande: {
    width: 180,
    height: 220,
    borderRadius: 15,
    marginBottom: 15
  },
  scrollDesc: {
    width: '100%',
    marginBottom: 15
  },
  modalDesc: {
    fontSize: 14,
    textAlign: 'center',
    color: '#333'
  },
  btnCerrar: {
    backgroundColor: 'red',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold'
  }
})