import { View, Text, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Property } from "../data/properties";
import { formatPrice, getStatusColor } from "../constants/utils";
import { useAppStore } from "../hooks/useStore";

interface Props {
  property: Property;
  onPress: () => void;
}

export default function PropertyCard({ property, onPress }: Props) {
  const { favorites, toggleFavorite } = useAppStore();
  const isFavorite = favorites.includes(property.id);
  const statusStyle = getStatusColor(property.status);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      className="bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800"
    >
      {/* Image */}
      <View className="relative">
        <Image
          source={{ uri: property.thumbnail }}
          className="w-full h-52"
          style={{ backgroundColor: "#1C1C24" }}
        />
        {/* Favorite Button */}
        <TouchableOpacity
          onPress={() => toggleFavorite(property.id)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 items-center justify-center"
        >
          <MaterialIcons
            name={isFavorite ? "favorite" : "favorite-border"}
            size={18}
            color={isFavorite ? "#C9A84C" : "white"}
          />
        </TouchableOpacity>
        {/* Status Badge */}
        <View
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full ${statusStyle.bg}`}
        >
          <Text className={`text-xs font-sans-semibold ${statusStyle.text}`}>
            {property.status}
          </Text>
        </View>
        {/* Type Badge */}
        <View className="absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 rounded-full">
          <Text className="text-white text-xs font-sans">{property.type}</Text>
        </View>
      </View>

      {/* Content */}
      <View className="p-4">
        <View className="flex-row justify-between items-start">
          <View className="flex-1 mr-3">
            <Text
              className="text-white font-sans-semibold text-base"
              numberOfLines={1}
            >
              {property.title}
            </Text>
            <View className="flex-row items-center gap-1 mt-1">
              <MaterialIcons name="location-on" size={12} color="#C9A84C" />
              <Text
                className="text-neutral-500 text-xs font-sans"
                numberOfLines={1}
              >
                {property.city}, {property.state}
              </Text>
            </View>
          </View>
          <View className="items-end">
            <Text className="text-primary font-serif-bold text-lg">
              {formatPrice(property.price)}
            </Text>
            <Text className="text-neutral-600 text-xs font-sans">
              ${property.pricePerSqft}/sqft
            </Text>
          </View>
        </View>

        {/* Stats Row */}
        <View className="flex-row mt-3 pt-3 border-t border-neutral-800 gap-4">
          <View className="flex-row items-center gap-1">
            <MaterialIcons name="hotel" size={14} color="#4A4A5E" />
            <Text className="text-neutral-400 text-xs font-sans">
              {property.bedrooms} Beds
            </Text>
          </View>
          <View className="flex-row items-center gap-1">
            <MaterialIcons name="bathtub" size={14} color="#4A4A5E" />
            <Text className="text-neutral-400 text-xs font-sans">
              {property.bathrooms} Baths
            </Text>
          </View>
          <View className="flex-row items-center gap-1">
            <MaterialIcons name="square-foot" size={14} color="#4A4A5E" />
            <Text className="text-neutral-400 text-xs font-sans">
              {property.sqft.toLocaleString()} sqft
            </Text>
          </View>
          <View className="flex-1 flex-row items-center justify-end gap-1">
            <MaterialIcons name="star" size={12} color="#C9A84C" />
            <Text className="text-neutral-400 text-xs font-sans">
              {property.rating}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

