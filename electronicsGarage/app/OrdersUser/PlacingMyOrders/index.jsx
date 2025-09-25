import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import CustomDropdown from "../../../components/CustomDropdown"; // Adjust path if needed
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const PlaceOrder = () => {
  const BASEURL_Global = "https://devapi.tech23.net/global";

  const [product, setProduct] = useState("");
  const [qty, setQty] = useState("");
  const [site, setSite] = useState("");
  const [transportOption, setTransportOption] = useState("");
  const [transportRate, setTransportRate] = useState(0);
  const [BUYERIDPass, setBUYERIDPass] = useState([]);

  const [productRate, setProductRate] = useState(100); // Example rate
  const [orderNo, setOrderNo] = useState(`ORD${Date.now()}`);
  const [SessionToken, setSessionToken] = useState("");

  useEffect(() => {
    const fetchToken = async () => {
      const token = await AsyncStorage.getItem("session-token");
      setSessionToken(token);
      console.log("token---->>>> 12", token);
      // Use it in an API header or validation
    };

    fetchToken();
  }, []);
  useEffect(() => {
    if (SessionToken) {
      fetchBuyerIdList();
    }
  }, [SessionToken]);
  const fetchBuyerIdList = async () => {
    console.log("responseBuyer--> ");

    try {
      const responseBuyer = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=288 `,
        {
          headers: {
            // "auth-token": authToken,
            "session-token": SessionToken,
          },
        }
      );
      console.log("responseBuyer-->id__ ", responseBuyer?.data);
      setBUYERIDPass(responseBuyer?.data);
    } catch (error) {
      console.error("Error fetching PO List:", error);
      Alert.alert("Error", "Failed to fetch PO list.");
    }
  };
  const calculateTotal = () => {
    const quantity = parseFloat(qty) || 0;
    const transport = parseFloat(transportRate) || 0;
    return (quantity * productRate + transport).toFixed(2);
  };

  const handleSubmit = async () => {
    if (!product || !qty || !site || !transportOption)
      return Alert.alert("Fill all fields");

    const payload = {
      orderNo,
      product,
      qty,
      site,
      transportOption,
      transportRate,
      total: calculateTotal(),
    };

    try {
      await fetch("YOUR_BACKEND_API/placeOrder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      Alert.alert(
        "Order Submitted",
        `Order ${orderNo} submitted successfully!`
      );
    } catch (error) {
      Alert.alert("Error", "Something went wrong while submitting the order.");
      console.error(error);
    }
  };

  const handleTransportChange = async (value) => {
    setTransportOption(value);
    if (value === "Need Transport") {
      try {
        const response = await fetch(
          `YOUR_BACKEND_API/getTransportRate?site=${site}`
        );
        const data = await response.json();
        setTransportRate(data.rate || 0);
      } catch (error) {
        console.error("Error fetching transport rate:", error);
      }
    } else {
      setTransportRate(0);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Places Order</Text>

      <Text>Order No: {orderNo}</Text>

      <TextInput
        placeholder="Enter Quantity"
        value={qty}
        onChangeText={setQty}
        keyboardType="numeric"
        style={styles.input}
      />

      <CustomDropdown
        label="Product"
        options={["Cement", "Bricks"]}
        value={product}
        onSelect={setProduct}
      />

      <CustomDropdown
        label="Delivery Site"
        options={["Site A", "Site B"]}
        value={site}
        onSelect={setSite}
      />

      <CustomDropdown
        label="Transport Option"
        options={["Need Transport", "Self Managed"]}
        value={transportOption}
        onSelect={handleTransportChange}
      />

      <Text style={styles.total}>Total Cost: {calculateTotal()}</Text>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit Order</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginVertical: 5, borderRadius: 5 },
  total: { marginTop: 10, fontWeight: "bold" },
  button: {
    backgroundColor: "#007bff",
    padding: 10,
    marginTop: 15,
    borderRadius: 5,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});

export default PlaceOrder;
