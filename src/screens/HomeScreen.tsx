import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, ActivityIndicator, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import ProductCard from '../components/ProductCard';

const HomeScreen = ({ navigation }: any) => {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // State untuk Kategori
  const [categories, setCategories] = useState<string[]>(['Semua']);
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      setProducts(data.products);
      
      
      const rawCategories = data.products.map((item: any) => item.category);
      const uniqueCategories = ['Semua', ...Array.from(new Set(rawCategories))] as string[];
      setCategories(uniqueCategories);
      
      setLoading(false);
    } catch (err) {
      setError(true);
      setLoading(false);
      Alert.alert('Gagal', 'Tidak dapat mengambil data produk.');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Efek ini akan berjalan otomatis setiap kali teks pencarian atau kategori berubah (State & Hooks)
  useEffect(() => {
    let result = products;
    
    // Filter berdasarkan kategori
    if (selectedCategory !== 'Semua') {
      result = result.filter(item => item.category === selectedCategory);
    }
    
    // Filter berdasarkan teks pencarian
    if (searchQuery) {
      result = result.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredProducts(result);
  }, [searchQuery, selectedCategory, products]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#03ac0e" />
        <Text style={{ marginTop: 10 }}>Memuat produk...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}><Text style={{ color: 'red' }}>Gagal memuat data.</Text></View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari barang ..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        
        {/* Filter Kategori Horizontal */}
        <View style={styles.categoryContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((cat, index) => (
              <TouchableOpacity 
                key={index} 
                style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <ProductCard
            title={item.title}
            price={item.price}
            imageUrl={item.thumbnail}
            category={item.category}
            onPress={() => navigation.navigate('Detail', { product: item })}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Produk tidak ditemukan.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
  searchInput: { backgroundColor: '#f0f0f0', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  categoryContainer: { marginTop: 12 },
  categoryChip: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, backgroundColor: '#f0f0f0', marginRight: 8, borderWidth: 1, borderColor: '#ddd' },
  categoryChipActive: { backgroundColor: '#03ac0e', borderColor: '#03ac0e' },
  categoryText: { color: '#555', fontSize: 12, textTransform: 'capitalize' },
  categoryTextActive: { color: '#fff', fontWeight: 'bold' },
  listContainer: { padding: 10 },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default HomeScreen;