import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
  SafeAreaView,
  StatusBar
} from 'react-native';

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/150/cccccc/999999?text=Product+Image';

export default function ExploreScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Burgers', 'Fries', 'Drinks', 'Desserts', 'Snacks'];
  
  const products = [
    { id: 1, name: 'Cucina Chicken Burger', price: 'AED 115', category: 'Burgers', image: PLACEHOLDER_IMAGE },
    { id: 2, name: 'French Fries', price: 'AED 45', category: 'Fries', image: PLACEHOLDER_IMAGE },
    { id: 3, name: 'Premium Tea', price: 'AED 25', category: 'Drinks', image: PLACEHOLDER_IMAGE },
    { id: 4, name: 'Chocolate Cake', price: 'AED 65', category: 'Desserts', image: PLACEHOLDER_IMAGE },
    { id: 5, name: 'Onion Rings', price: 'AED 35', category: 'Snacks', image: PLACEHOLDER_IMAGE },
    { id: 6, name: 'Veggie Burger', price: 'AED 95', category: 'Burgers', image: PLACEHOLDER_IMAGE },
    { id: 7, name: 'Iced Coffee', price: 'AED 30', category: 'Drinks', image: PLACEHOLDER_IMAGE },
    { id: 8, name: 'Cheese Sticks', price: 'AED 40', category: 'Snacks', image: PLACEHOLDER_IMAGE },
  ];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleAddToCart = (productName: string) => {
    Alert.alert('Added to Cart', `${productName} was added to your cart!`);
  };

  const renderProductItem = ({ item }: { item: { id: number; name: string; price: string; category: string; image: string } }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price}</Text>
      <Text style={styles.productCategory}>{item.category}</Text>
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => handleAddToCart(item.name)}
      >
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Products</Text>
        <Text style={styles.headerSubtitle}>Discover our delicious menu</Text>
      </View>

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
        contentContainerStyle={styles.categoryContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products Grid */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProductItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.productsGrid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No products found in this category</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  categoryContainer: {
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  categoryContent: {
    paddingRight: 15,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    marginRight: 10,
  },
  categoryButtonActive: {
    backgroundColor: '#4CAF50',
  },
  categoryText: {
    color: '#666',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: 'white',
    fontWeight: '600',
  },
  productsGrid: {
    padding: 15,
    paddingBottom: 80,
  },
  productCard: {
    flex: 1,
    margin: 8,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    alignItems: 'center',
    maxWidth: '47%',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#eee',
    marginBottom: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
    color: '#333',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 6,
    width: '100%',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});