import React, { useState, useEffect, useContext } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  ActivityIndicator, 
  ScrollView 
} from 'react-native';
import CustomButton from '../components/CustomButton';
import { CartContext } from '../context/CartContext'; // Import Context Keranjang

const DetailScreen = ({ route }) => {
  // Menangkap ID produk yang dikirim dari HomeScreen
  const { productId } = route.params;
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Mengambil fungsi addToCart dari Context yang sudah kita buat
  const { addToCart } = useContext(CartContext);

  // Mengambil detail 1 produk spesifik dari API
  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        setError(false);
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetail();
  }, [productId]);

  // Tampilan jika masih loading
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#800000" />
        <Text style={styles.statusText}>Memuat detail barang...</Text>
      </View>
    );
  }

  // Tampilan jika gagal koneksi
  if (error || !product) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Gagal mengambil detail produk.</Text>
      </View>
    );
  }

  // Tampilan sukses memuat data
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      
      <View style={styles.contentContainer}>
        <Text style={styles.category}>{product.category.toUpperCase()}</Text>
        <Text style={styles.title}>{product.title}</Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.stock}>Stok: {product.stock} pcs</Text>
        </View>

        <Text style={styles.sectionTitle}>Deskripsi Barang</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>⭐ Rating: {product.rating} / 5</Text>
          <Text style={styles.infoText}>🏷️ Merek: {product.brand || 'Tidak ada merek'}</Text>
        </View>

        {/* Tombol yang sudah terhubung dengan fungsi addToCart */}
        <CustomButton 
          title="Tambah ke Keranjang" 
          onPress={() => {
            addToCart(product);
            alert('Sukses! Barang ditambahkan ke keranjang.');
          }} 
          style={styles.button}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
    resizeMode: 'contain',
  },
  contentContainer: {
    padding: 20,
  },
  category: {
    fontSize: 14,
    color: '#800000',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  stock: {
    fontSize: 16,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
  },
  infoText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 5,
  },
  button: {
    marginTop: 10,
    marginBottom: 40,
  },
  statusText: {
    marginTop: 10,
    color: '#666',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 16,
  }
});

export default DetailScreen;