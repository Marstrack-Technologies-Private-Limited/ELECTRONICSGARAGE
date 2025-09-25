// components/Navbar.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome"; // Import the icon library
import { useRouter } from "expo-router";

const Navbar = () => {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <View style={styles.navbar}>
      <Text style={styles.navbarText}>{"Loyalty Program"}</Text>

      {/* Logout Button with Icon */}
      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Icon name="sign-out" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#007BFF",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 30,
  },
  navbarText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  logoutButton: {
    padding: 10,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Navbar;
