import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  Alert,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
// import { BarCodeScanner } from "expo-barcode-scanner";
import { Colors } from "@/constants/Colors";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRouter } from "expo-router";
import axios from "axios";
import { useSelector } from "react-redux";

export default function StockTake() {
  const [barcode, setBarcode] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false); // Loading state
  const [hasPermission, setHasPermission] = useState(null);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const router = useRouter();
  const stateLogin = useSelector((state) => state.user.userDetails);
  const authToken = stateLogin?.authenticationToken;
  const sessionToken = stateLogin?.sclientSecret;

  // Request camera permissions on component mount
  // useEffect(() => {
  //   const requestCameraPermission = async () => {
  //     const { status } = await BarCodeScanner.requestPermissionsAsync();
  //     setHasPermission(status === "granted");
  //   };
  //   requestCameraPermission();
  // }, []);

  // Fetch item by PARTNUMBER dynamically from API
  const fetchItemByPartNumber = async (partNumber) => {
    try {
      setLoading(true); // Start loading
      const response = await axios.get(
        `https://marstrackbackend.azurewebsites.net/mobileapp/getitemlist?PARTNUMBER=${partNumber}`,
        {
          headers: {
            "auth-token": authToken,
            "session-token": sessionToken,
          },
        }
      );

      const item = response.data?.[0];
      setLoading(false); // Stop loading
      return item;
    } catch (error) {
      console.error("Error fetching item data:", error);
      Alert.alert("Error", "Failed to fetch item data.");
      setLoading(false); // Stop loading
      return null;
    }
  };

  // Handle barcode scanning and add/update item
  const handleBarCodeScanned = async ({ data }) => {
    const scannedItem = await fetchItemByPartNumber(data);
    if (scannedItem) {
      updateOrAddItem(scannedItem);
    } else {
      Alert.alert("Item Not Found", `Part number ${data} not found.`);
    }
    setIsScannerOpen(false);
  };

  // Handle adding item manually using barcode input
  const handleAddItem = async () => {
    const scannedItem = await fetchItemByPartNumber(barcode);
    if (scannedItem) {
      updateOrAddItem(scannedItem);
      setBarcode(""); // Clear input field
    } else {
      Alert.alert("Item Not Found", `Part number ${barcode} not found.`);
    }
  };

  // Add or update item in the list
  const updateOrAddItem = (scannedItem) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.PARTNUMBER === scannedItem.PARTNUMBER
      );
      if (existingItem) {
        // Update quantity if item already exists
        return prevItems.map((item) =>
          item.PARTNUMBER === scannedItem.PARTNUMBER
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new item to the list
        return [
          ...prevItems,
          {
            PARTNUMBER: scannedItem.PARTNUMBER,
            name: scannedItem.ITEMDESCRIPTION,
            costPrice: scannedItem.SELLINGPRICE,
            quantity: 1,
          },
        ];
      }
    });
  };

  // Delete item from the list
  const handleDeleteItem = (partNumber) => {
    setItems((prevItems) =>
      prevItems?.filter((item) => item.PARTNUMBER !== partNumber)
    );
  };

  const calculateTotalCost = () =>
    items.reduce((total, item) => total + item.costPrice * item.quantity, 0);

  const calculateTotalItems = () =>
    items.reduce((total, item) => total + item.quantity, 0);

  if (hasPermission === null) {
    return <Text>Requesting camera permission...</Text>;
  }

  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={{ marginBottom: 20 }}
      >
        <Ionicons name="arrow-back" size={30} color={Colors.BLACK} />
      </TouchableOpacity>

      <Text style={styles.title}>Stock Take</Text>

      <TouchableOpacity
        style={styles.scanButton}
        onPress={() => setIsScannerOpen(true)}
      >
        <Text style={styles.scanButtonText}>Scan Barcode</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Scan or Enter Barcode"
        value={barcode}
        onChangeText={setBarcode}
      />

      <Button title="Add" onPress={handleAddItem} />

      {loading ? (
        <ActivityIndicator
          size="large"
          color={Colors.PRIMARY}
          style={{ height: 100 }}
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.PARTNUMBER}
          renderItem={({ item }) => (
            <View style={styles.itemCard}>
              <View>
                <Text>{item.name}</Text>
                <Text>Cost: {item.costPrice}</Text>
                <Text>Quantity: {item.quantity}</Text>
              </View>
              <TouchableOpacity
                onPress={() => handleDeleteItem(item.PARTNUMBER)}
              >
                <Ionicons name="trash" size={24} color="red" />
              </TouchableOpacity>
            </View>
          )}
          style={{ marginVertical: 16 }}
        />
      )}

      <Text>Total Items: {calculateTotalItems()}</Text>
      <Text>Total Cost: {calculateTotalCost()}</Text>

      {!loading && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => Alert.alert("Save", "Data saved to backend")}
        >
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      )}

      <Modal visible={isScannerOpen} animationType="slide">
        <View style={styles.modal}>
          {/* <BarCodeScanner
            onBarCodeScanned={handleBarCodeScanned}
            style={{ width: "100%", height: "80%" }}
          /> */}
          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => setIsScannerOpen(false)}
          >
            <Text style={styles.scanButtonText}>Close Scanner</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    paddingTop: 60,
    backgroundColor: Colors.WHITE,
    height: "100%",
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  scanButton: {
    padding: 12,
    backgroundColor: "#007bff",
    borderRadius: 8,
    marginBottom: 16,
  },
  scanButtonText: { color: "white", textAlign: "center", fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 8,
    marginBottom: 8,
    borderRadius: 8,
  },
  itemCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    padding: 15,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 20,
    marginTop: 20,
  },
  buttonText: { fontSize: 20, color: Colors.WHITE, textAlign: "center" },
  modal: { flex: 1, justifyContent: "center", alignItems: "center" },
});
