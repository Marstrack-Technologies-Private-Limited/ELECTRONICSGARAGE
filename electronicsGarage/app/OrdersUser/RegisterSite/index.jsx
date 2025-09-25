import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
const GOOGLE_API_KEY = "AIzaSyABX4LTqTLQGg_b3jFOH8Z6_H5CDqn8tbc";

const RegisterSite = () => {
  const BASEURL_Global = "https://devapi.tech23.net/global";
  const userDetails = useSelector((state) => state.user.userDetails);

  const [siteName, setSiteName] = useState("");
  const [siteAddress, setSiteAddress] = useState("");
  const [siteCoordinates, setSiteCoordinates] = useState("");
  const [savedSites, setSavedSites] = useState([]);
  const [SessionToken, setSessionToken] = useState("");
  const [SiteIDPass, setSiteIDPass] = useState(0);

  useEffect(() => {
    const fetchToken = async () => {
      const token = await AsyncStorage.getItem("session-token");
      setSessionToken(token);
    };
    fetchToken();
  }, []);

  useEffect(() => {
    if (SessionToken) {
      fetchSiteIdList();
    }
  }, [SessionToken]);

  const fetchSiteIdList = async () => {
    try {
      const response = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=824`,
        {
          headers: {
            "session-token": SessionToken,
          },
        }
      );
      setSiteIDPass(response?.data?.[0]?.NEWSITEID || 0);
    } catch (error) {
      console.error("Error fetching Site ID:", error);
      Alert.alert("Error", "Failed to fetch site ID.");
    }
  };
  const handleSave = async () => {
    if (!siteName || !siteAddress || !siteCoordinates) {
      return Alert.alert("Missing fields", "Please fill all fields");
    }

    Alert.alert(
      "Confirm Submission",
      "Are you sure you want to save this site?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Save",
          onPress: async () => {
            const payload = {
              BUYERID: Number(userDetails?.OM_CLIENT_ID),
              SITEID: Number(SiteIDPass),
              SITENAME: siteName,
              SITECOORDINATES: siteCoordinates,
              SITEADDRESS: siteAddress,
              SUCCESS_STATUS: "",
              ERROR_STATUS: "",
            };

            console.log("Submitting Payload:", payload);

            try {
              const response = await axios.post(
                `${BASEURL_Global}/globalSPHandler?spname=823`,
                payload,
                {
                  headers: {
                    "session-token": SessionToken,
                  },
                }
              );

              const result = response.data;

              if (result) {
                Alert.alert("Success", result.message);
              } else {
                Alert.alert("Error", result?.ERROR_STATUS || "Unknown error");
              }
            } catch (error) {
              console.error("Error saving site:", error);
              Alert.alert("Error", "Failed to save site.");
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Register Delivery Site</Text>
      <Text style={styles.label}>Site Name</Text>

      <TextInput
        value={siteName}
        onChangeText={setSiteName}
        placeholder="Site Name"
        style={styles.input}
      />
      <Text style={styles.label}>Coordinates</Text>
      <TextInput
        value={siteCoordinates}
        onChangeText={setSiteCoordinates}
        placeholder="Coordinates"
        style={styles.input}
      />

      <Text style={styles.label}>Search Site Address</Text>
      <GooglePlacesAutocomplete
        placeholder="Type address here"
        fetchDetails={true}
        onPress={(data, details = null) => {
          const address = details?.formatted_address;
          const lat = details?.geometry?.location?.lat;
          const lng = details?.geometry?.location?.lng;

          setSiteAddress(address);
          setSiteCoordinates(`${lat},${lng}`);
        }}
        query={{
          key: GOOGLE_API_KEY,
          language: "en",
        }}
        styles={{
          textInput: styles.input,
          listView: { backgroundColor: "#fff" },
        }}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Site</Text>
      </TouchableOpacity>

      <FlatList
        data={savedSites}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.siteItem}>
            <Text>{item.SITENAME}</Text>
            <Text>{item.SITEADDRESS}</Text>
            <Text>{item.SITECOORDINATES}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff", flex: 1, marginTop: 30 },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 8,
    borderRadius: 6,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: "#333",
    fontWeight: "500",
  },
  saveButton: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 6,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  siteItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    marginTop: 10,
  },
});

export default RegisterSite;
