import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useAppStore } from "../../hooks/useStore";
import { formatPrice } from "../../constants/utils";
import PropertyCard from "../../components/PropertyCard";

export default function FavoritesScreen() {
  const router = useRouter();
  const { getFavoriteProperties, toggleFavorite } = useAppStore();
  const favorites = getFavoriteProperties();

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      {/* Header */}
      <View className="px-5 pt-4 pb-4 border-b border-neutral-900">
        <Text className="text-white text-2xl font-serif-bold">Saved</Text>
        <Text className="text-neutral-500 text-sm font-sans mt-1">
          {favorites.length} properties saved
        </Text>
      </View>

      {favorites.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <View className="w-24 h-24 rounded-full bg-neutral-900 items-center justify-center mb-4">
            <MaterialIcons name="favorite-border" size={40} color="#2A2A3E" />
          </View>
          <Text className="text-white text-xl font-serif-bold">
            No Saved Properties
          </Text>
          <Text className="text-neutral-500 text-sm font-sans text-center mt-2 px-10">
            Start exploring and save properties you love to see them here.
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/explore")}
            className="mt-6 bg-primary px-6 py-3 rounded-full"
          >
            <Text className="text-dark font-sans-semibold">
              Start Exploring
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 20,
            gap: 16,
            paddingBottom: 90,
          }}
        >
          {/* Quick Stats */}
          <View className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 flex-row justify-between mb-2">
            <View className="items-center">
              <Text className="text-primary text-lg font-serif-bold">
                {favorites.length}
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">Saved</Text>
            </View>
            <View className="items-center">
              <Text className="text-primary text-lg font-serif-bold">
                {formatPrice(
                  favorites.reduce((sum, p) => sum + p.price, 0) /
                    favorites.length
                )}
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">
                Avg. Price
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-primary text-lg font-serif-bold">
                {Math.round(favorites.reduce((s, p) => s + p.sqft, 0) / favorites.length).toLocaleString()}
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">
                Avg. Sqft
              </Text>
            </View>
          </View>

          {favorites.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onPress={() => router.push(`/property/${property.id}`)}
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

