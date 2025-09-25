import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";

export default function ForgotPassword() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  const handleForgotPassword = () => {
    // Implement forgot password logic here (e.g., API call)
    console.log("Reset link sent to:", email);
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={28} color={Colors.BLACK} />
      </TouchableOpacity>

      {/* Header */}
      <Text style={styles.headerText}>Forgot Password</Text>

      {/* Subtitle */}
      <Text style={styles.subtitleText}>
        Don’t worry! Enter your email address, and we’ll send you a reset link.
      </Text>

      {/* Email Input */}
      <View style={{ marginVertical: 10 }}>
        <Text>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
        />
      </View>

      {/* Reset Button */}
      <TouchableOpacity style={styles.button} onPress={handleForgotPassword}>
        <Text style={styles.buttonText}>Send Reset Link</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    paddingTop: 60,
    backgroundColor: Colors.WHITE,
    height: "100%",
  },
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
  },
  headerText: {
    fontFamily: "outfit-bold",
    fontSize: 30,
    marginBottom: 10,
    paddingTop: 40,
  },
  subtitleText: {
    fontSize: 16,
    color: Colors.GRAY,
    marginBottom: 30,
  },
  input: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 15,
    marginVertical: 10,
    width: "100%",
  },
  button: {
    padding: 15,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 99,
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    color: Colors.WHITE,
    textAlign: "center",
  },
});
