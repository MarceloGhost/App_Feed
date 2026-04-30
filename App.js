/*
1º- imports;
2º- export default;
3º- variaveis e constantes;
4º- funções;
5º- return;
6º- stylesheet
*/


import React, {
  useState,
} from 'react'; 
import {
  View,
  Text,
  StyleSheet,
  TextInput,  
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native'; 


import * as ImagePicker from 'expo-image-picker';




export default function App() {

  const [nome, setNome] = useState('');
  const [foto, setFoto] = useState(null);

  
  const [posts, setPosts] = useState(
    []
  );


  async function tirarFoto() {
   
    const permissao = await ImagePicker.requestCameraPermissionsAsync();


    if (!permissao.granted) {
      alert('Permissão negada');
      return;
    }
    const resultado = await ImagePicker.launchCameraAsync();
    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  }


  function postar() {
    if (nome === '' || foto === null) {
      alert('Por favor digite o deu nome para postar a foto');
      return;
    }
    const novoPost = {
      id: Date.now().toString(),
      nome: nome,
      imagem: foto,
    };
    setPosts([novoPost, ...posts]);


    setNome('');
    setFoto(null);
  }


  function renderizarItem({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.usuario}>{item.nome}</Text>
        <Image
        source={{ uri: item.imagem }}
        style={styles.imagemFeed}
        />
      </View>
    );
  }


  return (
    <View style={styles.container}>
      {' '}
   
      <Text style={styles.titulo}> Feed engenharia e carros classicos </Text> 

<View style={styles.borda}>
            <TextInput
        style={styles.input}
        placeholder="Digite o seu nome" 
        value={nome} 
        onChangeText={
          setNome
        } 
      /> {' '}
      

      <TouchableOpacity style={styles.botao} onPress={tirarFoto}>
        <Text style={styles.textBotao}>Tirar foto</Text>
      </TouchableOpacity>
      {
        foto && <Image source={{ uri: foto }} style={styles.preview} />
      }
      /* Botão de postar */
      <TouchableOpacity style={styles.botaoPostar} onPress={postar}>
        <Text style={styles.textBotao}>Postar</Text>
      </TouchableOpacity>
      /* Lista de posts (Feed) */
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderizarItem}
      />
      </View>
    </View>
  );
}
/* iniciação stylesheet */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#E8E2D6',
  },


  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
    color: '#E8E2D6',
    backgroundColor: '#4D3227',
      borderColor: '#000000',  
    borderStyle: 'solid',     
    borderRadius: 30,
  },
 input: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
},

  botao: {
    backgroundColor: '#996515',
    padding: 12,
    borderRadius: 10,
    alignItems: 'Center',
    marginBottom: 15,
  },
  textBotao: {
    fontWeight: 'bold',
    color: '#fff',
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },
  botaoPostar: {
    backgroundColor: '#004225',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  },
  usuario: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  imagemFeed: {
    width: '100%',
    height: 250,
  borderRadius: 10

  },
  borda: {
marginTop: 20,
paddingBottom: 450,
 borderWidth: 1,  
 padding: 30,
    borderColor: '#000000',  
    borderStyle: 'solid',     
    borderRadius: 30,
    backgroundColor: '#FFFFFF'
  }
});
