import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Property } from "../data/properties";
import { formatPrice } from "../constants/utils";
import { useAppStore } from "../hooks/useStore";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.75;

interface Props {
  property: Property;
  onPress: () => void;
}

export default function FeaturedCard({ property, onPress }: Props) {
  const { favorites, toggleFavorite } = useAppStore();
  const isFavorite = favorites.includes(property.id);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.92}
      style={{ width: CARD_WIDTH }}
      className="rounded-2xl overflow-hidden"
    >
      {/* Background Image */}
      <Image
        source={{ uri: property.thumbnail }}
        style={{ width: CARD_WIDTH, height: 260 }}
        className="bg-neutral-800"
      />

      {/* Gradient Overlay */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.85)"]}
        className="absolute inset-0"
        style={{ width: CARD_WIDTH, height: 260 }}
      />

      {/* Top Controls */}
      <View className="absolute top-3 left-3 right-3 flex-row justify-between">
        <View className="bg-primary/90 px-2.5 py-1 rounded-full">
          <Text className="text-dark text-xs font-sans-bold">
            ★ FEATURED
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => toggleFavorite(property.id)}
          className="w-8 h-8 rounded-full bg-black/50 items-center justify-center"
        >
          <MaterialIcons
            name={isFavorite ? "favorite" : "favorite-border"}
            size={16}
            color={isFavorite ? "#C9A84C" : "white"}
          />
        </TouchableOpacity>
      </View>

      {/* Bottom Content */}
      <View className="absolute bottom-0 left-0 right-0 p-4">
        <Text className="text-white font-serif-bold text-lg" numberOfLines={1}>
          {property.title}
        </Text>
        <View className="flex-row items-center gap-1 mt-0.5 mb-3">
          <MaterialIcons name="location-on" size={12} color="#C9A84C" />
          <Text className="text-neutral-300 text-xs font-sans">
            {property.city}, {property.state}
          </Text>
        </View>
        <View className="flex-row items-center justify-between">
          <Text className="text-primary text-xl font-serif-bold">
            {formatPrice(property.price)}
          </Text>
          <View className="flex-row gap-3">
            <View className="flex-row items-center gap-1">
              <MaterialIcons name="hotel" size={12} color="rgba(255,255,255,0.6)" />
              <Text className="text-white/60 text-xs font-sans">
                {property.bedrooms}
              </Text>
            </View>
            <View className="flex-row items-center gap-1">
              <MaterialIcons name="bathtub" size={12} color="rgba(255,255,255,0.6)" />
              <Text className="text-white/60 text-xs font-sans">
                {property.bathrooms}
              </Text>
            </View>
            <View className="flex-row items-center gap-1">
              <MaterialIcons name="star" size={12} color="#C9A84C" />
              <Text className="text-primary text-xs font-sans">
                {property.rating}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

