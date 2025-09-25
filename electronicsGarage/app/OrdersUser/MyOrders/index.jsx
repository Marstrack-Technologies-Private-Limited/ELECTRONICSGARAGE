import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Colors } from "@/constants/Colors";

import axios from "axios";
import { useSelector } from "react-redux";
import DateTimePicker from "@react-native-community/datetimepicker";
import moment from "moment";
import { Table, TableWrapper, Row } from "react-native-table-component";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ViewStatement = () => {
  const router = useRouter();

  const clientDetails = useSelector((state) => state.user.userDetails);
  console.log(clientDetails);
  const accesstoken = useSelector((state) => state);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Setting up default date ranges
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const formattedStartOfMonth = moment(startOfMonth).format("YYYY-MM-DD");
  const formattedToday = moment(today).format("YYYY-MM-DD");
  const [isLoading, setIsLoading] = useState(true);
  const [SessionToken, setSessionToken] = useState("");

  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [totalCR, setTotalCR] = useState(0);
  const [totalDR, setTotalDR] = useState(0);
  const [balance, setBalance] = useState(0);
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), 0, 1)
  );
  const [endDate, setEndDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [data, setData] = useState([]);
  const [count, setCount] = useState({});
  const [search, setSearch] = useState("");
  useEffect(() => {
    const fetchToken = async () => {
      const token = await AsyncStorage.getItem("session-token");
      setSessionToken(token);
      console.log(token);
      // Use it in an API header or validation
    };

    fetchToken();
  }, []);

  useEffect(() => {
    if (clientDetails && SessionToken) {
      handleSearch();
    }
  }, [clientDetails, SessionToken]);
  const handleSearch = () => {
    if (!clientDetails) {
      Alert.alert("Please select Item ");
      return;
    }

    setLoading(true);

    const BASEURL_Global = "https://devapi.tech23.net/global";

    setLoading(true);
    setIsLoading(true);
    setError("");
    console.log("SessionToken", SessionToken);
    axios
      .get(
        `${BASEURL_Global}/globalViewHandler?viewname=828&BUYERID=${clientDetails.OM_CLIENT_ID}`,
        {
          headers: {
            // "auth-token": authToken,
            "session-token": SessionToken,
          },
        }
      )
      .then((response) => {
        console.log("response.data--->", response.data);

        setData(response.data);
        setTableData(response.data);
        setLoading(false);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error during get request:", error);
        setError(error.message);
        setLoading(false);
        setIsLoading(false);
      });
  };
  useEffect(() => {
    setFilteredData(getFilteredAndSortedData());
  }, [tableData, searchTerm, startDate, endDate]);

  const getFilteredAndSortedData = () => {
    let filteredData = tableData;

    // Date filtering
    if (startDate && endDate) {
      filteredData = filteredData?.filter((item) => {
        // Parse item.ORDERDATE into a moment object for consistent comparison
        const itemDate = moment(item.ORDERDATE, "YYYY-MM-DD").startOf("day"); // Ensure it's only the date part

        // Compare the parsed date with the selected date range
        return itemDate.isBetween(
          moment(startDate).startOf("day"),
          moment(endDate).endOf("day"),
          null,
          "[]"
        );
      });
    }

    // Search filtering
    if (searchTerm) {
      const searchData = searchTerm.toLowerCase().split(" ")?.filter(Boolean);
      filteredData = filteredData?.filter((item) =>
        searchData.every((term) =>
          [
            "ORDERNO",
            "CLIENTNAME",
            "ITEMCODE",
            "ITEMNAME",
            "STATUSOFORDER",
          ].some((key) => String(item[key]).toLowerCase().includes(term))
        )
      );
    }

    return filteredData;
  };

  const tableHead = [
    "ORDER NO",
    "ORDER DATE",
    "CLIENT NAME",
    "ITEM CODE",
    "ITEM NAME",
    "QUANTITY",
    "AMOUNT",
    "STATUS",
  ];
  const widthArr = [100, 140, 160, 140, 250, 100, 120, 120];

  useEffect(() => {
    // Update counts when component mounts
    const updatedCounts = {};
    let runningCount = 0;
    filteredData?.forEach((item, index) => {
      const amount = parseFloat(item?.AMOUNT);
      runningCount =
        (count[index - 1] || 0) + (item?.DRCR === "DR" ? amount : -amount);
      updatedCounts[index] = runningCount;
    });
    setCount(updatedCounts);
  }, [filteredData]);
  const renderRow = (rowData, index) => {
    return (
      <TableWrapper
        key={index}
        style={{
          flexDirection: "row",
          backgroundColor: index % 2 === 0 ? "#fff" : "#f9f9f9",
        }}
      >
        <Text
          style={[
            styles.rowText,
            styles.rightAlignedText,
            ,
            { width: widthArr[0] },
          ]}
        >
          {rowData.ORDERNO}
        </Text>
        <Text style={[styles.rowText, { width: widthArr[1] }]}>
          {moment(rowData.ORDERDATE).format("DD-MM-YYYY")}
        </Text>
        <Text style={[styles.rowText, { width: widthArr[2] }]}>
          {rowData.CLIENTNAME}
        </Text>
        <Text style={[styles.rowText, { width: widthArr[3] }]}>
          {rowData.ITEMCODE}
        </Text>
        <Text style={[styles.rowText, { width: widthArr[4] }]}>
          {rowData.ITEMNAME}
        </Text>
        <Text
          style={[
            styles.rowText,
            styles.rightAlignedText,
            { width: widthArr[7] },
          ]}
        >
          {rowData.QTY || "0"}
        </Text>
        <Text
          style={[
            styles.rowText,
            styles.rightAlignedText,
            { width: widthArr[6] },
          ]}
        >
          {rowData.TOTALAMOUNT}
        </Text>
        <Text style={[styles.rowText, { width: widthArr[7] }]}>
          {rowData.STATUSOFORDER}
        </Text>
      </TableWrapper>
    );
  };
  return (
    <ScrollView style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "baseline",
          margin: 20,
        }}
      >
        <Text style={styles.title}>Order History :</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={30} color={Colors.BLACK} />
        </TouchableOpacity>
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <>
        {isLoading ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            style={{ marginTop: 200 }}
          />
        ) : (
          <View style={styles.sectionFilterData}>
            <View style={styles.searchFilterSection}>
              <Text>Search:</Text>
              <TextInput
                style={styles.searchInput}
                value={searchTerm}
                onChangeText={setSearchTerm}
                placeholder="Search..."
              />
            </View>
            <View style={styles.dateContainer}>
              <View style={styles.dateRow}>
                <Text style={styles.dateLabel}>From:</Text>
                <Text style={styles.dateText}>
                  {startDate.toLocaleDateString()}
                </Text>
                <TouchableOpacity
                  onPress={() => setShowStartPicker(true)}
                  style={styles.editIcon}
                >
                  <Text>✏️</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.dateRow}>
                <Text style={styles.dateLabel}>To:</Text>
                <Text style={styles.dateText}>
                  {endDate.toLocaleDateString()}
                </Text>
                <TouchableOpacity
                  onPress={() => setShowEndPicker(true)}
                  style={styles.editIcon}
                >
                  <Text>✏️</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.dateContainer}>
              <View style={styles.dateRow}>
                {showStartPicker && (
                  <DateTimePicker
                    value={startDate || new Date()}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowStartPicker(false);
                      if (selectedDate) setStartDate(selectedDate);
                    }}
                  />
                )}
              </View>
              <View style={styles.dateRow}>
                {showEndPicker && (
                  <DateTimePicker
                    value={endDate || new Date()}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowEndPicker(false);
                      if (selectedDate) setEndDate(selectedDate);
                    }}
                  />
                )}
              </View>
            </View>
            {data.length > 0 && (
              <ScrollView horizontal={true}>
                <View>
                  <Table
                    borderStyle={{ borderWidth: 1, borderColor: "#C1C0B9" }}
                  >
                    <Row
                      data={tableHead}
                      widthArr={widthArr}
                      style={styles.head}
                      textStyle={styles.text}
                    />
                    <ScrollView>
                      {filteredData.map((item, index) =>
                        renderRow(item, index)
                      )}
                    </ScrollView>
                  </Table>
                </View>
              </ScrollView>
            )}
          </View>
        )}
      </>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#1a1a1a",
    textAlign: "center",
  },
  dropdown: {
    marginTop: 10,
    borderColor: "#ccc",
    borderRadius: 5,
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    // marginVertical: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
  },

  sectionFilterData: {
    paddingHorizontal: 10,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "baseline",
    // marginBottom: 10,
    gap: 3,
  },
  dateText: {
    textAlign: "center",
    marginTop: 10,
  },
  errorText: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
  tableContainer: {
    marginTop: 30,
  },
  tableHeader: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  tableCell: {
    flex: 1,
    textAlign: "center",
    fontSize: 16,
  },
  tableContainer: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
  },
  tableHeader: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#ddd",
    paddingVertical: 8,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  //   tableCell: {
  //     flex: 1,
  //     textAlign: "center",
  //   },
  headerCell: {
    fontWeight: "bold",
    color: "#333",
  },
  wideColumn: {
    width: 300,
    textAlign: "center",
  },
  totalText: {
    color: "red",
  },
  dropdownButtonStyle: {
    width: "100%",
    height: 40,
    backgroundColor: "#E9ECEF",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  dropdownButtonIconStyle: {
    fontSize: 20,
    marginRight: 8,
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#151E26",
  },
  dropdownButtonArrowStyle: {
    fontSize: 28,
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
    fontSize: 14,
    fontWeight: "500",
    color: "#151E26",
  },
  dropdownMenuStyle: {
    backgroundColor: "#E9ECEF",
    borderRadius: 8,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0056b3",
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingRight: 20,
  },
  rightAlignedText: {
    textAlign: "right", // Right-aligns text
    paddingRight: 20,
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
  dataWrapper: { marginTop: -1, paddingBottom: 200, maxHeight: 500 },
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
  breakdownsButton: {
    backgroundColor: "#ccffcc", // Light green
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
});

export default ViewStatement;
