import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const ProductCard = ({ title, price, thumbnail, category, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: thumbnail }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.category}>{category.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.price}>${price}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    flexDirection: 'row', // Membuat gambar di kiri, teks di kanan
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // Efek bayangan di Android
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
    backgroundColor: '#eaeaea',
  },
  infoContainer: {
    flex: 1,
    paddingLeft: 15,
    justifyContent: 'center',
  },
  category: {
    fontSize: 11,
    color: '#800000', // Warna maroon khas
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32', // Warna hijau untuk harga
  },
});

export default ProductCard;