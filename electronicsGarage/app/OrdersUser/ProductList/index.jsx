// screens/ProductList.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { addToCart, decreaseQty } from "../../../Redux/cartSlice";
import { ActivityIndicator } from "react-native";

const ProductList = () => {
  const router = useRouter();
  const BASEURL_Global = "https://devapi.tech23.net/global";
  const [SessionToken, setSessionToken] = useState("");
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToken = async () => {
      const token = await AsyncStorage.getItem("session-token");
      setSessionToken(token);
    };
    fetchToken();
  }, []);

  useEffect(() => {
    if (SessionToken) {
      fetchProductList();
    }
  }, [SessionToken]);

  const fetchProductList = async () => {
    try {
      setLoading(true); // Start loading
      const response = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=288`,
        {
          headers: {
            "session-token": SessionToken,
          },
        }
      );
      setProducts(response?.data || []);
    } catch (error) {
      console.error("Error fetching product list:", error);
      Alert.alert("Error", "Could not load products.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const getCartQty = (itemCode) => {
    const cartItem = cartItems.find((it) => it.OM_ITEM_CODE === itemCode);
    return cartItem?.qty || 0;
  };

  const handleAdd = (item) => {
    const currentQty = getCartQty(item.OM_ITEM_CODE);
    if (currentQty < item.QTY) {
      dispatch(addToCart({ ...item, qty: 1 }));
    }
  };

  const handleRemove = (item) => {
    const currentQty = getCartQty(item.OM_ITEM_CODE);
    if (currentQty > 0) {
      dispatch(removeFromCart(item));
    }
  };

  const filteredProducts = products?.filter(
    (item) =>
      item.OM_ITEM_DESCRIPTION?.toLowerCase().includes(
        searchText.toLowerCase()
      ) || item.SUBCATEGORY?.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderCard = ({ item }) => {
    const isOutOfStock = item.QTY <= 0;
    const itemInCart = cartItems.find(
      (i) => i.OM_ITEM_CODE === item.OM_ITEM_CODE
    );

    return (
      <View style={styles.card}>
        {/* {item.CATEGORYIMAGE && ( */}
        <Image
          source={{
            uri:
              item.CATEGORYIMAGE ||
              "https://dummyimage.com/600x400/cccccc/ffffff&text=No+Image",
          }}
          style={styles.image}
          resizeMode="cover"
        />
        {/* )} */}
        <View style={styles.cardTop}>
          <Text style={styles.titleText}>{item.OM_ITEM_DESCRIPTION}</Text>
          <Text style={styles.subText}>
            {item.SUBCATEGORY || "No Category"}
          </Text>
        </View>

        <Text style={styles.price}>Price: KSH {item.SELLINGPRICE}</Text>
        <Text style={styles.qtyText}>Available: {item.QTY}</Text>

        {!itemInCart ? (
          <TouchableOpacity
            disabled={isOutOfStock}
            style={[styles.button, isOutOfStock && styles.disabledButton]}
            onPress={() => dispatch(addToCart({ ...item, qty: 1 }))}
          >
            <Text style={styles.buttonText}>
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.counterRow}>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => dispatch(decreaseQty(item))}
            >
              <Text style={styles.counterText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qtyNumber}>{itemInCart.qty}</Text>

            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => {
                if (itemInCart.qty < item.QTY) {
                  handleAdd(item);
                } else {
                  Alert.alert("Limit reached", "No more stock available");
                }
              }}
            >
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}> Products</Text>
        <TouchableOpacity onPress={() => router.push("/OrdersUser/CartPage")}>
          <Text style={styles.cartIcon}>🛒 Cart ({cartItems.length})</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.searchText}>Search products</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        value={searchText}
        onChangeText={setSearchText}
      />
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#1e90ff" />
          <Text style={styles.loaderText}>Loading products...</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{ padding: 15 }}
          data={filteredProducts}
          keyExtractor={(item, index) => item.OM_ITEM_CODE || index.toString()}
          renderItem={renderCard}
          ListEmptyComponent={
            <Text style={{ textAlign: "center" }}>No products found.</Text>
          }
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: "#1e90ff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  image: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  cartIcon: {
    color: "white",
    fontSize: 16,
  },
  searchText: {
    marginHorizontal: 15,
    fontWeight: "bold",
    marginTop: 10,
  },
  searchInput: {
    margin: 15,
    padding: 10,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: "#f9f9f9",
    marginTop: 5,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  cardTop: {
    marginBottom: 10,
  },
  titleText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  subText: {
    fontSize: 13,
    color: "gray",
  },
  qtyText: {
    fontSize: 13,
    marginTop: 5,
    color: "#444",
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  button: {
    backgroundColor: "#1e90ff",
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#aaa",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  qtyControl: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  qtyBtn: {
    backgroundColor: "#1e90ff",
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 6,
  },
  qtyBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  qtyNumber: {
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 10,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  counterButton: {
    backgroundColor: "#1e90ff",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loaderText: {
    fontSize: 16,
    color: "#666",
  },
});

export default ProductList;
