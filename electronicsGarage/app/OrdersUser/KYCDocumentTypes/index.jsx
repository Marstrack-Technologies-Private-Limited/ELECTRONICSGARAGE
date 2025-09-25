import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import SelectDropdown from "react-native-select-dropdown";
import * as DocumentPicker from "expo-document-picker";
import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Axios from "axios";
import moment from "moment";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import CustomDatePicker from "../../../components/CustomDatePicker"; // adjust path if needed

const KYC = () => {
  const BASEURL = "https://api.tech23.net/logistics";
  const [isLoading, setIsLoading] = useState(true);
  const BASEURL_Global = "https://devapi.tech23.net/global";
  const [refNo, setRefNo] = useState("");
  const [issueDate, setIssueDate] = useState(null);
  const [expiryDate, setExpiryDate] = useState(null);

  const [showIssuePicker, setShowIssuePicker] = useState(false);
  const [showExpiryPicker, setShowExpiryPicker] = useState(false);

  const formatDate = (date) => {
    return date ? date.toISOString().split("T")[0] : "Select date";
  };
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [SubmitIsLoading, setSubmitIsLoading] = useState(false);
  const [SessionToken, setSessionToken] = useState("");

  const userDetails = useSelector((state) => state.user.userDetails);

  const [KYCDocTypeList, setKYCDocTypeList] = useState([]); // State to hold KYCDocType data
  const [selectedKYCDocType, setSelectedKYCDocType] = useState(""); // State to hold selected KYCDocType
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
      const response = await Axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=826`,
        {
          headers: {
            "session-token": SessionToken,
          },
        }
      );
      console.log("response--->>>", response.data);
    } catch (error) {
      console.error("Error fetching Site ID:", error);
      Alert.alert("Error", "Failed to fetch site ID.");
    }
  };
  // ************* file upload code ****************
  const handleChooseFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*", // Allow all types
        multiple: true,
      });
      console.log("result ", result);

      if (result && !result.canceled) {
        // Check if result is valid and not canceled
        console.log("Selected file:", result); // Log file details for debugging
        setSelectedFiles([...selectedFiles, result]);
      } else {
        console.log("No file selected.");
      }
    } catch (error) {
      console.error("Error choosing file:", error);
      Alert.alert("Error accessing file. Please try again.");
    }
  };

  const handleDeleteFile = (fileName) => {
    const updatedFiles = selectedFiles?.filter(
      (file) => file[0]?.assets[0]?.name !== fileName[0]?.assets[0]?.name
    );
    setSelectedFiles(updatedFiles);
  };
  const handleSubmitFile = async () => {
    if (selectedFiles.length === 0) {
      Alert.alert("Please select a file to upload.");
      return;
    }

    Alert.alert(
      "Confirm Submission",
      "Are you sure you want to submit the Kyc Documents?",
      [
        {
          text: "Cancel",
          onPress: () => console.log("Submission canceled"),
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: async () => {
            setSubmitIsLoading(true);
            try {
              for (let i = 0; i < selectedFiles.length; i++) {
                const file = selectedFiles[i];
                const formData = new FormData();
                console.log("file?.assets", file?.assets);
                console.log("file?.assets[0]", file?.assets[0]);

                // formData.append("imageValue", file?.assets[0]);
                formData.append("imageValue", {
                  uri: file?.assets[0].uri,
                  name: file?.assets[0].name,
                  type: file?.assets[0].mimeType,
                });
                console.log("FormData:", formData);
                console.log("FormData madeeeeeee:", {
                  uri: file?.assets[0].uri,
                  name: file?.assets[0].name,
                  type: file?.assets[0].mimeType,
                });

                const response = await Axios.post(
                  "https://api.tech23.net/fileupload/uploadImage",
                  formData,
                  {
                    headers: {
                      "Content-Type": "multipart/form-data",
                      // "auth-token": userDetails.authenticationToken,
                      "session-token": SessionToken,
                    },
                  }
                );

                console.log("Upload response:", response.data);

                if (i === selectedFiles.length - 1) {
                  handleSubmit(response.data);
                  setSubmitIsLoading(false);
                }
              }
            } catch (error) {
              setSubmitIsLoading(false);
              console.error("Error uploading file:", error.message);
              Alert.alert("Error uploading file");
            }
          },
        },
      ]
    );
  };

  const handleSubmit = async (urlPass) => {
    // Validate required fields before showing the confirmation alert

    setIsLoading(true);
    const payload = {
      CLIENTID: Number(userDetails?.OM_CLIENT_ID) || "",
      KYC: "DOC 1",
      IMAGEURL: urlPass || "",
      REFNO: refNo || "",
      ISSUEDATE: issueDate || "",
      EXPIRYDATE: expiryDate || "",
      CREATEDBY: Number(userDetails?.OM_CLIENT_ID) || "",
      SUCCESS_STATUS: "",
      ERROR_STATUS: "",
    };

    try {
      const response = await Axios.post(
        `${BASEURL_Global}/globalSPHandler?spname=827`,
        payload,
        {
          headers: {
            // "auth-token": userDetails.authenticationToken,
            "session-token": SessionToken,
          },
        }
      );

      if (response.data.message === "Document Saved") {
        Alert.alert("Success", "Your KYC is logged");
      } else {
        Alert.alert("Error", "Internal server error. Please try again");
      }
    } catch (error) {
      console.error("Error submitting KYC:", error);
      Alert.alert("Error", "Failed to submit KYC.");
    }

    setIsLoading(false);
  };
  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>Signup</Text>

      <Text style={styles.label}>Reference No:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter REFNO"
        value={refNo}
        onChangeText={setRefNo}
      />

      <Text style={styles.label}>Issue Date:</Text>
      <TouchableOpacity
        style={styles.dateInput}
        onPress={() => setShowIssuePicker(true)}
      >
        <Text>{formatDate(issueDate)}</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Expiry Date:</Text>
      <TouchableOpacity
        style={styles.dateInput}
        onPress={() => setShowExpiryPicker(true)}
      >
        <Text>{formatDate(expiryDate)}</Text>
      </TouchableOpacity>

      {/* Modals */}
      <CustomDatePicker
        visible={showIssuePicker}
        onClose={() => setShowIssuePicker(false)}
        onDateSelect={(date) => setIssueDate(date)}
      />
      <CustomDatePicker
        visible={showExpiryPicker}
        onClose={() => setShowExpiryPicker(false)}
        onDateSelect={(date) => setExpiryDate(date)}
      />

      <View>
        <Text style={styles.label}>KYCDocType:</Text>
        <SelectDropdown
          data={KYCDocTypeList}
          search={true}
          style={{ width: "100%" }}
          defaultButtonText="Select KYCDocType"
          onSelect={(selectedItem, index) => {
            setSelectedKYCDocType(selectedItem.KYCDocType); // Assuming KYCDocType is the key in your KYCDocType data
          }}
          buttonTextAfterSelection={(selectedItem) => selectedItem.KYCDocType} // Display selected KYCDocType
          rowTextForSelection={(item) => item.KYCDocType} // Display KYCDocType in dropdown list
          renderButton={(selectedItem, isOpened) => (
            <View style={styles.dropdownButtonStyle}>
              <Icon name="map-marker" style={styles.dropdownButtonIconStyle} />
              <Text style={styles.dropdownButtonTxtStyle}>
                {(selectedItem && selectedItem.KYCDocType) ||
                  "Select KYCDocType"}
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
              <Icon name="map-marker" style={styles.dropdownItemIconStyle} />
              <Text style={styles.dropdownItemTxtStyle}>{item.KYCDocType}</Text>
            </View>
          )}
          showsVerticalScrollIndicator={false}
          dropdownStyle={styles.dropdownMenuStyle}
        />

        <View>
          {selectedFiles.length !== 1 && (
            <TouchableOpacity
              style={[styles.button, styles.KYCsButton]}
              onPress={handleChooseFile}
            >
              <Text style={styles.buttonText}>Choose File</Text>
            </TouchableOpacity>
          )}
          <View>
            {selectedFiles.length > 0 &&
              selectedFiles.map((file, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 30,
                  }}
                >
                  <Text style={styles.label}>{file?.assets?.[0]?.name}</Text>

                  <TouchableOpacity onPress={() => handleDeleteFile(file)}>
                    <Text style={{ marginLeft: 10, marginBottom: 10 }}>
                      <AntDesign name="delete" size={24} color="black" />
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
          </View>
        </View>
        {!SubmitIsLoading ? (
          <TouchableOpacity
            style={[styles.button, styles.submitButton]}
            onPress={handleSubmitFile}
          >
            <Text style={styles.buttonText}>Submit File</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.button, styles.submitButton]}>
            <Text style={styles.buttonText}>Saving File...</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 30,
    color: "#1a1a1a",
    textAlign: "center",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#ffffff", // White background for entire ScrollView
  },
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: "#ffffff", // White background for content container
  },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  section: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: "bold" },
  text: { fontSize: 16, marginBottom: 5 },
  input: { borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 5 },
  textKYCDocType: {
    borderWidth: 1,
    padding: 8,
    height: 100,
    textAlignVertical: "top",
    borderRadius: 5,
  },
  KYCItem: {
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0056b3",
    textAlign: "center",
    marginVertical: 10,
  },
  rightAlignedText: {
    textAlign: "right", // Right-aligns text
    paddingRight: 20,
  },
  searchFilterSection: {
    marginBottom: 20,
  },
  searchInput: {
    padding: 10,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  head: { backgroundColor: "#f1f888" },
  text: { margin: 6 },
  dataWrapper: { marginTop: -1, paddingBottom: 200, maxHeight: 700 },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  submitButton: {
    backgroundColor: "#ffcccc", // Light red
    marginVertical: 15,
  },
  KYCsButton: {
    marginVertical: 15,

    backgroundColor: "#ccffcc", // Light green
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  picker: {
    height: 40,
    width: 400,
    marginBottom: 20,
    marginTop: 5,
    borderColor: "#ddd",
    borderWidth: 1,
    backgroundColor: "#f9f9f9",
  },
  dropdownButtonStyle: {
    width: 350,
    height: 40,
    backgroundColor: "#E9ECEF",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: "#151E26",
  },
  dropdownButtonArrowStyle: {
    fontSize: 28,
  },
  dropdownButtonIconStyle: {
    fontSize: 20,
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
  container: {
    padding: 20,
  },
  label: {
    marginTop: 15,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    marginTop: 4,
  },
});

export default KYC;
