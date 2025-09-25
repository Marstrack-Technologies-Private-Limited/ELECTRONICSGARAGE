// RootLayout.js
import { Provider } from "react-redux";
import { Stack } from "expo-router";
import { store } from "../Redux/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </Provider>
  );
}
