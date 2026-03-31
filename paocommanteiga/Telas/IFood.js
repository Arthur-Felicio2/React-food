import { View, ScrollView, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Lanche from '../components/lanche';

export default function IFood({ navegar }) {
  // Função auxiliar para os botões redondos das lojas
  const LojaIcon = ({ nome, logo }) => (
    <TouchableOpacity style={css.lojaIcon} onPress={() => navegar('Produtos', { loja: nome })}>
      <Image source={logo} style={css.lojaImage} resizeMode="contain" />
    </TouchableOpacity>
  );

  return (
    <View style={css.container}>
      {/* Topo com Logo */}
      <View style={css.header}>
        <Image source={require('../imagens/logo_ifood_branco.png')} style={css.logoIfood} resizeMode="contain" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Container de Lojas Responsivo (Trocamos ScrollView por View com espaço igual) */}
        <View style={css.containerLojas}>
          <LojaIcon nome="Confiança" logo={require('../imagens/logo-confianca.png')} /> 
          <LojaIcon nome="Tauste" logo={require('../imagens/logo_tauste.png')} />
          <LojaIcon nome="Kozan" logo={require('../imagens/kozan_logo.png')} />
          <LojaIcon nome="McDonalds" logo={require('../imagens/mcLogo.png')} />
        </View>

        {/* Grid de Produtos Destaque */}
        <View style={css.gridProdutos}>
          <Lanche 
            nome="Super X Tudo" 
            valor="44,50" 
            imagem={require('../imagens/superxtudo.png')} 
            onPress={() => navegar('Pedido', { produto: { nome: "Super X Tudo", valor: "44,50", img: require('../imagens/superxtudo.png') } })} 
          />
          <Lanche 
            nome="X Bacon" 
            valor="35,50" 
            imagem={require('../imagens/xbacon.png')} 
            onPress={() => navegar('Pedido', { produto: { nome: "X Bacon", valor: "35,50", img: require('../imagens/xbacon.png') } })} 
          />
          <Lanche 
            nome="X Salada" 
            valor="19,50" 
            imagem={require('../imagens/xsalada.png')} 
            onPress={() => navegar('Pedido', { produto: { nome: "X Salada", valor: "19,50", img: require('../imagens/xsalada.png') } })} 
          />
          <Lanche 
            nome="X Cheddar" 
            valor="27,50" 
            imagem={require('../imagens/cheder.png')} 
            onPress={() => navegar('Pedido', { produto: { nome: "X Cheddar", valor: "27,50", img: require('../imagens/cheder.png') } })} 
          />
          {/* Pode adicionar mais que eles vão quebrando a linha automaticamente */}
        </View>
      </ScrollView>
    </View>
  );
}

const css = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ea1d2c', // Vermelho iFood
    paddingTop: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoIfood: {
    width: 150,
    height: 60,
  },
  containerLojas: {
    flexDirection: 'row',
    justifyContent: 'space-evenly', // Essa é a mágica! Distribui as 4 lojas perfeitamente
    width: '100%',
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  lojaIcon: {
    width: 70, // Reduzi de 80 para 70 para caber melhor em telas estreitas
    height: 70,
    backgroundColor: '#fff',
    borderRadius: 35, // O borderRadius deve ser sempre a metade da largura para ficar um círculo perfeito
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  lojaImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  gridProdutos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly', // Centraliza e distribui os lanches
    paddingBottom: 20,
    paddingHorizontal: 5,
  }
});