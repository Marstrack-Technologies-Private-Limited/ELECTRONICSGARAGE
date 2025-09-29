import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import Navbar from "../../../components/Navbar";
import Icon from "react-native-vector-icons/FontAwesome";

const HomeScreen = () => {
  const router = useRouter();

  const newMenus = [
    {
      label: "Schedule a Site Visit",
      path: "/OrdersUser/ScheduleVisit",
      icon: "calendar",
    },
    { label: "My Notes", path: "/OrdersUser/MyNotes", icon: "sticky-note" },
    {
      label: "My Targets Vs Actuals",
      path: "/OrdersUser/MyTargetsChart",
      icon: "line-chart",
    },
    {
      label: "My Leads & Status Updates",
      path: "/OrdersUser/StatusUpdatePage",
      icon: "users",
    },
  ];

  const oldMenus = [
    {
      label: "Register Your Delivery Sites",
      path: "/OrdersUser/RegisterSite",
      icon: "map-marker",
    },
    { label: "View My Orders", path: "/OrdersUser/MyOrders", icon: "list-alt" },
    {
      label: "Place Order",
      path: "/OrdersUser/ProductList",
      icon: "shopping-cart",
    },
    {
      label: "KYC Document Updation",
      path: "/OrdersUser/KYCDocumentTypes",
      icon: "id-card",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Navbar */}
      <Navbar />

      {/* Page Title */}
      <Text style={styles.title}>👋 Welcome, Salesman!</Text>

      {/* New Menus */}
      <Text style={styles.sectionHeader}>📌 Sales Menus</Text>
      {newMenus.map((menu, index) => (
        <TouchableOpacity
          key={index}
          style={styles.menuButton}
          onPress={() => router.push(menu.path)}
        >
          <Icon name={menu.icon} size={20} color="#fff" style={styles.icon} />
          <Text style={styles.menuText}>{menu.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#333",
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 10,
    paddingHorizontal: 20,
    color: "#007BFF",
  },
  menuButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 20,
    marginBottom: 12,
    elevation: 2,
  },
  icon: {
    marginRight: 12,
  },
  menuText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default HomeScreen;
