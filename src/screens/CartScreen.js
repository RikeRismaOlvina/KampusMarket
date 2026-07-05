import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import CustomButton from '../components/CustomButton';
import { CartContext } from '../context/CartContext';

export default function CartScreen() {
  // Memanggil data keranjang, histori, dan fungsi checkout dari Context
  const { cart, purchaseHistory, checkout } = useContext(CartContext);
  
  // State lokal untuk mengatur tab mana yang sedang aktif
  const [activeTab, setActiveTab] = useState('keranjang'); 

  // Menghitung total harga khusus untuk barang yang ada di keranjang
  const totalHarga = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    checkout();
    alert('Checkout berhasil! Barang dipindahkan ke histori pembelian.');
    setActiveTab('histori'); // Otomatis pindah ke tab histori setelah checkout
  };

  // Komponen pembantu untuk menampilkan list barang (dipakai berulang untuk keranjang & histori)
  const renderItem = ({ item, index }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.thumbnail }} style={styles.image} />
      <View style={styles.itemDetails}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Tombol Tab Navigasi Atas */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'keranjang' && styles.tabButtonActive]}
          onPress={() => setActiveTab('keranjang')}
        >
          <Text style={[styles.tabText, activeTab === 'keranjang' && styles.tabTextActive]}>Keranjang</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'histori' && styles.tabButtonActive]}
          onPress={() => setActiveTab('histori')}
        >
          <Text style={[styles.tabText, activeTab === 'histori' && styles.tabTextActive]}>Histori</Text>
        </TouchableOpacity>
      </View>

      {/* Logika Tampilan Berdasarkan Tab yang Dipilih */}
      {activeTab === 'keranjang' ? (
        // --- TAMPILAN KERANJANG ---
        cart.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Keranjangmu masih kosong.</Text>
          </View>
        ) : (
          <>
            <FlatList 
              data={cart} 
              keyExtractor={(item, index) => 'cart-' + item.id.toString() + index} 
              renderItem={renderItem} 
              contentContainerStyle={styles.listContent} 
              showsVerticalScrollIndicator={false}
            />
            <View style={styles.footer}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total Pembayaran:</Text>
                <Text style={styles.totalValue}>${totalHarga.toFixed(2)}</Text>
              </View>
              <CustomButton title="Checkout Sekarang" onPress={handleCheckout} />
            </View>
          </>
        )
      ) : (
        // --- TAMPILAN HISTORI PEMBELIAN ---
        purchaseHistory.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Belum ada histori pembelian.</Text>
          </View>
        ) : (
          <FlatList 
            data={purchaseHistory} 
            keyExtractor={(item, index) => 'history-' + item.id.toString() + index} 
            renderItem={renderItem} 
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  
  // Gaya untuk Tab Atas
  tabContainer: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 2, 
    marginBottom: 15 
  },
  tabButton: { 
    flex: 1, 
    paddingVertical: 15, 
    alignItems: 'center', 
    borderBottomWidth: 3, 
    borderBottomColor: 'transparent' 
  },
  tabButtonActive: { borderBottomColor: '#800000' },
  tabText: { fontSize: 16, fontWeight: 'bold', color: '#666' },
  tabTextActive: { color: '#800000' },
  
  // Gaya untuk list dan isinya
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#666' },
  listContent: { paddingHorizontal: 15, paddingBottom: 20 },
  cartItem: { 
    flexDirection: 'row', backgroundColor: '#fff', 
    padding: 10, borderRadius: 10, marginBottom: 15, elevation: 2 
  },
  image: { width: 70, height: 70, borderRadius: 8, backgroundColor: '#eaeaea' },
  itemDetails: { flex: 1, marginLeft: 15, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 5 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#2e7d32' },
  
  // Gaya untuk Footer Checkout
  footer: { padding: 20, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, alignItems: 'center' },
  totalLabel: { fontSize: 16, color: '#666' },
  totalValue: { fontSize: 22, fontWeight: 'bold', color: '#800000' }
});