import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

const CartScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🛒</Text>
      <Text style={styles.title}>Keranjang Belanja Kosong</Text>
      <Text style={styles.subtitle}>Yuk, cari barang bekas kampus favoritmu sekarang!</Text>
      
      <View style={styles.buttonWrapper}>
        <CustomButton 
          title="Mulai Belanja" 
          onPress={() => navigation.navigate('Home')} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  icon: {
    fontSize: 80,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  buttonWrapper: {
    width: '100%',
    paddingHorizontal: 40,
  }
});

export default CartScreen;