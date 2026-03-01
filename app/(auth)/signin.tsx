import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, Alert } from "react-native";
import { Link, useRouter } from "expo-router";
import { authService } from "@/services/authService";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Please enter both email and password");
      return;
    }
    setLoading(true);
    const res = await authService.signIn(email, password);
    setLoading(false);
    if (res.success && res.user) {
      // navigate to root so layout will switch
      router.replace("/");
    } else {
      Alert.alert("Sign in failed", res.error?.message || "Unknown error");
    }
  };

  return (
    <View className="flex-1 bg-gray-900 px-6 justify-center">
      <Text className="text-white text-3xl font-bold mb-8">Sign In</Text>

      <TextInput
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-4 border border-gray-700"
        placeholder="Email"
        placeholderTextColor="#999"
      />

      <TextInput
        autoCapitalize="none"
        value={password}
        onChangeText={setPassword}
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-6 border border-gray-700"
        placeholder="Password"
        placeholderTextColor="#999"
        secureTextEntry
      />

      <TouchableOpacity
        disabled={loading}
        onPress={handleSignIn}
        className="bg-blue-600 py-3 rounded-lg mb-4"
      >
        <Text className="text-white text-center font-semibold text-lg">
          {loading ? "Signing in..." : "Sign In"}
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-center items-center">
        <Text className="text-gray-400">Don't have an account? </Text>
        <Link href="/(auth)/signup">
          <Text className="text-blue-400 font-semibold">Sign Up</Text>
        </Link>
      </View>
    </View>
  );
}
