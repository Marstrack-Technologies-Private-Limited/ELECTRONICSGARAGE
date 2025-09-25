import {
  View,
  Text,
  TextInput,
  FlatList,
  Alert,
  TouchableOpacity,
  Button,
  StyleSheet,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { Colors } from "@/constants/Colors";
import Ionicons from "react-native-vector-icons/Ionicons";
import SelectDropdown from "react-native-select-dropdown";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useSelector } from "react-redux";
import axios from "axios";

export default function GRN() {
  const router = useRouter();
  const [poList, setPOList] = useState([]);
  const [selectedPO, setSelectedPO] = useState("");
  const [barcode, setBarcode] = useState("");
  const [items, setItems] = useState([]);
  const stateLogin = useSelector((state) => state.user.userDetails);
  const authToken = stateLogin?.authenticationToken;
  const SessionToken = stateLogin?.sclientSecret;

  useEffect(() => {
    fetchPOList();
  }, []);

  const fetchPOList = async () => {
    try {
      const response = await axios.get(
        `https://marstrackbackend.azurewebsites.net/mobileapp/getpendinggrn`,
        {
          headers: {
            "auth-token": authToken,
            "session-token": SessionToken,
          },
        }
      );
      const distinctPOs = [
        ...new Set(response.data.map((item) => item.PONO)),
      ].map((pono) => ({ label: pono, value: pono }));
      setPOList(distinctPOs);
    } catch (error) {
      console.error("Error fetching PO List:", error);
      Alert.alert("Error", "Failed to fetch PO list.");
    }
  };

  const fetchItemsForPO = async (poNumber) => {
    try {
      const response = await axios.get(
        `https://marstrackbackend.azurewebsites.net/mobileapp/getpendinggrndetails?PONO=${poNumber}`,
        {
          headers: {
            "auth-token": authToken,
            "session-token": SessionToken,
          },
        }
      );

      // Initialize GRNQTY to 0 and ensure it does not exceed POQTY
      const updatedItems = response.data.map((item) => ({
        ...item,
        GRNQTY: 0, // Initialize scanned quantity
      }));
      setItems(updatedItems);
    } catch (error) {
      console.error("Error fetching PO items:", error);
      Alert.alert("Error", "Failed to fetch items for the selected PO.");
    }
  };

  const handlePOChange = (poNumber) => {
    setSelectedPO(poNumber);
    fetchItemsForPO(poNumber);
  };

  const incrementGRNQty = (itemCode) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.ITEMCODE === itemCode && item.GRNQTY < item.POQTY
          ? { ...item, GRNQTY: item.GRNQTY + 1 }
          : item
      )
    );
  };

  const handleScan = () => {
    const item = items.find((i) => i.ITEMCODE === barcode);
    if (item) {
      if (item.GRNQTY < item.POQTY) {
        incrementGRNQty(barcode);
        setBarcode("");
      } else {
        Alert.alert("Error", "GRN quantity cannot exceed PO quantity.");
      }
    } else {
      Alert.alert("Error", "Item not found in the selected PO.");
    }
  };

  const handleManualInput = () => {
    incrementGRNQty(itemCode);
  };

  const handleSave = async () => {
    try {
      // Simulate API call to save GRN data
      Alert.alert("Success", "GRN data saved successfully!");
    } catch (error) {
      Alert.alert("Error", "Failed to save GRN data.");
    }
  };

  return (
    <View style={styles.container}>
      {/* Back Icon */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backIcon}>
        <Ionicons name="arrow-back" size={30} color={Colors.BLACK} />
      </TouchableOpacity>

      <Text style={styles.headerText}>Goods Received Note (GRN)</Text>
      <SelectDropdown
        data={poList}
        search={true}
        style={{ width: "100%" }}
        defaultButtonText="Select PO"
        onSelect={(selectedItem, index) => {
          handlePOChange(selectedItem.value);
        }}
        buttonTextAfterSelection={(selectedItem) => selectedItem.label}
        rowTextForSelection={(item) => item.label}
        renderButton={(selectedItem, isOpened) => (
          <View style={styles.dropdownButtonStyle}>
            <Icon
              name="file-document-outline"
              style={styles.dropdownButtonIconStyle}
            />
            <Text style={styles.dropdownButtonTxtStyle}>
              {(selectedItem && selectedItem.label) || "Select PO"}
            </Text>
            <Icon
              name={isOpened ? "chevron-up" : "chevron-down"}
              style={styles.dropdownButtonArrowStyle}
            />
          </View>
        )}
        renderItem={(item, index, isSelected) => (
          <View
            style={{
              ...styles.dropdownItemStyle,
              ...(isSelected && { backgroundColor: "#D2D9DF" }),
            }}
          >
            <Icon
              name="file-document-outline"
              style={styles.dropdownItemIconStyle}
            />
            <Text style={styles.dropdownItemTxtStyle}>{item.label}</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        dropdownStyle={styles.dropdownMenuStyle}
      />

      {/* Barcode Input */}
      <TextInput
        style={styles.input}
        placeholder="Scan Barcode"
        value={barcode}
        onChangeText={setBarcode}
      />
      <Button title="Add" onPress={handleScan} />

      <FlatList
        data={items}
        keyExtractor={(item) => item.ITEMCODE}
        ListHeaderComponent={() => (
          <View style={styles.headerRow}>
            <Text style={styles.headerCell}>PONO</Text>
            <Text style={styles.headerCell}>ITEM CODE</Text>
            <Text style={styles.headerCell}>ITEM NAME</Text>
            <Text style={styles.headerCell}>POQTY</Text>
            <Text style={styles.headerCell}>GRNQTY</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.cell}>{item.PONO}</Text>
            <Text style={styles.cell}>{item.ITEMCODE}</Text>
            <Text style={styles.cell}>{item.ITEMNAME}</Text>
            <Text style={styles.cell}>{item.POQTY}</Text>
            <Text style={styles.cell}>{item.GRNQTY}</Text>
          </View>
        )}
      />

      <Button title="Save" onPress={handleSave} />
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
  backIcon: {
    marginBottom: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  input: {
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.GRAY,
    borderRadius: 8,
    marginVertical: 10,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    backgroundColor: "#ced1f5",
    borderBottomWidth: 1,
    borderColor: Colors.GRAY,
  },
  headerCell: {
    fontWeight: "bold",
    width: "20%",
    textAlign: "",
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: Colors.LIGHT_GRAY,
  },
  cell: {
    width: "25%",
    textAlign: "",
  },
  dropdownButtonStyle: {
    width: 200,
    height: 50,
    backgroundColor: "#E9ECEF",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "500",
    color: "#151E26",
  },
  dropdownButtonArrowStyle: {
    fontSize: 28,
  },
  dropdownButtonIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: "#E9ECEF",
    borderRadius: 8,
  },
  dropdownItemStyle: {
    width: "100%",
    flexDirection: "row",
    paddingHorizontal: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "500",
    color: "#151E26",
  },
  dropdownItemIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
});
