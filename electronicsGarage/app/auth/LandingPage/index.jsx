import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const HomeScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/OrdersUser/RegisterSite")}
      >
        <Text style={styles.buttonText}>1) Register Your Delivery Sites</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/OrdersUser/MyOrders")}
      >
        <Text style={styles.buttonText}>2) View My Orders</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/OrdersUser/ProductList")}
      >
        <Text style={styles.buttonText}>3) Place Order</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/OrdersUser/KYCDocumentTypes")}
      >
        <Text style={styles.buttonText}>4) KYC Document Updation</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, justifyContent: "center" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: { color: "#fff", fontSize: 16, textAlign: "center" },
});

export default HomeScreen;
