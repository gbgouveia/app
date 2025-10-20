import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import Ionicons from 'react-native-vector-icons/Ionicons'
 // Ícones bonitos e prontos

export default function NewsListScreen({ navigation }) {
  const [noticias] = useState([
    { id: '1', titulo: 'Notícia 1', resumo: 'Resumo da notícia 1', conteudo: 'Conteúdo completo da notícia 1' },
    { id: '2', titulo: 'Notícia 2', resumo: 'Resumo da notícia 2', conteudo: 'Conteúdo completo da notícia 2' },
    { id: '3', titulo: 'Notícia 3', resumo: 'Resumo da notícia 3', conteudo: 'Conteúdo completo da notícia 3' },
  ]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('NewsDetail', { noticia: item })}
    >
      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text>{item.resumo}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1 }}>
      {/* HEADER */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => Alert.alert('Menu clicado!')}>
         <Entypo name="menu" color="#000" style={styles.icon} />
        </TouchableOpacity>


        <Image
          source={require('./logo.png')}
          style={styles.logo}
        />

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => Alert.alert('Pesquisar')}>
            <FontAwesome name="search" color="#000" style={styles.icon} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => Alert.alert('Notificações')}>
            <Ionicons name="notifications" size={24} color="#fff" style={styles.icon} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => Alert.alert('Perfil')}>
            <Ionicons name="person-circle" size={28} color="#fff" style={styles.icon} />
          </TouchableOpacity>
        </View>
      </View>

      {/* LISTA DE NOTÍCIAS */}
      <FlatList
        data={noticias}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        ListHeaderComponent={<Text style={styles.header}>Lista de Notícias</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(121, 64, 0, 0.9)',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginLeft: 10,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: 15,
    width: 40,
    height: 40,
  },
  container: {
    padding: 10,
    alignItems: 'center',
    backgroundColor: 'rgba(121, 64, 0, 0.9)',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: 'center',
    color: '#fff',
  },
  card: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    width: 350,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});
