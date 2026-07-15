import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
// Import komponen buatan kita
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

const LoginScreen = ({ navigation }: any) => {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!nama.trim()) return Alert.alert('Error', 'Nama tidak boleh kosong!');
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return Alert.alert('Error', 'Format email tidak valid!');
    
    if (password.length < 6) return Alert.alert('Error', 'Password minimal 6 karakter!');

    navigation.replace('MainTabs');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KampusMarket</Text>
      <Text style={styles.subtitle}>Silakan login untuk mulai belanja</Text>

      {/* Menggunakan CustomInput */}
      <CustomInput
        placeholder="Nama Lengkap"
        value={nama}
        onChangeText={setNama}
      />
      <CustomInput
        placeholder="Email (contoh: budi@email.com)"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <CustomInput
        placeholder="Password (min. 6 karakter)"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Menggunakan CustomButton */}
      <CustomButton title="Masuk" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#03ac0e',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
});

export default LoginScreen;