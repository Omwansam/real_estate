import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useAppStore } from "../../hooks/useStore";
import { formatPrice } from "../../constants/utils";
import PropertyCard from "../../components/PropertyCard";

const { width } = Dimensions.get("window");

type ViewMode = "list" | "map";

export default function ExploreScreen() {
  const router = useRouter();
  const {
    searchQuery,
    setSearchQuery,
    getFilteredProperties,
    selectedCategory,
    setSelectedCategory,
  } = useAppStore();
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "rating">(
    "rating"
  );

  const properties = getFilteredProperties();

  const sortedProperties = [...properties].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return b.rating - a.rating;
  });

  const filters = [
    { key: "price-asc", label: "Price ↑" },
    { key: "price-desc", label: "Price ↓" },
    { key: "rating", label: "Top Rated" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      {/* Header */}
      <View className="px-5 pt-4 pb-3">
        <Text className="text-white text-2xl font-serif-bold mb-4">
          Explore
        </Text>

        {/* Search Bar */}
        <View className="bg-neutral-900 border border-neutral-800 rounded-2xl flex-row items-center px-4 py-3 mb-3">
          <MaterialIcons name="search" size={20} color="#C9A84C" />
          <TextInput
            className="flex-1 ml-3 text-white text-base font-sans"
            placeholder="Search any location..."
            placeholderTextColor="#4A4A5E"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <MaterialIcons name="close" size={18} color="#4A4A5E" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Sort Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {filters.map((f) => (
            <TouchableOpacity
              key={f.key}
              onPress={() => setSortBy(f.key as typeof sortBy)}
              className={`px-3 py-1.5 rounded-full ${
                sortBy === f.key
                  ? "bg-primary"
                  : "bg-neutral-900 border border-neutral-800"
              }`}
            >
              <Text
                className={`text-sm font-sans-medium ${sortBy === f.key ? "text-dark" : "text-neutral-300"}`}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity className="px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 flex-row items-center gap-1">
            <MaterialIcons name="tune" size={14} color="#C9A84C" />
            <Text className="text-sm font-sans-medium text-neutral-300">
              Filters
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* View Mode Toggle */}
      <View className="flex-row justify-between items-center px-5 mb-3">
        <Text className="text-neutral-400 text-sm font-sans">
          {sortedProperties.length} results found
        </Text>
        <View className="flex-row bg-neutral-900 rounded-xl p-1 border border-neutral-800">
          <TouchableOpacity
            onPress={() => setViewMode("list")}
            className={`px-3 py-1.5 rounded-lg ${viewMode === "list" ? "bg-primary" : ""}`}
          >
            <MaterialIcons
              name="list"
              size={18}
              color={viewMode === "list" ? "#0A0A0F" : "#4A4A5E"}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setViewMode("map")}
            className={`px-3 py-1.5 rounded-lg ${viewMode === "map" ? "bg-primary" : ""}`}
          >
            <MaterialIcons
              name="map"
              size={18}
              color={viewMode === "map" ? "#0A0A0F" : "#4A4A5E"}
            />
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === "map" ? (
        <View className="flex-1 bg-neutral-900 mx-5 rounded-2xl items-center justify-center border border-neutral-800">
          <MaterialIcons name="map" size={60} color="#C9A84C" />
          <Text className="text-white font-serif-bold text-xl mt-3">
            Map View
          </Text>
          <Text className="text-neutral-500 text-sm font-sans mt-1 text-center px-10">
            Enable location permissions and install react-native-maps to see
            properties on a map.
          </Text>
          <View className="mt-6 gap-3">
            {sortedProperties.slice(0, 3).map((p) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => router.push(`/property/${p.id}`)}
                className="bg-neutral-950 rounded-xl px-4 py-2 flex-row items-center gap-3 border border-neutral-800"
              >
                <MaterialIcons name="location-on" size={18} color="#C9A84C" />
                <View>
                  <Text className="text-white text-sm font-sans-medium">
                    {p.title}
                  </Text>
                  <Text className="text-primary text-xs font-sans">
                    {formatPrice(p.price)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 16, paddingBottom: 90 }}
        >
          {sortedProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onPress={() => router.push(`/property/${property.id}`)}
            />
          ))}

          {sortedProperties.length === 0 && (
            <View className="items-center justify-center py-20">
              <MaterialIcons name="search-off" size={60} color="#2A2A3E" />
              <Text className="text-neutral-500 text-lg font-serif mt-4">
                No properties found
              </Text>
              <Text className="text-neutral-700 text-sm font-sans text-center mt-2">
                Try adjusting your search or filters
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

