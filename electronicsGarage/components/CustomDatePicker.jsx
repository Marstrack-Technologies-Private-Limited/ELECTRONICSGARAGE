// CustomDatePicker.js
import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const CustomDatePicker = ({ visible, onClose, onDateSelect }) => {
  const [pickerMode, setPickerMode] = useState("date"); // 'date', 'month', 'year'
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [displayDate, setDisplayDate] = useState(new Date());

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getDaysInMonth = (year, month) =>
    new Date(year, month + 1, 0).getDate();

  const years = Array.from(
    { length: 100 },
    (_, i) => new Date().getFullYear() - i
  );

  const handleDateSelect = (day) => {
    const newDate = new Date(displayDate);
    newDate.setDate(day);
    setSelectedDate(newDate);
    onDateSelect(newDate);
    onClose();
  };

  const handleMonthSelect = (monthIndex) => {
    const newDate = new Date(displayDate);
    newDate.setMonth(monthIndex);
    setDisplayDate(newDate);
    setPickerMode("date");
  };

  const handleYearSelect = (year) => {
    const newDate = new Date(displayDate);
    newDate.setFullYear(year);
    setDisplayDate(newDate);
    setPickerMode("date");
  };

  const renderDateView = () => {
    const days = getDaysInMonth(
      displayDate.getFullYear(),
      displayDate.getMonth()
    );
    return (
      <View style={styles.gridContainer}>
        {Array.from({ length: days }, (_, i) => (
          <TouchableOpacity
            key={i + 1}
            style={styles.dayCell}
            onPress={() => handleDateSelect(i + 1)}
          >
            <Text>{i + 1}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderMonthView = () => (
    <View style={styles.gridContainer}>
      {months.map((month, idx) => (
        <TouchableOpacity
          key={month}
          style={styles.dayCell}
          onPress={() => handleMonthSelect(idx)}
        >
          <Text>{month.slice(0, 3)}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderYearView = () => (
    <ScrollView style={{ maxHeight: 200 }}>
      {years.map((year) => (
        <TouchableOpacity
          key={year}
          style={styles.yearCell}
          onPress={() => handleYearSelect(year)}
        >
          <Text>{year}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setPickerMode("month")}>
              <Text style={styles.headerText}>
                {months[displayDate.getMonth()]}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setPickerMode("year")}>
              <Text style={styles.headerText}>{displayDate.getFullYear()}</Text>
            </TouchableOpacity>
          </View>

          {pickerMode === "date" && renderDateView()}
          {pickerMode === "month" && renderMonthView()}
          {pickerMode === "year" && renderYearView()}

          <TouchableOpacity onPress={onClose} style={{ marginTop: 10 }}>
            <Text style={{ color: "#007AFF", textAlign: "center" }}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    width: 300,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  headerText: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#007AFF",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  dayCell: {
    width: "20%",
    padding: 8,
    alignItems: "center",
    marginVertical: 4,
  },
  yearCell: {
    padding: 10,
    alignItems: "center",
  },
});

export default CustomDatePicker;
