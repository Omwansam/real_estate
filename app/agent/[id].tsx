import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { agents } from "../../data/properties";
import { useAppStore } from "../../hooks/useStore";
import { formatPrice } from "../../constants/utils";
import PropertyCard from "../../components/PropertyCard";

export default function AgentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { properties } = useAppStore();

  const agent = agents.find((a) => a.id === id);
  if (!agent) return null;

  const agentProperties = properties.filter((p) => p.agent.id === id);

  return (
    <View className="flex-1 bg-neutral-950">
      {/* Hero */}
      <View className="h-56 bg-neutral-900 items-center justify-center relative">
        <View className="absolute inset-0 opacity-30" />
        <Image
          source={{ uri: agent.avatar }}
          className="w-28 h-28 rounded-full border-4 border-primary"
        />
      </View>

      {/* Back Button */}
      <SafeAreaView className="absolute top-0 left-0 right-0">
        <TouchableOpacity
          onPress={() => router.back()}
          className="ml-5 mt-2 w-10 h-10 rounded-full bg-black/50 items-center justify-center"
        >
          <MaterialIcons name="arrow-back" size={22} color="white" />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Agent Info */}
        <View className="px-5 -mt-10 pt-10">
          <View className="items-center mb-6">
            <Text className="text-white text-2xl font-serif-bold">
              {agent.name}
            </Text>
            <Text className="text-neutral-500 text-sm font-sans mt-1">
              {agent.email}
            </Text>
            <View className="flex-row items-center gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <MaterialIcons
                  key={s}
                  name="star"
                  size={16}
                  color={s <= Math.floor(agent.rating) ? "#C9A84C" : "#2A2A3E"}
                />
              ))}
              <Text className="text-white text-sm font-sans-medium ml-1">
                {agent.rating}
              </Text>
            </View>
          </View>

          {/* Stats */}
          <View className="flex-row bg-neutral-900 rounded-2xl p-4 border border-neutral-800 mb-6">
            <View className="flex-1 items-center">
              <Text className="text-primary text-xl font-serif-bold">
                {agent.listings}
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">
                Listings
              </Text>
            </View>
            <View className="w-px bg-neutral-800" />
            <View className="flex-1 items-center">
              <Text className="text-primary text-xl font-serif-bold">
                {agent.experience}+
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">
                Years Exp.
              </Text>
            </View>
            <View className="w-px bg-neutral-800" />
            <View className="flex-1 items-center">
              <Text className="text-primary text-xl font-serif-bold">
                {agent.rating}
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">Rating</Text>
            </View>
          </View>

          {/* Contact Buttons */}
          <View className="flex-row gap-3 mb-6">
            <TouchableOpacity
              onPress={() => Linking.openURL(`tel:${agent.phone}`)}
              className="flex-1 bg-primary rounded-2xl py-3.5 items-center flex-row justify-center gap-2"
            >
              <MaterialIcons name="phone" size={18} color="#0A0A0F" />
              <Text className="text-dark font-sans-bold">Call</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Linking.openURL(`mailto:${agent.email}`)}
              className="flex-1 bg-neutral-900 border border-neutral-800 rounded-2xl py-3.5 items-center flex-row justify-center gap-2"
            >
              <MaterialIcons name="email" size={18} color="#C9A84C" />
              <Text className="text-white font-sans-bold">Message</Text>
            </TouchableOpacity>
          </View>

          {/* Properties */}
          <Text className="text-white text-lg font-serif-bold mb-4">
            {agentProperties.length} Active Listings
          </Text>
          <View className="gap-4">
            {agentProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onPress={() => router.push(`/property/${property.id}`)}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

