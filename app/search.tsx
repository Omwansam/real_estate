import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useAppStore } from "../hooks/useStore";
import { formatPrice } from "../constants/utils";
import PropertyCard from "../components/PropertyCard";

const popularSearches = [
  "Beverly Hills",
  "Malibu Beach",
  "Manhattan Penthouse",
  "Miami Condo",
  "Aspen Retreat",
];

const bedroomOptions = ["Any", "1+", "2+", "3+", "4+", "5+"];
const bathroomOptions = ["Any", "1+", "2+", "3+", "4+"];

export default function SearchScreen() {
  const router = useRouter();
  const {
    searchQuery,
    setSearchQuery,
    getFilteredProperties,
    setSelectedCategory,
  } = useAppStore();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBeds, setSelectedBeds] = useState("Any");
  const [selectedBaths, setSelectedBaths] = useState("Any");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const results = getFilteredProperties();

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      {/* Header */}
      <View className="px-5 pt-2 pb-3 flex-row items-center gap-3">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-neutral-900 items-center justify-center border border-neutral-800"
        >
          <MaterialIcons name="arrow-back" size={20} color="white" />
        </TouchableOpacity>
        <View className="flex-1 bg-neutral-900 border border-neutral-800 rounded-2xl flex-row items-center px-4 py-2.5">
          <MaterialIcons name="search" size={18} color="#C9A84C" />
          <TextInput
            className="flex-1 ml-2 text-white text-base font-sans"
            placeholder="Search properties..."
            placeholderTextColor="#4A4A5E"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <MaterialIcons name="close" size={16} color="#4A4A5E" />
            </TouchableOpacity>
          ) : null}
        </View>
        <TouchableOpacity
          onPress={() => setShowFilters(!showFilters)}
          className={`w-10 h-10 rounded-full items-center justify-center border ${
            showFilters
              ? "bg-primary border-primary"
              : "bg-neutral-900 border-neutral-800"
          }`}
        >
          <MaterialIcons
            name="tune"
            size={18}
            color={showFilters ? "#0A0A0F" : "#C9A84C"}
          />
        </TouchableOpacity>
      </View>

      {/* Filters Panel */}
      {showFilters && (
        <View className="mx-5 mb-4 bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
          <Text className="text-white font-sans-semibold mb-3">Bedrooms</Text>
          <View className="flex-row gap-2 mb-4">
            {bedroomOptions.map((b) => (
              <TouchableOpacity
                key={b}
                onPress={() => setSelectedBeds(b)}
                className={`px-3 py-1.5 rounded-xl ${
                  selectedBeds === b
                    ? "bg-primary"
                    : "bg-neutral-950 border border-neutral-800"
                }`}
              >
                <Text
                  className={`text-sm font-sans-medium ${selectedBeds === b ? "text-dark" : "text-neutral-300"}`}
                >
                  {b}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="text-white font-sans-semibold mb-3">Bathrooms</Text>
          <View className="flex-row gap-2 mb-4">
            {bathroomOptions.map((b) => (
              <TouchableOpacity
                key={b}
                onPress={() => setSelectedBaths(b)}
                className={`px-3 py-1.5 rounded-xl ${
                  selectedBaths === b
                    ? "bg-primary"
                    : "bg-neutral-950 border border-neutral-800"
                }`}
              >
                <Text
                  className={`text-sm font-sans-medium ${selectedBaths === b ? "text-dark" : "text-neutral-300"}`}
                >
                  {b}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="text-white font-sans-semibold mb-3">
            Price Range
          </Text>
          <View className="flex-row gap-3">
            <View className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2">
              <TextInput
                className="text-white font-sans"
                placeholder="Min Price"
                placeholderTextColor="#4A4A5E"
                keyboardType="numeric"
                value={minPrice}
                onChangeText={setMinPrice}
              />
            </View>
            <View className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2">
              <TextInput
                className="text-white font-sans"
                placeholder="Max Price"
                placeholderTextColor="#4A4A5E"
                keyboardType="numeric"
                value={maxPrice}
                onChangeText={setMaxPrice}
              />
            </View>
          </View>

          <TouchableOpacity className="bg-primary rounded-xl py-3 items-center mt-4">
            <Text className="text-dark font-sans-bold">Apply Filters</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
      >
        {/* Popular Searches */}
        {!searchQuery && (
          <View className="mb-6">
            <Text className="text-neutral-400 text-xs font-sans-semibold uppercase tracking-widest mb-3">
              Popular Searches
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {popularSearches.map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => setSearchQuery(s)}
                  className="bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-full flex-row items-center gap-1.5"
                >
                  <MaterialIcons name="trending-up" size={14} color="#C9A84C" />
                  <Text className="text-white text-sm font-sans">{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Results */}
        {searchQuery ? (
          <>
            <Text className="text-neutral-400 text-sm font-sans mb-4">
              {results.length} results for "{searchQuery}"
            </Text>
            <View className="gap-4">
              {results.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onPress={() => router.push(`/property/${property.id}`)}
                />
              ))}
              {results.length === 0 && (
                <View className="items-center py-20">
                  <MaterialIcons name="search-off" size={60} color="#2A2A3E" />
                  <Text className="text-neutral-500 text-lg font-serif mt-4">
                    No results found
                  </Text>
                </View>
              )}
            </View>
          </>
        ) : (
          <View className="items-center py-16">
            <MaterialIcons name="search" size={60} color="#2A2A3E" />
            <Text className="text-neutral-500 text-lg font-serif mt-4">
              Search for your dream property
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

