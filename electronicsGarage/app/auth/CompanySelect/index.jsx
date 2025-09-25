import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const Scroll2 = () => {
  const router = useRouter();

  const BASEURL = "https://devapi.tech23.net/ecommerce";
  const [partnerDetails, setPartnerDetails] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    fetchPartnerDetails();
  }, []);

  const fetchPartnerDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${BASEURL}/getPartnerDetails`);
      setPartnerDetails(response.data || []);
    } catch (error) {
      console.log("Error fetching partner details:", error);
      Alert.alert("Error", "Failed to fetch partner details.");
    }
    setLoading(false);
  };

  const getCompanyDetails = async (company) => {
    setLoading(true);
    try {
      const res = await axios.post(`${BASEURL}/connecttocompanydb`, {
        CLIENTCODE: company["CLIENT CODE"],
      });

      if (res.status === 200) {
        // Save session token using AsyncStorage
        const token = res.data.sclientSecret;
        console.log(token);
        await AsyncStorage.setItem("session-token", token);

        router.push("/auth/signup");
      }
    } catch (error) {
      console.log("Error connecting to company DB:", error);
      Alert.alert(
        "Connection Error",
        "Failed to connect to the company database."
      );
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Select a Company</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <ScrollView showsHorizontalScrollIndicator={false}>
          {partnerDetails.map((company, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() => getCompanyDetails(company)}
            >
              <Text style={styles.cardTitle}>{company["COMPANY NAME"]}</Text>
              <Text style={styles.cardText}>
                Client Code: {company["CLIENT CODE"]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginTop: 40,
    backgroundColor: "#f0f4f8",
    flex: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  card: {
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    minWidth: 220,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },
  cardText: {
    fontSize: 14,
    color: "#555",
  },
});

export default Scroll2;
