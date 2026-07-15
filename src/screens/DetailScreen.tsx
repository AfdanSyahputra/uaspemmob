import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const DetailScreen = ({ route }: any) => {
  // Menangkap data produk yang dikirim dari HomeScreen
  const { product } = route.params;

  return (
    <View style={styles.container}>
      {/* ScrollView agar konten bisa di-scroll jika panjang */}
      <ScrollView>
        <Image source={{ uri: product.thumbnail }} style={styles.image} />
        
        <View style={styles.content}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.title}>{product.title}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
          <Text style={styles.description}>{product.description}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Informasi Tambahan</Text>
          <Text style={styles.info}>Kategori: {product.category}</Text>
          <Text style={styles.info}>Stok: {product.stock} barang</Text>
          <Text style={styles.info}>Rating: {product.rating} / 5</Text>
        </View>
      </ScrollView>

      {/* Tombol Beli Melayang di Bawah (Sticky Bottom) */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Beli Sekarang</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fa591d', 
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    color: '#333',
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  info: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  bottomBar: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  buyButton: {
    backgroundColor: '#03ac0e', // Hijau
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DetailScreen;