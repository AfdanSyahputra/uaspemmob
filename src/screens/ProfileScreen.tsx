import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import CustomButton from '../components/CustomButton';

const ProfileScreen = ({ navigation }: any) => {
  const handleLogout = () => {
    // Navigasi kembali ke halaman Login dengan me-reset stack (replace)
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Placeholder Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
        <Text style={styles.name}>Afdan</Text>
        <Text style={styles.email}>afdan@uir.ac.id</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Akun Saya</Text>
        <Text style={styles.infoText}>Fakultas: Teknik</Text>
        <Text style={styles.infoText}>Prodi: Teknik Informatika</Text>
      </View>

      <View style={styles.logoutWrapper}>
        <CustomButton title="Keluar (Logout)" color="#e74c3c" onPress={handleLogout} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#03ac0e',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  infoSection: {
    backgroundColor: '#fff',
    marginTop: 16,
    padding: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  infoText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  logoutWrapper: {
    marginTop: 32,
    paddingHorizontal: 20,
  }
});

export default ProfileScreen;