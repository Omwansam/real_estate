import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { useAppStore } from "../../hooks/useStore";
import { formatPrice, formatFullPrice, getStatusColor } from "../../constants/utils";

const { width } = Dimensions.get("window");

export default function PropertyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { properties, favorites, toggleFavorite } = useAppStore();
  const [activeImage, setActiveImage] = useState(0);

  const property = properties.find((p) => p.id === id);
  if (!property) return null;

  const isFavorite = favorites.includes(property.id);
  const statusStyle = getStatusColor(property.status);

  const handleCall = () => Linking.openURL(`tel:${property.agent.phone}`);
  const handleEmail = () => Linking.openURL(`mailto:${property.agent.email}`);
  const handleSchedule = () =>
    Alert.alert(
      "Schedule Tour",
      `Request a tour for ${property.title}?\nAgent: ${property.agent.name}`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Request Tour",
          onPress: () =>
            Alert.alert("Success!", "Tour request sent. You'll hear back within 24 hours."),
        },
      ]
    );

  return (
    <View className="flex-1 bg-neutral-950">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View className="relative">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImage(index);
            }}
            scrollEventThrottle={16}
          >
            {property.images.map((img, i) => (
              <Image
                key={i}
                source={{ uri: img }}
                style={{ width, height: 380 }}
                className="bg-neutral-800"
              />
            ))}
          </ScrollView>

          {/* Overlay Controls */}
          <SafeAreaView className="absolute top-0 left-0 right-0">
            <View className="flex-row justify-between items-center px-5 pt-2">
              <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 rounded-full bg-black/50 items-center justify-center backdrop-blur-sm"
              >
                <MaterialIcons name="arrow-back" size={22} color="white" />
              </TouchableOpacity>
              <View className="flex-row gap-3">
                <TouchableOpacity
                  onPress={() => toggleFavorite(property.id)}
                  className="w-10 h-10 rounded-full bg-black/50 items-center justify-center"
                >
                  <MaterialIcons
                    name={isFavorite ? "favorite" : "favorite-border"}
                    size={22}
                    color={isFavorite ? "#C9A84C" : "white"}
                  />
                </TouchableOpacity>
                <TouchableOpacity className="w-10 h-10 rounded-full bg-black/50 items-center justify-center">
                  <MaterialIcons name="share" size={22} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>

          {/* Image Counter */}
          <View className="absolute bottom-4 right-4 bg-black/60 px-3 py-1.5 rounded-full flex-row items-center gap-1">
            <MaterialIcons name="photo-camera" size={12} color="white" />
            <Text className="text-white text-xs font-sans">
              {activeImage + 1}/{property.images.length}
            </Text>
          </View>

          {/* Dot indicators */}
          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center gap-1.5">
            {property.images.map((_, i) => (
              <View
                key={i}
                className={`h-1.5 rounded-full ${
                  i === activeImage ? "w-5 bg-primary" : "w-1.5 bg-white/40"
                }`}
              />
            ))}
          </View>
        </View>

        {/* Content */}
        <View className="px-5 pt-5">
          {/* Title & Status */}
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1 mr-3">
              <Text className="text-white text-2xl font-serif-bold leading-tight">
                {property.title}
              </Text>
              <View className="flex-row items-center gap-1 mt-1.5">
                <MaterialIcons name="location-on" size={14} color="#C9A84C" />
                <Text className="text-neutral-400 text-sm font-sans">
                  {property.address}, {property.city}, {property.state}
                </Text>
              </View>
            </View>
            <View className={`px-3 py-1.5 rounded-full ${statusStyle.bg}`}>
              <Text className={`text-xs font-sans-semibold ${statusStyle.text}`}>
                {property.status}
              </Text>
            </View>
          </View>

          {/* Price */}
          <View className="flex-row items-baseline gap-2 mt-2 mb-5">
            <Text className="text-primary text-3xl font-serif-bold">
              {formatFullPrice(property.price)}
            </Text>
            <Text className="text-neutral-500 text-sm font-sans">
              ${property.pricePerSqft.toLocaleString()}/sqft
            </Text>
          </View>

          {/* Rating */}
          <View className="flex-row items-center gap-2 mb-5">
            <View className="flex-row items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <MaterialIcons
                  key={star}
                  name="star"
                  size={16}
                  color={star <= Math.floor(property.rating) ? "#C9A84C" : "#2A2A3E"}
                />
              ))}
            </View>
            <Text className="text-white text-sm font-sans-medium">
              {property.rating}
            </Text>
            <Text className="text-neutral-500 text-sm font-sans">
              ({property.reviews} reviews)
            </Text>
          </View>

          {/* Key Stats */}
          <View className="flex-row bg-neutral-900 rounded-2xl p-4 border border-neutral-800 mb-5">
            {[
              { icon: "hotel", value: `${property.bedrooms}`, label: "Beds" },
              { icon: "bathtub", value: `${property.bathrooms}`, label: "Baths" },
              {
                icon: "square-foot",
                value: `${property.sqft.toLocaleString()}`,
                label: "Sqft",
              },
              {
                icon: "directions-car",
                value: `${property.garage}`,
                label: "Garage",
              },
            ].map((stat, i, arr) => (
              <View
                key={stat.label}
                className={`flex-1 items-center ${
                  i !== arr.length - 1 ? "border-r border-neutral-800" : ""
                }`}
              >
                <MaterialIcons name={stat.icon as any} size={20} color="#C9A84C" />
                <Text className="text-white font-sans-semibold mt-1">
                  {stat.value}
                </Text>
                <Text className="text-neutral-500 text-xs font-sans">
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Extra Details */}
          <View className="flex-row gap-3 mb-5">
            <View className="flex-1 bg-neutral-900 rounded-xl p-3 border border-neutral-800 items-center">
              <MaterialIcons name="event" size={18} color="#C9A84C" />
              <Text className="text-white text-sm font-sans-medium mt-1">
                Built {property.yearBuilt}
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">
                Year Built
              </Text>
            </View>
            <View className="flex-1 bg-neutral-900 rounded-xl p-3 border border-neutral-800 items-center">
              <MaterialIcons name="category" size={18} color="#C9A84C" />
              <Text className="text-white text-sm font-sans-medium mt-1">
                {property.type}
              </Text>
              <Text className="text-neutral-500 text-xs font-sans">
                Property Type
              </Text>
            </View>
            {property.pool && (
              <View className="flex-1 bg-neutral-900 rounded-xl p-3 border border-neutral-800 items-center">
                <MaterialIcons name="pool" size={18} color="#C9A84C" />
                <Text className="text-white text-sm font-sans-medium mt-1">
                  Yes
                </Text>
                <Text className="text-neutral-500 text-xs font-sans">Pool</Text>
              </View>
            )}
          </View>

          {/* Description */}
          <View className="mb-5">
            <Text className="text-white text-lg font-serif-bold mb-3">
              About This Property
            </Text>
            <Text className="text-neutral-400 text-sm font-sans leading-6">
              {property.description}
            </Text>
          </View>

          {/* Amenities */}
          <View className="mb-6">
            <Text className="text-white text-lg font-serif-bold mb-3">
              Amenities
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {property.amenities.map((amenity) => (
                <View
                  key={amenity}
                  className="bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full flex-row items-center gap-1.5"
                >
                  <MaterialIcons name="check-circle" size={12} color="#C9A84C" />
                  <Text className="text-primary text-xs font-sans-medium">
                    {amenity}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Agent Card */}
          <View className="mb-6">
            <Text className="text-white text-lg font-serif-bold mb-3">
              Your Agent
            </Text>
            <TouchableOpacity
              onPress={() => router.push(`/agent/${property.agent.id}`)}
              className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 flex-row items-center"
            >
              <Image
                source={{ uri: property.agent.avatar }}
                className="w-14 h-14 rounded-full border-2 border-primary"
              />
              <View className="flex-1 ml-3">
                <Text className="text-white font-sans-semibold">
                  {property.agent.name}
                </Text>
                <View className="flex-row items-center gap-1 mt-0.5">
                  <MaterialIcons name="star" size={12} color="#C9A84C" />
                  <Text className="text-neutral-400 text-xs font-sans">
                    {property.agent.rating} • {property.agent.listings} listings
                  </Text>
                </View>
                <Text className="text-neutral-500 text-xs font-sans mt-0.5">
                  {property.agent.experience}+ years experience
                </Text>
              </View>
              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={handleCall}
                  className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 items-center justify-center"
                >
                  <MaterialIcons name="phone" size={18} color="#C9A84C" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleEmail}
                  className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 items-center justify-center"
                >
                  <MaterialIcons name="email" size={18} color="#C9A84C" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </View>

          {/* Spacer for CTA */}
          <View className="h-24" />
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <SafeAreaView
        edges={["bottom"]}
        className="absolute bottom-0 left-0 right-0 bg-neutral-950 border-t border-neutral-900 px-5 pt-3 pb-2"
      >
        <View className="flex-row gap-3">
          <TouchableOpacity
            onPress={() => toggleFavorite(property.id)}
            className={`w-12 h-12 rounded-2xl items-center justify-center border ${
              isFavorite
                ? "bg-primary/20 border-primary/30"
                : "bg-neutral-900 border-neutral-800"
            }`}
          >
            <MaterialIcons
              name={isFavorite ? "favorite" : "favorite-border"}
              size={22}
              color="#C9A84C"
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSchedule}
            className="flex-1 bg-primary rounded-2xl py-3.5 items-center flex-row justify-center gap-2"
          >
            <MaterialIcons name="calendar-today" size={18} color="#0A0A0F" />
            <Text className="text-dark font-sans-bold text-base">
              Schedule Tour
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

