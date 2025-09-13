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
  StatusBar,
  Animated,
  Easing
} from 'react-native';

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/150/cccccc/999999?text=Product+Image';

export default function ProductDetailsScreen() {
  const [productDetailsExpanded, setProductDetailsExpanded] = useState(false);
  const [knowYourProductExpanded, setKnowYourProductExpanded] = useState(false);
  const [buttonScale] = useState(new Animated.Value(1));

  const product = {
    id: 1,
    title: 'Cucina French Frie',
    price: 'AED 115',
    unit: 'Pcs / Carton',
    details: 'Core Instructions, Pock Contains\n• Premium quality potatoes\n• Crispy golden texture\n• Perfect serving size',
    description: 'Delicious French fries made from premium potatoes. Perfect as a side dish or snack. Crispy on the outside and fluffy on the inside.'
  };

  const relatedProducts = [
    { id: 1, name: 'Cucina Chicken Burger 100 gm', price: 'AED 115', image: PLACEHOLDER_IMAGE },
    { id: 2, name: 'Portions Liberty Premium Tea 2 x 5', price: 'AED 115', image: PLACEHOLDER_IMAGE },
    { id: 3, name: 'Cucina Veggie Burger', price: 'AED 95', image: PLACEHOLDER_IMAGE },
    { id: 4, name: 'Cucina Onion Rings', price: 'AED 85', image: PLACEHOLDER_IMAGE }
  ];

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      })
    ]).start();
  };

  const handleAddToCart = () => {
    animateButton();
    
    setTimeout(() => {
      Alert.alert('✅ Added to Cart', 'Cucina French Frie has been added to your cart!');
    }, 150);
  };

  const renderRelatedProduct = ({ item }: { item: { id: number; name: string; price: string; image: string } }) => (
    <View style={styles.relatedProduct}>
      <Image source={{ uri: item.image }} style={styles.relatedProductImage} />
      <Text style={styles.relatedProductName}>{item.name}</Text>
      <Text style={styles.relatedProductPrice}>{item.price}</Text>
      <TouchableOpacity 
        style={styles.selectOptionButton}
        activeOpacity={0.7}
      >
        <Text style={styles.selectOptionText}>Select Option</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={styles.scrollView}>
        {/* Product Header - Matches the design exactly */}
        <View style={styles.productHeader}>
          <Text style={styles.productTitle}>Cucina French Frie</Text>
          <Text style={styles.productPrice}>AED 115</Text>
          <Text style={styles.productUnit}>Pcs / Carton</Text>
          <View style={styles.productMeta}>
            <Text style={styles.productMetaText}>• Per Carton</Text>
            <Text style={styles.productMetaText}>• Chat with us</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Product Details Section */}
        <TouchableOpacity 
          style={styles.sectionHeader}
          onPress={() => setProductDetailsExpanded(!productDetailsExpanded)}
          activeOpacity={0.7}
        >
          <Text style={styles.sectionTitle}>Product Details</Text>
          <Text style={styles.expandIcon}>{productDetailsExpanded ? '▲' : '▼'}</Text>
        </TouchableOpacity>
        {productDetailsExpanded && (
          <Text style={styles.sectionContent}>Core Instructions, Pock Contains</Text>
        )}

        <View style={styles.divider} />

        {/* Know Your Product Section */}
        <TouchableOpacity 
          style={styles.sectionHeader}
          onPress={() => setKnowYourProductExpanded(!knowYourProductExpanded)}
          activeOpacity={0.7}
        >
          <Text style={styles.sectionTitle}>Know your Product</Text>
          <Text style={styles.expandIcon}>{knowYourProductExpanded ? '▲' : '▼'}</Text>
        </TouchableOpacity>
        {knowYourProductExpanded && (
          <Text style={styles.sectionContent}>Description</Text>
        )}

        <View style={styles.divider} />

        {/* Related Products */}
        <Text style={styles.relatedTitle}>Related Products</Text>
        <FlatList
          data={relatedProducts}
          renderItem={renderRelatedProduct}
          keyExtractor={item => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.relatedProductsList}
        />

        {/* Add to Cart Section - Matches the design exactly */}
        <View style={styles.addToCartContainer}>
          <Text style={styles.finalPrice}>AED 115</Text>
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity 
              style={styles.addToCartButton}
              onPress={handleAddToCart}
              activeOpacity={0.8}
            >
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>

      {/* Bottom Navigation - Matches the design exactly */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navText}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navText}>Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navText}>Wishlist</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navText}>Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  scrollView: { 
    flex: 1, 
    paddingBottom: 60 
  },
  productHeader: { 
    padding: 20 
  },
  productTitle: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 8,
    color: '#000' 
  },
  productPrice: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#000', 
    marginBottom: 4 
  },
  productUnit: { 
    fontSize: 14, 
    color: '#666', 
    marginBottom: 12 
  },
  productMeta: { 
    flexDirection: 'row', 
    width: '60%', 
    justifyContent: 'space-between' 
  },
  productMetaText: { 
    fontSize: 12, 
    color: '#666' 
  },
  divider: { 
    height: 1, 
    backgroundColor: '#e0e0e0', 
    marginVertical: 8 
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 16,
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold',
    color: '#000'
  },
  expandIcon: { 
    fontSize: 12, 
    color: '#666' 
  },
  sectionContent: { 
    padding: 16, 
    paddingTop: 0, 
    color: '#666', 
    lineHeight: 20 
  },
  relatedTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    padding: 16,
    color: '#000'
  },
  relatedProductsList: { 
    paddingHorizontal: 8 
  },
  relatedProduct: { 
    width: 160, 
    margin: 8, 
    padding: 12, 
    backgroundColor: '#fff', 
    borderRadius: 8, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0'
  },
  relatedProductImage: { 
    width: 120, 
    height: 120, 
    borderRadius: 8, 
    backgroundColor: '#f5f5f5', 
    marginBottom: 8 
  },
  relatedProductName: { 
    fontSize: 12, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 6,
    color: '#000'
  },
  relatedProductPrice: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    marginBottom: 10,
    color: '#000'
  },
  selectOptionButton: { 
    backgroundColor: '#f0f0f0', 
    paddingVertical: 8, 
    paddingHorizontal: 16, 
    borderRadius: 4,
  },
  selectOptionText: { 
    fontSize: 12, 
    color: '#333',
    fontWeight: '500'
  },
  addToCartContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: '#f8f8f8', 
    marginTop: 20,
    marginHorizontal: 16,
    borderRadius: 8,
  },
  finalPrice: { 
    fontSize: 18, 
    fontWeight: 'bold',
    color: '#000'
  },
  addToCartButton: { 
    backgroundColor: '#4CAF50', 
    paddingVertical: 14, 
    paddingHorizontal: 30, 
    borderRadius: 6,
  },
  addToCartText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  navText: {
    fontSize: 12,
    color: '#333',
  },
});