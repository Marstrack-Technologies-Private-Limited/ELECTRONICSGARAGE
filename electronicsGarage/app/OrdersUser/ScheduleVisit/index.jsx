import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Navbar from "../../../components/Navbar";

const ScheduleVisit = () => {
  const [scheduleNumber, setScheduleNumber] = useState("");
  const [city, setCity] = useState("");
  const [clientName, setClientName] = useState("");
  const [pitch, setPitch] = useState("");
  const [person, setPerson] = useState("");
  const [contact, setContact] = useState({ email: "", name: "", mobile: "" });
  const [geoLocation, setGeoLocation] = useState("");

  const [date, setDate] = useState({
    day: 1,
    month: 1,
    year: new Date().getFullYear(),
  });
  const [time, setTime] = useState({ hour: 0, minute: 0 });

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(""); // 'date' or 'time'

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const years = Array.from(
    { length: 10 },
    (_, i) => new Date().getFullYear() + i
  );
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  const openModal = (type) => {
    setModalType(type);
    setModalVisible(true);
  };

  const handleDateTimeSelect = (selected) => {
    if (modalType === "date") setDate(selected);
    else if (modalType === "time") setTime(selected);
    setModalVisible(false);
  };

  const handleSave = () => {
    const visitData = {
      scheduleNumber,
      date: `${date.day}-${months[date.month - 1]}-${date.year}`,
      time: `${time.hour.toString().padStart(2, "0")}:${time.minute
        .toString()
        .padStart(2, "0")}`,
      city,
      clientName,
      pitch,
      person,
      contact,
      geoLocation,
    };
    console.log("Visit Scheduled:", visitData);
    alert("✅ Site visit saved successfully!");
  };

  // Custom date picker component
  const DatePickerModal = () => {
    const [temp, setTemp] = useState(date);

    return (
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            {modalType === "date" ? (
              <>
                <Text style={styles.modalTitle}>Select Date</Text>
                <View style={styles.pickerRow}>
                  <FlatList
                    horizontal
                    data={days}
                    keyExtractor={(item) => item.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.pickerItem,
                          temp.day === item && styles.selectedItem,
                        ]}
                        onPress={() => setTemp({ ...temp, day: item })}
                      >
                        <Text>{item}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
                <View style={styles.pickerRow}>
                  <FlatList
                    horizontal
                    data={months.map((m, i) => ({ label: m, value: i + 1 }))}
                    keyExtractor={(item) => item.value.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.pickerItem,
                          temp.month === item.value && styles.selectedItem,
                        ]}
                        onPress={() => setTemp({ ...temp, month: item.value })}
                      >
                        <Text>{item.label}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
                <View style={styles.pickerRow}>
                  <FlatList
                    horizontal
                    data={years}
                    keyExtractor={(item) => item.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.pickerItem,
                          temp.year === item && styles.selectedItem,
                        ]}
                        onPress={() => setTemp({ ...temp, year: item })}
                      >
                        <Text>{item}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </>
            ) : (
              <>
                <Text style={styles.modalTitle}>Select Time</Text>
                <View style={styles.pickerRow}>
                  <FlatList
                    horizontal
                    data={hours}
                    keyExtractor={(item) => item.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.pickerItem,
                          temp.hour === item && styles.selectedItem,
                        ]}
                        onPress={() => setTemp({ ...temp, hour: item })}
                      >
                        <Text>{item.toString().padStart(2, "0")}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
                <View style={styles.pickerRow}>
                  <FlatList
                    horizontal
                    data={minutes}
                    keyExtractor={(item) => item.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.pickerItem,
                          temp.minute === item && styles.selectedItem,
                        ]}
                        onPress={() => setTemp({ ...temp, minute: item })}
                      >
                        <Text>{item.toString().padStart(2, "0")}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </>
            )}
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => handleDateTimeSelect(temp)}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Confirm</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.modalButton,
                { backgroundColor: "#ccc", marginTop: 5 },
              ]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{ color: "#000", fontWeight: "bold" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={80}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Navbar />
        <Text style={styles.header}>📅 Schedule a Site Visit</Text>

        <Text style={styles.label}>Schedule Number</Text>
        <TextInput
          style={styles.input}
          value={scheduleNumber}
          onChangeText={setScheduleNumber}
          placeholder="Enter schedule number"
        />

        <Text style={styles.label}>Date of Visit</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => openModal("date")}
        >
          <Text>
            {date.day}-{months[date.month - 1]}-{date.year}
          </Text>
        </TouchableOpacity>

        <Text style={styles.label}>Time of Visit</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => openModal("time")}
        >
          <Text>
            {time.hour.toString().padStart(2, "0")}:
            {time.minute.toString().padStart(2, "0")}
          </Text>
        </TouchableOpacity>

        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="Enter city"
        />

        <Text style={styles.label}>Client Name</Text>
        <TextInput
          style={styles.input}
          value={clientName}
          onChangeText={setClientName}
          placeholder="Enter client name"
        />

        <Text style={styles.label}>Pitch Description</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value={pitch}
          onChangeText={setPitch}
          multiline
          placeholder="Enter pitch"
        />

        <Text style={styles.label}>Name of Person to Meet</Text>
        <TextInput
          style={styles.input}
          value={person}
          onChangeText={setPerson}
          placeholder="Enter name"
        />

        <Text style={styles.label}>Contact Email</Text>
        <TextInput
          style={styles.input}
          value={contact.email}
          onChangeText={(val) => setContact({ ...contact, email: val })}
          placeholder="Enter email"
        />

        <Text style={styles.label}>Contact Name</Text>
        <TextInput
          style={styles.input}
          value={contact.name}
          onChangeText={(val) => setContact({ ...contact, name: val })}
          placeholder="Enter contact name"
        />

        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          value={contact.mobile}
          onChangeText={(val) => setContact({ ...contact, mobile: val })}
          placeholder="Enter mobile"
        />

        <Text style={styles.label}>Geo Location (Map link)</Text>
        <TextInput
          style={styles.input}
          value={geoLocation}
          onChangeText={setGeoLocation}
          placeholder="Enter map link"
        />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Save</Text>
        </TouchableOpacity>

        <DatePickerModal />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 15, paddingBottom: 50 },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
    color: "#007BFF",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 5,
    color: "#444",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    width: "90%",
    borderRadius: 8,
    padding: 10,
    maxHeight: "60%",
  },
  pickerRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  pickerItem: {
    padding: 12,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    minWidth: 50,
    alignItems: "center",
  },
  selectedItem: { backgroundColor: "#007BFF", borderColor: "#007BFF" },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  modalButton: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
});
export default ScheduleVisit;
