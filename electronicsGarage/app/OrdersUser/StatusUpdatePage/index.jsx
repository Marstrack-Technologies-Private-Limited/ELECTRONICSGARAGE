import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
  Dimensions,
} from "react-native";
import Navbar from "../../../components/Navbar";

const { height } = Dimensions.get("window");

const StatusUpdate = () => {
  const [form, setForm] = useState({
    scheduleNumber: "",
    visitNumber: "",
    date: "",
    time: "",
    discussion: "",
    personMet: "",
    pitch: "",
    feedback: "",
    status: "",
    nextDate: "",
    nextTime: "",
    task: "",
    newScheduleNumber: "",
  });

  // Modals
  const [dateModalVisible, setDateModalVisible] = useState(false);
  const [timeModalVisible, setTimeModalVisible] = useState(false);
  const [activePicker, setActivePicker] = useState(null); // "visit" or "next"

  // Temp selections inside modal
  const [tempDate, setTempDate] = useState({
    day: null,
    month: null,
    year: null,
  });
  const [tempTime, setTempTime] = useState({ hour: null, minute: null });

  // Date & Time picker data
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

  // Open picker modals
  const openDatePicker = (field) => {
    setActivePicker(field); // "visit" or "next"
    setTempDate({ day: null, month: null, year: null });
    setDateModalVisible(true);
  };
  const openTimePicker = (field) => {
    setActivePicker(field); // "visit" or "next"
    setTempTime({ hour: null, minute: null });
    setTimeModalVisible(true);
  };

  // Handle Status
  const handleStatusChange = (status) => {
    let newSchedule = "";
    if (
      status === "Schedule another day meeting" ||
      status === "To provide a Proposal"
    ) {
      newSchedule = "SCH-" + Math.floor(1000 + Math.random() * 9000);
    }
    setForm((prev) => ({ ...prev, status, newScheduleNumber: newSchedule }));
  };

  const handleSubmit = () => {
    console.log("Form Data:", form);
    alert("✅ Status updated successfully!");
  };

  // Picker Modal
  const renderPickerModal = (type) => {
    const isDate = type === "date";
    const visible = isDate ? dateModalVisible : timeModalVisible;
    if (!visible) return null;

    const data = isDate ? { days, months, years } : { hours, minutes };
    const tempValues = isDate ? tempDate : tempTime;
    const setTempValues = isDate ? setTempDate : setTempTime;

    return (
      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Close Icon */}
            <TouchableOpacity
              onPress={() =>
                isDate ? setDateModalVisible(false) : setTimeModalVisible(false)
              }
              style={{ position: "absolute", top: 10, right: 10 }}
            >
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.modalTitle}>
              {isDate ? "Select Date" : "Select Time"}
            </Text>

            <View style={styles.pickerRow}>
              {(isDate ? ["day", "month", "year"] : ["hour", "minute"]).map(
                (field) => (
                  <FlatList
                    key={field}
                    data={data[field + "s"]}
                    keyExtractor={(item) => item.toString()}
                    style={styles.pickerColumn}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.pickerItem,
                          tempValues[field] === item && {
                            backgroundColor: "#007BFF",
                          },
                        ]}
                        onPress={() =>
                          setTempValues((prev) => ({ ...prev, [field]: item }))
                        }
                      >
                        <Text
                          style={{
                            textAlign: "center",
                            color: tempValues[field] === item ? "#fff" : "#000",
                          }}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                )
              )}
            </View>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                if (isDate) {
                  const { day, month, year } = tempDate;
                  if (!day || !month || !year) {
                    alert("Select full date!");
                    return;
                  }
                  const dateStr = `${day}-${month}-${year}`;
                  if (activePicker === "visit")
                    setForm({ ...form, date: dateStr });
                  else if (activePicker === "next")
                    setForm({ ...form, nextDate: dateStr });
                  setDateModalVisible(false);
                } else {
                  const { hour, minute } = tempTime;
                  if (hour === null || minute === null) {
                    alert("Select full time!");
                    return;
                  }
                  const timeStr = `${hour}:${minute}`;
                  if (activePicker === "visit")
                    setForm({ ...form, time: timeStr });
                  else if (activePicker === "next")
                    setForm({ ...form, nextTime: timeStr });
                  setTimeModalVisible(false);
                }
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Navbar />
      <Text style={styles.header}>Status Update of the Schedule</Text>

      {/* Schedule Number */}
      <Text style={styles.label}>Schedule Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Schedule Number"
        value={form.scheduleNumber}
        onChangeText={(val) => setForm({ ...form, scheduleNumber: val })}
      />

      {/* Visit Number */}
      <Text style={styles.label}>Visit Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Visit Number"
        value={form.visitNumber}
        onChangeText={(val) => setForm({ ...form, visitNumber: val })}
      />

      {/* Date & Time */}
      <Text style={styles.label}>Date of Visit</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => openDatePicker("visit")}
      >
        <Text>{form.date || "Select Date"}</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Time of Visit</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => openTimePicker("visit")}
      >
        <Text>{form.time || "Select Time"}</Text>
      </TouchableOpacity>

      {renderPickerModal("date")}
      {renderPickerModal("time")}

      {/* Discussion Points */}
      <Text style={styles.label}>Discussion Points</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        multiline
        placeholder="Enter Discussion Points"
        value={form.discussion}
        onChangeText={(val) => setForm({ ...form, discussion: val })}
      />

      {/* Person Met */}
      <Text style={styles.label}>Person Met</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Name of Person Met"
        value={form.personMet}
        onChangeText={(val) => setForm({ ...form, personMet: val })}
      />

      {/* Product / Service Pitch */}
      <Text style={styles.label}>Product / Service Pitch</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Pitch"
        value={form.pitch}
        onChangeText={(val) => setForm({ ...form, pitch: val })}
      />

      {/* Client Feedback */}
      <Text style={styles.label}>Client Feedback</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        multiline
        placeholder="Enter Feedback"
        value={form.feedback}
        onChangeText={(val) => setForm({ ...form, feedback: val })}
      />

      {/* Status */}
      <Text style={styles.label}>Status</Text>
      {[
        "Interested",
        "Schedule another day meeting",
        "To provide a Proposal",
        "Gave order",
      ].map((status) => (
        <TouchableOpacity
          key={status}
          style={[
            styles.statusOption,
            form.status === status && { backgroundColor: "#007BFF" },
          ]}
          onPress={() => handleStatusChange(status)}
        >
          <Text style={{ color: form.status === status ? "#fff" : "#000" }}>
            {status}
          </Text>
        </TouchableOpacity>
      ))}

      {/* Conditional Fields */}
      {form.status === "Schedule another day meeting" && (
        <>
          <Text style={styles.label}>Next Date</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => openDatePicker("next")}
          >
            <Text>{form.nextDate || "Select Next Date"}</Text>
          </TouchableOpacity>

          <Text style={styles.label}>Next Time</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => openTimePicker("next")}
          >
            <Text>{form.nextTime || "Select Next Time"}</Text>
          </TouchableOpacity>
        </>
      )}

      {form.status === "To provide a Proposal" && (
        <>
          <Text style={styles.label}>Task</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Task: Share Proposal"
            value={form.task}
            onChangeText={(val) => setForm({ ...form, task: val })}
          />
        </>
      )}

      {/* Auto new Schedule Number */}
      {form.newScheduleNumber ? (
        <Text style={styles.newSchedule}>
          New Schedule Number: {form.newScheduleNumber}
        </Text>
      ) : null}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Save Status</Text>
      </TouchableOpacity>
      <Text style={{ marginBottom: 50 }}></Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 15 },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007BFF",
    marginBottom: 20,
  },
  label: { fontWeight: "600", marginVertical: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  statusOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  newSchedule: { color: "#008000", fontWeight: "600", marginVertical: 10 },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    height: height * 0.7,
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  pickerRow: { flexDirection: "row", justifyContent: "space-between", flex: 1 },
  pickerColumn: { flex: 1 },
  pickerItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },
  pickerText: { textAlign: "center" },
  modalButton: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
});

export default StatusUpdate;
