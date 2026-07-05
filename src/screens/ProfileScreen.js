import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function ProfileScreen({ navigation }) {
  const handleLogout = () => {
    // Kembali ke halaman Login saat ditekan
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarPlaceholder}>
          {/* Inisial Nama */}
          <Text style={styles.avatarText}>RR</Text>
        </View>
        <Text style={styles.name}>Rike Risma Olvina S</Text>
        <Text style={styles.email}>rikerismaolvina.s@student.uir.ac.id</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Program Studi</Text>
          <Text style={styles.infoValue}>Teknik Informatika</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Universitas</Text>
          <Text style={styles.infoValue}>Universitas Islam Riau</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Status</Text>
          <Text style={styles.infoValueActive}>Mahasiswa Aktif</Text>
        </View>
      </View>

      <View style={styles.actionSection}>
        <CustomButton title="Keluar (Logout)" onPress={handleLogout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { 
    alignItems: 'center', 
    padding: 30, 
    backgroundColor: '#800000',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  avatarPlaceholder: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: { fontSize: 30, fontWeight: 'bold', color: '#800000' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  email: { fontSize: 14, color: '#e0e0e0' },
  infoSection: { padding: 20, marginTop: 10 },
  infoRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1, borderBottomColor: '#ddd',
  },
  infoLabel: { fontSize: 16, color: '#666' },
  infoValue: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  infoValueActive: { fontSize: 16, fontWeight: 'bold', color: '#2e7d32' },
  actionSection: { paddingHorizontal: 20, marginTop: 30 },
});