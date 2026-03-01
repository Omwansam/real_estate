import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, Alert } from "react-native";
import { Link, useRouter } from "expo-router";
import { authService } from "@/services/authService";

export default function SignUp() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName || !email || !password) {
      Alert.alert("Please fill out all fields");
      return;
    }
    if (password !== confirm) {
      Alert.alert("Passwords do not match");
      return;
    }
    setLoading(true);
    const res = await authService.signUp(email, password, fullName);
    setLoading(false);
    if (res.success && res.user) {
      router.replace("/");
    } else {
      Alert.alert("Sign up failed", res.error?.message || "Unknown error");
    }
  };

  return (
    <View className="flex-1 bg-gray-900 px-6 justify-center">
      <Text className="text-white text-3xl font-bold mb-8">Create Account</Text>

      <TextInput
        value={fullName}
        onChangeText={setFullName}
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-4 border border-gray-700"
        placeholder="Full Name"
        placeholderTextColor="#999"
      />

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
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-4 border border-gray-700"
        placeholder="Password"
        placeholderTextColor="#999"
        secureTextEntry
      />

      <TextInput
        autoCapitalize="none"
        value={confirm}
        onChangeText={setConfirm}
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-6 border border-gray-700"
        placeholder="Confirm Password"
        placeholderTextColor="#999"
        secureTextEntry
      />

      <TouchableOpacity
        disabled={loading}
        onPress={handleSignUp}
        className="bg-blue-600 py-3 rounded-lg mb-4"
      >
        <Text className="text-white text-center font-semibold text-lg">
          {loading ? "Creating..." : "Create Account"}
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-center items-center">
        <Text className="text-gray-400">Already have an account? </Text>
        <Link href="/(auth)/signin">
          <Text className="text-blue-400 font-semibold">Sign In</Text>
        </Link>
      </View>
    </View>
  );
}
