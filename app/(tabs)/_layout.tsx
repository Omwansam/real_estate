import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface TabIconProps {
  name: keyof typeof MaterialIcons.glyphMap;
  focused: boolean;
  label: string;
}

function TabIcon({ name, focused, label }: TabIconProps) {
  return (
    <View className="items-center justify-center pt-1">
      <MaterialIcons
        name={name}
        size={24}
        color={focused ? "#C9A84C" : "#4A4A5E"}
      />
      <Text
        className={`text-xs mt-0.5 ${focused ? "text-primary font-sans-semibold" : "text-neutral-500 font-sans"}`}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#14141A",
          borderTopColor: "#1C1C24",
          borderTopWidth: 1,
          height: 70,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="home" focused={focused} label="Home" />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="search" focused={focused} label="Explore" />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="favorite" focused={focused} label="Saved" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="person" focused={focused} label="Profile" />
          ),
        }}
      />
    </Tabs>
  );
}

