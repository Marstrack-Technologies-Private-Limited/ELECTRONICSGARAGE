import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../../../Redux/cartSlice";
import { ActivityIndicator } from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import OrderPlaced from "../../../components/TriggerEmail/OrderPlaced";
import CustomDropdown from "../../../components/CustomDropdown";

const CartPage = () => {
  const items = useSelector((state) => state.cart.items);
  const userDetails = useSelector((state) => state.user.userDetails);
  const router = useRouter();

  const dispatch = useDispatch();
  const BASEURL_Global = "https://devapi.tech23.net/global";
  const [SessionToken, setSessionToken] = useState("");
  const [OrderId, setOrderId] = useState("");

  const [transportType, setTransportType] = useState("Self Managed");
  const [locationOptions, setLocationOptions] = useState([]);
  const [TruckTypeOptions, setTruckTypeOptions] = useState([]);

  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedCost, setSelectedCost] = useState(null);
  const [selectedTruck, setSelectedTruck] = useState(null);
  const [SelectedTruckQty, setSelectedTruckQty] = useState(null);

  const handleLocationSelect = (option) => {
    setSelectedLocation(option.label);
    setSelectedCost(option.cost);
  };
  const handleTruckTypeSelect = (option) => {
    setSelectedTruck(option.label);
    setSelectedTruckQty(option.cost);
  };

  // get order id
  useEffect(() => {
    const fetchToken = async () => {
      const token = await AsyncStorage.getItem("session-token");
      setSessionToken(token);
    };
    fetchToken();
  }, []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (SessionToken) {
      fetchProductList();
    }
  }, [SessionToken]);

  const fetchProductList = async () => {
    try {
      setLoading(true); // Start loading
      const response = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=829`,
        {
          headers: {
            "session-token": SessionToken,
          },
        }
      );
      setOrderId(response?.data?.[0]?.NEWORDER || 0);
      const responseFetchDeliveryCost = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=822`,
        {
          headers: {
            "session-token": SessionToken,
          },
        }
      );
      const formattedOptions = responseFetchDeliveryCost.data.map((item) => ({
        label: item.OM_SITE_NAME,
        value: item.OM_SITE_ID,
        cost: item.OM_SITE_TRANSPORT_RATES_AGREED,
      }));
      console.log(
        "responseFetchDeliveryCost --->",
        responseFetchDeliveryCost.data
      );
      setLocationOptions(formattedOptions);
      const responseFetchTruckType = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=878`,
        {
          headers: {
            "session-token": SessionToken,
          },
        }
      );

      // Format for dropdown
      const truckOptions = responseFetchTruckType.data.map((item) => ({
        label: item.TRUCKTYPE, // or whatever field is the display name
        value: item.TRUCKTYPE, // ID or unique value
        cost: item.CAPACITYTON, // or whatever field represents rate/cost
      }));
      setTruckTypeOptions(truckOptions);
      console.log("responseFetchTruckType-->", responseFetchTruckType.data);
      console.log("truckOptions-->", truckOptions);
    } catch (error) {
      console.error("Error fetching  id:", error);
      Alert.alert("Error", "Could not load order id.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const increaseQty = (code, currentQty, maxQty) => {
    if (currentQty < maxQty) {
      dispatch(updateQuantity({ code, qty: currentQty + 1 }));
    }
  };

  const decreaseQty = (code, currentQty) => {
    if (currentQty > 1) {
      dispatch(updateQuantity({ code, qty: currentQty - 1 }));
    }
  };

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

  const truckLoadsRequired = SelectedTruckQty
    ? Math.ceil(totalQty / SelectedTruckQty)
    : 0;
  const transportCostPerTruck = 2000;
  const totalTrucksRequiredCost =
    transportType === "Factory Supply"
      ? truckLoadsRequired * transportCostPerTruck
      : 0;

  const totalDistanceCost =
    transportType === "Factory Supply" && selectedCost
      ? selectedCost * totalQty
      : 0;

  const totalTransportCost = totalDistanceCost;
  //   const totalTransportCost = totalTrucksRequiredCost + totalDistanceCost;

  const productCost = items.reduce(
    (sum, item) => sum + item.qty * (item.SELLINGPRICE || 0),
    0
  );
  const finalAmount = productCost + totalTransportCost;

  ///save

  const handleSubmitOrder = async () => {
    if (items.length === 0) {
      Alert.alert("Your cart is empty. Please add items before submitting!");
      return;
    }
    if (transportType === "Factory Supply" && !selectedLocation) {
      Alert.alert("Please select delivery location !");
      return;
    }
    if (transportType === "Factory Supply" && !selectedTruck) {
      Alert.alert("Please select truck type!");
      return;
    }

    try {
      setLoading(true);

      // 1. Save Header First
      const headerPayload = {
        ORDERNO: Number(OrderId) || 0,
        ORDERDATE: new Date().toISOString(),
        ORDERPROCESSEDBY: userDetails?.OM_CLIENT_NAME || "",
        ORDERAMOUNT: items.reduce(
          (sum, item) => sum + item.SELLINGPRICE * item.qty,
          0
        ),
        ORDERDELIVERYADDRESS: userDetails?.OM_CLIENT_ADDRESS,
        ORDERDELIVERYMODE: transportType,
        ORDERMOBILENO: userDetails?.OM_CLIENT_TELEPHONE,
        ORDERSTATUS: "PENDING",
        ORDERCLIENTBUYERID: userDetails?.OM_CLIENT_ID,
        ORDERTRUCKTYPE: selectedTruck ? selectedTruck : "",
        ORDERTRUCKLOADS: Number(truckLoadsRequired) || 0,
        TRANSPORTCOSTPERLOAD:
          transportType === "Factory Supply" ? transportCostPerTruck : 0,
        TRANSPORTCOST:
          transportType === "Factory Supply" ? totalTransportCost : 0,
        SUCCESS_STATUS: "",
        ERROR_STATUS: "",
      };

      const headerResponse = await axios.post(
        `${BASEURL_Global}/globalSPHandler?spname=832`,
        headerPayload,
        {
          headers: {
            "session-token": SessionToken,
            "Content-Type": "application/json",
          },
        }
      );

      if (!headerResponse?.data?.message) {
        Alert.alert("❌ Failed to save order header.");
        return;
      }
      if (headerResponse?.data?.message) {
        Alert.alert("Success", "✅ Order header placed successfully!");
        sendEmailAsyncContract(headerPayload);
      }

      // 2. Save Each Item Detail
      for (const item of items) {
        console.log("item item 1-->");
        const itemAmountExVat = Number(item.SELLINGPRICE) * Number(item.qty);
        const itemVatAmount = itemAmountExVat * 0.16; // 16% VAT
        const itemTotalAmount = itemAmountExVat + itemVatAmount;
        console.log("item item 2-->");

        const detailPayload = {
          ORDERNO: Number(OrderId) || 0,
          ITEMCODE: item.OM_ITEM_CODE,
          ITEMQTY: item.qty,
          ITEMRATE: item.SELLINGPRICE,
          ITEMAMOUNTEXCVAT: itemAmountExVat,
          ITEMVATAMOUNT: itemVatAmount,
          ITEMAMOUNT: itemTotalAmount,
          SUCCESS_STATUS: "",
          ERROR_STATUS: "",
        };

        const detailResponse = await axios.post(
          `${BASEURL_Global}/globalSPHandler?spname=833`,
          detailPayload,
          {
            headers: {
              "session-token": SessionToken,
              "Content-Type": "application/json",
            },
          }
        );

        if (!detailResponse.data.message) {
          Alert.alert(`❌ Failed to save item: ${item.OM_ITEM_DESCRIPTION}`);
          return;
        }
      }
      Alert.alert("Success", "✅ Order placed successfully!");
      dispatch(clearCart());
      router.push("/OrdersUser/ProductList");
    } catch (error) {
      console.error("Error submitting order:", error);
      Alert.alert("❌ Error submitting order.");
    } finally {
      setLoading(false);
    }
  };
  // ***************** email send
  const sendEmailAsyncContract = (emailData) => {
    // const [firstEmail, ...bccEmails] = EmailToSendList;

    // console.log({ to: firstEmail, bcc: bccEmails.join(",") });
    const mailData = {
      formatType: "html",
      message: OrderPlaced(emailData),
      subject: `Order Confirmation – Order #${emailData.ORDERNO}`,
      to: "siddique@gbsafrica.net",
      //   bcc: bccEmails.join(","),
    };
    console.log("triigred--->2");

    // Make the email request without waiting for it
    axios
      .post(`https://devapi.tech23.net/mail/triggerMail`, mailData, {
        headers: {
          //   "auth-token": authToken,
          "session-token": SessionToken,
        },
      })
      .then((res) => {
        console.log("triigred--->3");
        console.log(`Email sent to ${mailData.to}:`, res.data);
      })
      .catch((error) => {
        console.log(`Error sending email to ${mailData.to}:`, error);
        console.error(`Error sending email to ${mailData.to}:`, error);
      });
    console.log("triigred--->4");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Cart</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[
            styles.transportButton,
            transportType === "Self Managed" && styles.selectedButton,
          ]}
          onPress={() => setTransportType("Self Managed")}
        >
          <Text
            style={[
              styles.buttonText,
              transportType === "Self Managed" && styles.selectedButtonText,
            ]}
          >
            Self Managed
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.transportButton,
            transportType === "Factory Supply" && styles.selectedButton,
          ]}
          onPress={() => setTransportType("Factory Supply")}
        >
          <Text
            style={[
              styles.buttonText,
              transportType === "Factory Supply" && styles.selectedButtonText,
            ]}
          >
            Factory Supply
          </Text>
        </TouchableOpacity>
      </View>
      {transportType === "Factory Supply" && (
        <CustomDropdown
          label="Delivery Location"
          options={locationOptions}
          value={selectedLocation}
          onSelect={handleLocationSelect}
        />
      )}
      {transportType === "Factory Supply" && (
        <CustomDropdown
          label="Select Truck Type"
          options={TruckTypeOptions}
          value={selectedTruck}
          onSelect={handleTruckTypeSelect}
        />
      )}

      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Item</Text>
        <Text style={styles.headerText}>Qty</Text>
        <Text style={styles.headerText}>Action</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.OM_ITEM_CODE}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item.OM_ITEM_DESCRIPTION}</Text>
            <View style={styles.qtyControls}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => decreaseQty(item.OM_ITEM_CODE, item.qty)}
              >
                <Text style={styles.qtyButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyText}>{item.qty}</Text>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() =>
                  increaseQty(item.OM_ITEM_CODE, item.qty, item.QTY)
                }
              >
                <Text style={styles.qtyButtonText}>+</Text>
              </TouchableOpacity>
            </View>
            <Button
              title="Delete"
              color="red"
              onPress={() => dispatch(removeFromCart(item.OM_ITEM_CODE))}
            />
          </View>
        )}
      />
      <Text style={styles.totalQty}>
        Total Quantity: {totalQty.toLocaleString()} Ton
      </Text>

      <Text style={styles.total}>
        Total Product Amount:{" "}
        {productCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </Text>

      {transportType === "Factory Supply" && (
        <>
          {/* <Text style={styles.truckInfo}>
            🚛 Total Trucks Required Cost:{" "}
            {totalTrucksRequiredCost.toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </Text>
          <Text style={styles.truckInfo}>
            🚛 Total Distance Cost:{" "}
            {totalDistanceCost.toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </Text> */}
          <Text style={styles.truckInfo}>
            🚛 Total Transport Cost:{" "}
            {totalTransportCost.toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </Text>

          <Text style={styles.truckInfo}>
            🚛 Total Truck Loads Required:{" "}
            {truckLoadsRequired ? truckLoadsRequired?.toLocaleString() : 0}
          </Text>
        </>
      )}

      <Text style={styles.total}>
        Total Cost :{" "}
        {finalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </Text>

      <TouchableOpacity
        onPress={handleSubmitOrder}
        style={{
          backgroundColor: "#4CAF50",
          padding: 15,
          borderRadius: 10,
          alignItems: "center",
          margin: 20,
        }}
        disabled={loading} // Disable button while loading
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
            Submit Order
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    flex: 1,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  transportButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#ddd",
    borderRadius: 5,
  },
  selectedButton: {
    backgroundColor: "#007bff",
  },
  buttonText: {
    fontSize: 16,
    color: "#333",
  },
  selectedButtonText: {
    color: "#fff",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 2,
    borderBottomColor: "#ccc",
    paddingVertical: 5,
    marginBottom: 5,
  },
  headerText: {
    fontWeight: "bold",
    fontSize: 16,
    width: "30%",
    textAlign: "center",
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  itemText: {
    width: "30%",
  },
  qtyControls: {
    flexDirection: "row",
    alignItems: "center",
    width: 90,
    justifyContent: "space-between",
  },
  qtyButton: {
    backgroundColor: "#ccc",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5,
  },
  qtyButtonText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  qtyText: {
    fontSize: 16,
    paddingHorizontal: 5,
    minWidth: 20,
    textAlign: "center",
  },
  total: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 15,
  },
  totalQty: {
    fontSize: 16,
    textAlign: "right",
    marginTop: 5,
  },
  truckInfo: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "right",
  },
});

export default CartPage;
