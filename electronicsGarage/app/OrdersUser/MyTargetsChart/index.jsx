import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import Navbar from "../../../components/Navbar";

const { width } = Dimensions.get("window");

const MyTargetsChart = () => {
  const [chartType, setChartType] = useState("bar"); // 'bar' or 'line'

  // Dummy data
  const data = [
    { label: "Jan", target: 80, actual: 60 },
    { label: "Feb", target: 90, actual: 70 },
    { label: "Mar", target: 70, actual: 50 },
    { label: "Apr", target: 100, actual: 80 },
    { label: "May", target: 60, actual: 40 },
  ];

  const maxValue = Math.max(...data.map((d) => Math.max(d.target, d.actual)));

  // Scale for line chart points
  const chartHeight = 150;

  const renderBarChart = () => (
    <View style={styles.chartContainer}>
      {/* Y Axis */}
      <View style={styles.yAxis}>
        {[...Array(5)].map((_, i) => {
          const value = Math.round((maxValue / 5) * (5 - i));
          return (
            <View key={i} style={styles.yLabel}>
              <Text>{value}</Text>
            </View>
          );
        })}
      </View>

      {/* Bars */}
      <View style={styles.barsContainer}>
        {data.map((item, index) => (
          <View key={index} style={styles.barGroup}>
            <View style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: (item.target / maxValue) * chartHeight,
                    backgroundColor: "#007BFF",
                  },
                ]}
              />
              <View
                style={[
                  styles.bar,
                  {
                    height: (item.actual / maxValue) * chartHeight,
                    backgroundColor: "#28a745",
                    position: "absolute",
                    bottom: 0,
                    width: "100%",
                    opacity: 0.8,
                  },
                ]}
              />
            </View>
            <Text style={styles.xLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderLineChart = () => {
    const stepX = (width - 80) / (data.length - 1);

    return (
      <View style={styles.chartContainer}>
        {/* Y Axis */}
        <View style={styles.yAxis}>
          {[...Array(5)].map((_, i) => {
            const value = Math.round((maxValue / 5) * (5 - i));
            return (
              <View key={i} style={styles.yLabel}>
                <Text>{value}</Text>
              </View>
            );
          })}
        </View>

        {/* Points */}
        <View style={styles.barsContainer}>
          <View style={{ width: "100%", height: 150 }}>
            {data.map((item, index) => {
              const targetY = 150 - (item.target / maxValue) * 150;
              const actualY = 150 - (item.actual / maxValue) * 150;
              return (
                <React.Fragment key={`points-${index}`}>
                  {/* Target dot */}
                  <View
                    style={{
                      position: "absolute",
                      left: stepX * index - 5,
                      top: targetY - 5,
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#007BFF",
                    }}
                  />
                  {/* Actual dot */}
                  <View
                    style={{
                      position: "absolute",
                      left: stepX * index - 5,
                      top: actualY - 5,
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#28a745",
                    }}
                  />
                  {/* X-axis label */}
                  <Text
                    style={{
                      position: "absolute",
                      left: stepX * index - 10,
                      top: 150 + 5,
                      fontSize: 12,
                    }}
                  >
                    {item.label}
                  </Text>
                </React.Fragment>
              );
            })}
          </View>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Navbar />
      <Text style={styles.header}>My Targets Vs Actuals</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, chartType === "bar" && styles.activeTab]}
          onPress={() => setChartType("bar")}
        >
          <Text
            style={chartType === "bar" ? styles.activeTabText : styles.tabText}
          >
            Bar Chart
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, chartType === "line" && styles.activeTab]}
          onPress={() => setChartType("line")}
        >
          <Text
            style={chartType === "line" ? styles.activeTabText : styles.tabText}
          >
            Line Chart
          </Text>
        </TouchableOpacity>
      </View>

      {/* Chart */}
      {chartType === "bar" ? renderBarChart() : renderLineChart()}

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: "#007BFF" }]} />
          <Text>Target</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: "#28a745" }]} />
          <Text>Actual</Text>
        </View>
      </View>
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
    textAlign: "center",
  },
  chartContainer: { flexDirection: "row", paddingVertical: 20 },
  yAxis: { width: 40, justifyContent: "space-between" },
  yLabel: { height: 30, justifyContent: "center", alignItems: "center" },
  barsContainer: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
    alignItems: "flex-end",
  },
  barGroup: { alignItems: "center", width: (width - 80) / 5 },
  barWrapper: {
    width: "60%",
    height: 150,
    justifyContent: "flex-end",
    position: "relative",
  },
  bar: { width: "100%", borderRadius: 4 },
  xLabel: { marginTop: 6, fontSize: 12 },
  legend: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
  },
  legendColor: { width: 15, height: 15, marginRight: 5 },
  tabs: { flexDirection: "row", justifyContent: "center", marginBottom: 10 },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#007BFF",
    marginHorizontal: 5,
  },
  activeTab: { backgroundColor: "#007BFF" },
  tabText: { color: "#007BFF" },
  activeTabText: { color: "#fff" },
});

export default MyTargetsChart;
