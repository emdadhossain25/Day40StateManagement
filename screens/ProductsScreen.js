import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { useCart } from "../context/CartContext";

const PRODUCTS = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    price: 999,
    image: "https://picsum.photos/200/200?random=1",
    category: "Electronics",
  },
  {
    id: "2",
    name: "MacBook Pro",
    price: 2499,
    image: "https://picsum.photos/200/200?random=2",
    category: "Electronics",
  },
  {
    id: "3",
    name: "AirPods Pro",
    price: 249,
    image: "https://picsum.photos/200/200?random=3",
    category: "Audio",
  },
  {
    id: "4",
    name: "iPad Air",
    price: 599,
    image: "https://picsum.photos/200/200?random=4",
    category: "Electronics",
  },
  {
    id: "5",
    name: "Apple Watch",
    price: 399,
    image: "https://picsum.photos/200/200?random=5",
    category: "Wearables",
  },
  {
    id: "6",
    name: "Magic Keyboard",
    price: 299,
    image: "https://picsum.photos/200/200?random=6",
    category: "Accessories",
  },
];

export default function ProductsScreen({ navigation }) {
  const { addToCart, getCartCount } = useCart();

  const renderProduct = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          addToCart(item);
          // Show feedback (optional)
        }}
      >
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  const cartCount = getCartCount();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome! 👋</Text>
          <Text style={styles.title}>Apple Store</Text>
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate("Cart")}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Products */}
      <FlatList
        data={PRODUCTS}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  greeting: {
    fontSize: 14,
    color: "#888",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  cartButton: {
    position: "relative",
  },
  cartIcon: {
    fontSize: 32,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF3B30",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  list: {
    padding: 12,
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 16,
    width: "48%",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 150,
    backgroundColor: "#f0f0f0",
  },
  info: {
    padding: 12,
  },
  category: {
    fontSize: 11,
    color: "#888",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007AFF",
  },
  addButton: {
    backgroundColor: "#007AFF",
    padding: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
