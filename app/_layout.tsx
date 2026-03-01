import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import React, { useEffect, useState } from "react";
import { authService } from "@/services/authService";

export default function RootLayout() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const u = await authService.getCurrentUser();
      if (!mounted) return;
      setUser(u);
      setLoading(false);
    })();

    const subscription: any = authService.onAuthStateChange((u: any) => {
      setUser(u);
    });

    return () => {
      mounted = false;
      if (subscription && typeof subscription.unsubscribe === "function") {
        subscription.unsubscribe();
      }
    };
  }, []);

  if (loading) {
    return (
      <GestureHandlerRootView className="flex-1">
        <SafeAreaProvider>
          <StatusBar style="light" />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          {!user && <Stack.Screen name="(auth)" options={{ headerShown: false }} />}

          {user && <Stack.Screen name="(tabs)" options={{ headerShown: false }} />}
          {user && <Stack.Screen name="property/[id]" options={{ headerShown: false }} />}
          {user && <Stack.Screen name="agent/[id]" options={{ headerShown: false }} />}
          {user && <Stack.Screen name="search" options={{ headerShown: false }} />}
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

