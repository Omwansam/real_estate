import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { authService } from "@/services/authService";
const settingsItems = [
  { icon: "notifications", label: "Notifications", hasToggle: true },
  { icon: "lock", label: "Privacy & Security", hasToggle: false },
  { icon: "language", label: "Language", value: "English", hasToggle: false },
  { icon: "dark-mode", label: "Dark Mode", hasToggle: true },
  { icon: "location-on", label: "Location Services", hasToggle: true },
];

const menuItems = [
  { icon: "favorite-border", label: "Saved Searches", count: 3 },
  { icon: "history", label: "Recently Viewed", count: 12 },
  { icon: "receipt-long", label: "My Inquiries", count: 5 },
  { icon: "calendar-today", label: "Scheduled Tours", count: 2 },
  { icon: "headset-mic", label: "Contact Support" },
  { icon: "info-outline", label: "About LuxeEstate" },
];

export default function ProfileScreen() {
  const router = useRouter();
  const [notif, setNotif] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [location, setLocation] = useState(true);
  const [user, setUser] = useState<any | null>(null);

  // load current user for profile display
  useEffect(() => {
    let mounted = true;
    (async () => {
      const u = await authService.getCurrentUser();
      if (mounted) setUser(u);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const toggleMap: Record<string, { value: boolean; setter: (v: boolean) => void }> = {
    Notifications: { value: notif, setter: setNotif },
    "Dark Mode": { value: darkMode, setter: setDarkMode },
    "Location Services": { value: location, setter: setLocation },
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-6">
          <Text className="text-white text-2xl font-serif-bold mb-6">
            Profile
          </Text>

          {/* Profile Card */}
          <View className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800">
            <View className="flex-row items-center gap-4">
              <View className="relative">
                <Image
                  source={{
                    uri:
                      user?.avatar_url ||
                      "https://randomuser.me/api/portraits/men/75.jpg",
                  }}
                  className="w-20 h-20 rounded-full border-2 border-primary"
                />
                <TouchableOpacity className="absolute bottom-0 right-0 bg-primary rounded-full w-6 h-6 items-center justify-center">
                  <MaterialIcons name="edit" size={12} color="#0A0A0F" />
                </TouchableOpacity>
              </View>
              <View className="flex-1">
                <Text className="text-white text-xl font-serif-bold">
                  {user?.email || "Guest"}
                </Text>
                <Text className="text-neutral-500 text-sm font-sans mt-0.5">
                  {user?.email || "no-email@example.com"}
                </Text>
                <View className="flex-row items-center gap-1 mt-1.5">
                  <MaterialIcons
                    name="location-on"
                    size={12}
                    color="#C9A84C"
                  />
                  <Text className="text-primary text-xs font-sans">
                    {user?.location || "Unknown"}
                  </Text>
                </View>
              </View>
            </View>

            {/* Stats */}
            <View className="flex-row justify-around mt-5 pt-5 border-t border-neutral-800">
              <View className="items-center">
                <Text className="text-primary text-lg font-serif-bold">7</Text>
                <Text className="text-neutral-500 text-xs font-sans">
                  Saved
                </Text>
              </View>
              <View className="w-px bg-neutral-800" />
              <View className="items-center">
                <Text className="text-primary text-lg font-serif-bold">3</Text>
                <Text className="text-neutral-500 text-xs font-sans">
                  Tours
                </Text>
              </View>
              <View className="w-px bg-neutral-800" />
              <View className="items-center">
                <Text className="text-primary text-lg font-serif-bold">
                  Gold
                </Text>
                <Text className="text-neutral-500 text-xs font-sans">
                  Member
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Menu */}
        <View className="px-5 mb-6">
          <Text className="text-neutral-400 text-xs font-sans-semibold uppercase tracking-widest mb-3">
            My Activity
          </Text>
          <View className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.label}
                className={`flex-row items-center px-4 py-4 ${
                  index !== menuItems.length - 1
                    ? "border-b border-neutral-800"
                    : ""
                }`}
              >
                <View className="w-9 h-9 rounded-xl bg-neutral-950 items-center justify-center mr-3">
                  <MaterialIcons
                    name={item.icon as any}
                    size={18}
                    color="#C9A84C"
                  />
                </View>
                <Text className="flex-1 text-white text-sm font-sans-medium">
                  {item.label}
                </Text>
                {item.count !== undefined && (
                  <View className="bg-primary/20 px-2 py-0.5 rounded-full mr-2">
                    <Text className="text-primary text-xs font-sans-medium">
                      {item.count}
                    </Text>
                  </View>
                )}
                <MaterialIcons
                  name="chevron-right"
                  size={18}
                  color="#4A4A5E"
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View className="px-5 mb-6">
          <Text className="text-neutral-400 text-xs font-sans-semibold uppercase tracking-widest mb-3">
            Settings
          </Text>
          <View className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
            {settingsItems.map((item, index) => {
              const toggle = toggleMap[item.label];
              return (
                <View
                  key={item.label}
                  className={`flex-row items-center px-4 py-4 ${
                    index !== settingsItems.length - 1
                      ? "border-b border-neutral-800"
                      : ""
                  }`}
                >
                  <View className="w-9 h-9 rounded-xl bg-neutral-950 items-center justify-center mr-3">
                    <MaterialIcons
                      name={item.icon as any}
                      size={18}
                      color="#C9A84C"
                    />
                  </View>
                  <Text className="flex-1 text-white text-sm font-sans-medium">
                    {item.label}
                  </Text>
                  {item.hasToggle && toggle ? (
                    <Switch
                      value={toggle.value}
                      onValueChange={toggle.setter}
                      trackColor={{ false: "#2A2A3E", true: "#C9A84C" }}
                      thumbColor="#FFFFFF"
                    />
                  ) : item.value ? (
                    <Text className="text-neutral-500 text-sm font-sans">
                      {item.value}
                    </Text>
                  ) : (
                    <MaterialIcons
                      name="chevron-right"
                      size={18}
                      color="#4A4A5E"
                    />
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* Sign Out */}
        <View className="px-5">
          <TouchableOpacity
            onPress={async () => {
              await authService.signOut();
              router.replace("/(auth)/signin");
            }}
            className="bg-red-500/10 border border-red-500/20 rounded-2xl py-4 items-center"
          >
            <Text className="text-red-400 font-sans-semibold">Sign Out</Text>
          </TouchableOpacity>
          <Text className="text-neutral-700 text-xs font-sans text-center mt-4">
            LuxeEstate v1.0.0 • © 2025 All rights reserved
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

