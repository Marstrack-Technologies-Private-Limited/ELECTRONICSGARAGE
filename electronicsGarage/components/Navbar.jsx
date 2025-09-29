// components/Navbar.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { useRouter } from "expo-router";
import Icon from "react-native-vector-icons/FontAwesome";

const Navbar = () => {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current; // animated height

  const menuItems = [
    { label: "Schedule a Site Visit", path: "/OrdersUser/ScheduleVisit" },
    { label: "My Notes", path: "/OrdersUser/MyNotes" },
    { label: "My Targets Vs Actuals", path: "/OrdersUser/MyTargetsChart" },
    {
      label: "My Leads and Status Updates",
      path: "/OrdersUser/StatusUpdatePage",
    },
  ];

  const toggleMenu = () => {
    if (menuOpen) {
      // close
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start(() => setMenuOpen(false));
    } else {
      setMenuOpen(true);
      // open to content height
      Animated.timing(slideAnim, {
        toValue: menuItems.length * 55, // each item height
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  return (
    <View style={{ zIndex: 100 }}>
      {/* Fixed Navbar */}
      <View style={styles.navbar}>
        <Text style={styles.companyName}>🏢 My Company</Text>
        <TouchableOpacity onPress={toggleMenu}>
          <Icon name={menuOpen ? "close" : "bars"} size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Absolute Menu Overlay */}
      {menuOpen && (
        <Animated.View style={[styles.menuOverlay, { height: slideAnim }]}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => {
                toggleMenu();
                router.push(item.path);
              }}
            >
              <Text style={styles.menuText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "#007BFF",
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 101,
    paddingTop: 40,
  },
  companyName: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  menuOverlay: {
    position: "absolute",
    top: 80, // just below the navbar
    left: 0,
    right: 0,
    backgroundColor: "#0056b3",
    overflow: "hidden",
    zIndex: 99,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#3399FF",
  },
  menuText: {
    color: "#fff",
    fontSize: 16,
  },
});

export default Navbar;
