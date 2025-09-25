import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Colors } from "@/constants/Colors";
import axios from "axios";
import { useDispatch } from "react-redux";
import { login } from "../../../Redux/userSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [servererror, setserverError] = useState("");
  const [selectedMode, setSelectedMode] = useState("DRIVER"); // Default mode
  const BASEURL = "https://api.tech23.net/logistics";
  const BASEURL_Global = "https://devapi.tech23.net/global";
  const [SessionToken, setSessionToken] = useState("");
  useEffect(() => {
    const fetchToken = async () => {
      await AsyncStorage.setItem(
        "session-token",
        "  ZmYwOWY2OGRlNTRkMTcwZjM0MDVhMTcyZGJhNDllMGI6ZTQzNDhlMWE1M2EwZThlNWM5N2ExMDNhYzhkNzA3NmUvZmYwOWY2OGRlNTRkMTcwZjM0MDVhMTcyZGJhNDllMGI6NzI4YTMyNjBhNzlmYjg1MWMyODNkOGY0ODY1OTQxZmEvZmYwOWY2OGRlNTRkMTcwZjM0MDVhMTcyZGJhNDllMGI6MWM4YjNjMmVlMTUyNDczMmIxNmRiNzJiZTllYzYwNjAvZmYwOWY2OGRlNTRkMTcwZjM0MDVhMTcyZGJhNDllMGI6MmRmN2I5YzViNTQ5OTkzOTAyNDIyYTU0NjQ2YzQ4YWU="
      );

      const token = await AsyncStorage.getItem("session-token");
      setSessionToken(token);
      // Use it in an API header or validation
    };

    fetchToken();
  }, []);
  useEffect(() => {
    const fetchToken = async () => {
      const token = await AsyncStorage.getItem("session-token");
      console.log("Session token:", token);
      // Use it in an API header or validation
    };

    fetchToken();
  }, []);
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in both email and password.");
      return;
    }

    setLoading(true);

    try {
      console.log({
        email,
        password,
      });
      console.log(
        `${BASEURL_Global}/globalViewHandler?viewname=821&OM_CLIENT_EMAIL_ADDRESS=${email}&OM_CLIENT_PASSWORD=${password}`
      );
      const response = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=821&OM_CLIENT_EMAIL_ADDRESS=${email}&OM_CLIENT_PASSWORD=${password}`,
        {
          headers: {
            // "auth-token": authToken,
            "session-token": SessionToken,
          },
        }
      );
      if (response.data.length > 0) {
        dispatch(login(response?.data?.[0]));
        router.push("/auth/LandingPage");
      } else {
        Alert.alert("Login Failed", "Invalid credentials.");
        router.push("/auth/LandingPage");
      }
    } catch (error) {
      console.error("Login Error:", error);
      if (error.response) {
        switch (error.response.status) {
          case 501:
          case 500:
            setserverError("Internal server error");
            break;
          case 503:
            setserverError("App under construction");
            break;
          case 401:
            setserverError("Wrong username or password");
            break;
          case 403:
            setserverError("User connected from another terminal");
            break;
          default:
            setserverError("Something went wrong");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={{ marginBottom: 20 }}
      >
        <Ionicons name="arrow-back" size={30} color={Colors.BLACK} />
      </TouchableOpacity>

      <Text style={styles.title}>Let's Sign You In</Text>

      <View style={styles.inputContainer}>
        <Text>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholder="Enter your email"
        />
      </View>

      <View>
        <Text>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!passwordVisible}
            style={styles.input}
            placeholder="Enter your password"
          />
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={styles.icon}
          >
            <Ionicons
              name={passwordVisible ? "eye" : "eye-off"}
              size={24}
              color={Colors.GRAY}
            />
          </TouchableOpacity>
        </View>
      </View>

      {servererror && <Text style={{ color: "red" }}>{servererror}</Text>}

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Loging in..." : "Sign in"}
        </Text>
      </TouchableOpacity>

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TouchableOpacity
          style={styles.buttonBlack}
          onPress={() => router.push("/auth/ForgotPassword")}
        >
          <Text style={styles.buttonTextBlack}>Forgot Password</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonBlack}
          onPress={() => router.push("/auth/AutoLogout")}
        >
          <Text style={styles.buttonTextBlack}>Auto Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    paddingTop: 20,
    backgroundColor: Colors.WHITE,
    height: "100%",
  },
  title: {
    fontFamily: "outfit-bold",
    fontSize: 20,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.GRAY,
    marginBottom: 30,
  },
  inputContainer: {
    marginVertical: 10,
  },
  input: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 15,
    marginVertical: 10,
    width: "100%",
  },
  passwordContainer: {
    position: "relative",
  },
  icon: {
    position: "absolute",
    right: 15,
    top: "50%",
    transform: [{ translateY: -12 }],
  },
  button: {
    padding: 15,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 99,
    marginTop: "5%",
  },
  buttonText: {
    fontSize: 16,
    color: Colors.WHITE,
    textAlign: "center",
  },
  buttonBlack: {
    marginTop: "5%",
    borderBottomWidth: 1,
    color: Colors.PRIMARY,
  },
  buttonTextBlack: {
    fontSize: 16,
    textAlign: "center",
  },

  // New styles for login mode selection
  modeContainer: {
    flexDirection: "row",
    // flexWrap: "wrap", // Allow wrapping
    justifyContent: "space-around", // Center items
  },

  modeButton: {
    padding: 5,
    borderWidth: 1,
    borderColor: Colors.PRIMARY,
    borderRadius: 10,
    margin: 2, // Reduce margin for better wrapping
    alignItems: "center",
    minWidth: 60, // Set minimum width to avoid shrinking too much
  },

  selectedModeButton: {
    backgroundColor: Colors.PRIMARY,
  },
  modeButtonText: {
    color: Colors.PRIMARY,
    fontWeight: "bold",
  },
  selectedModeButtonText: {
    color: Colors.WHITE, // Change text color to white when selected
    fontWeight: "bold",
  },
});
