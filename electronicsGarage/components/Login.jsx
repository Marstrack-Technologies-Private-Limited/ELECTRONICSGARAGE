import { Text, View, Image, StyleSheet, TouchableOpacity } from "react-native";
import React, { Component } from "react";
import { Colors } from "@/constants/Colors";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  return (
    <View>
      <Image
        style={{ width: "100%", height: 450 }}
        source={require("../assets/images/image.png")}
      />

      <View style={styles.container}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/auth/login")}
        >
          <Text
            style={{
              fontSize: 20,
              color: Colors.WHITE,
              textAlign: "center",
            }}
          >
            Sign In
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonBlack}
          onPress={() => router.push("/auth/CompanySelect")}
          // onPress={() => router.push("/auth/signup")}
        >
          <Text
            style={{
              fontSize: 20,
              textAlign: "center",
            }}
          >
            Sign up
          </Text>
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 20,
            fontFamily: "outfit-bold",
            textAlign: "center",
            marginTop: 20,
          }}
        >
          Electronic Garage{" "}
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "outfit",
            textAlign: "center",
            paddingTop: 15,
          }}
        >
          Your one-stop solution for vehicle parts, services, and orders — all
          in one app. Browse, order, and manage your garage needs seamlessly
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.WHITE,
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 25,
    paddingHorizontal: 50,
    height: "100%",
  },
  button: {
    padding: 10,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 99,
    marginTop: "5%",
  },
  buttonBlack: {
    padding: 10,
    borderRadius: 99,
    marginTop: "5%",
    borderWidth: 1,
  },
});
