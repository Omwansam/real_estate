import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useAppStore } from "../../hooks/useStore";
import { categories, Property } from "../../data/properties";
import { formatPrice } from "../../constants/utils";
import PropertyCard from "../../components/PropertyCard";
import FeaturedCard from "../../components/FeaturedCard";

export default function HomeScreen() {
  const router = useRouter();
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    getFilteredProperties,
    properties,
  } = useAppStore();

  const filteredProperties = getFilteredProperties();
  const featuredProperties = properties.filter((p) => p.isFeatured);

  return (
    <SafeAreaView className="flex-1 bg-neutral-950">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-4 pb-2">
          <View>
            <Text className="text-neutral-400 text-sm font-sans">
              Good morning,
            </Text>
            <Text className="text-white text-2xl font-serif-bold">
              Welcome Back 👋
            </Text>
          </View>
          <View className="flex-row gap-3 items-center">
            <TouchableOpacity className="w-10 h-10 rounded-full bg-neutral-850 items-center justify-center">
              <MaterialIcons name="notifications-none" size={22} color="#C9A84C" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/(tabs)/profile")}>
              <Image
                source={{
                  uri: "https://randomuser.me/api/portraits/men/75.jpg",
                }}
                className="w-10 h-10 rounded-full border-2 border-primary"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Search */}
        <View className="mx-5 mt-4 mb-5">
          <View className="bg-neutral-900 border border-neutral-800 rounded-2xl flex-row items-center px-4 py-3">
            <MaterialIcons name="search" size={22} color="#C9A84C" />
            <TextInput
              className="flex-1 ml-3 text-white text-base font-sans"
              placeholder="Search city, neighborhood..."
              placeholderTextColor="#4A4A5E"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => router.push("/search")}
            />
            <TouchableOpacity className="bg-primary rounded-xl p-2">
              <MaterialIcons name="tune" size={18} color="#0A0A0F" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Banner */}
        <View className="mx-5 mb-6 bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
          <View className="flex-row justify-around">
            <View className="items-center">
              <Text className="text-primary text-xl font-serif-bold">250+</Text>
              <Text className="text-neutral-500 text-xs font-sans mt-0.5">
                Listings
              </Text>
            </View>
            <View className="w-px bg-neutral-800" />
            <View className="items-center">
              <Text className="text-primary text-xl font-serif-bold">98%</Text>
              <Text className="text-neutral-500 text-xs font-sans mt-0.5">
                Satisfaction
              </Text>
            </View>
            <View className="w-px bg-neutral-800" />
            <View className="items-center">
              <Text className="text-primary text-xl font-serif-bold">15+</Text>
              <Text className="text-neutral-500 text-xs font-sans mt-0.5">
                Agents
              </Text>
            </View>
          </View>
        </View>

        {/* Categories */}
        <View className="mb-6">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full flex-row items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? "bg-primary"
                    : "bg-neutral-900 border border-neutral-800"
                }`}
              >
                <MaterialIcons
                  name={cat.icon as any}
                  size={16}
                  color={selectedCategory === cat.id ? "#0A0A0F" : "#C9A84C"}
                />
                <Text
                  className={`text-sm font-sans-medium ${
                    selectedCategory === cat.id
                      ? "text-dark"
                      : "text-neutral-300"
                  }`}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center px-5 mb-4">
            <Text className="text-white text-xl font-serif-bold">Featured</Text>
            <TouchableOpacity>
              <Text className="text-primary text-sm font-sans-medium">
                View All
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
          >
            {featuredProperties.map((property) => (
              <FeaturedCard
                key={property.id}
                property={property}
                onPress={() => router.push(`/property/${property.id}`)}
              />
            ))}
          </ScrollView>
        </View>

        {/* All Listings */}
        <View className="px-5">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white text-xl font-serif-bold">
              {filteredProperties.length} Properties
            </Text>
            <TouchableOpacity className="flex-row items-center gap-1">
              <MaterialIcons name="sort" size={18} color="#C9A84C" />
              <Text className="text-primary text-sm font-sans-medium">
                Sort
              </Text>
            </TouchableOpacity>
          </View>
          <View className="gap-4">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onPress={() => router.push(`/property/${property.id}`)}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

