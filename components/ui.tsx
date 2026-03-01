import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

// Badge Component
interface BadgeProps {
  label: string;
  variant?: "primary" | "success" | "error" | "info" | "default";
  size?: "sm" | "md";
}

export function Badge({ label, variant = "default", size = "md" }: BadgeProps) {
  const variantStyles: Record<string, { bg: string; text: string }> = {
    primary: { bg: "bg-primary/20", text: "text-primary" },
    success: { bg: "bg-emerald-500/20", text: "text-emerald-400" },
    error: { bg: "bg-red-500/20", text: "text-red-400" },
    info: { bg: "bg-blue-500/20", text: "text-blue-400" },
    default: { bg: "bg-neutral-800", text: "text-neutral-400" },
  };

  const styles = variantStyles[variant];
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <View className={`rounded-full ${styles.bg}`}>
      <Text className={`${sizeClass} font-sans-medium ${styles.text}`}>
        {label}
      </Text>
    </View>
  );
}

// Button Component
interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  icon?: keyof typeof MaterialIcons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  loading = false,
  disabled = false,
  size = "md",
}: ButtonProps) {
  const variantStyles = {
    primary: {
      container: "bg-primary",
      text: "text-dark",
    },
    secondary: {
      container: "bg-neutral-900 border border-neutral-800",
      text: "text-white",
    },
    ghost: {
      container: "bg-transparent",
      text: "text-primary",
    },
  };

  const sizeStyles = {
    sm: { container: "py-2 px-4", text: "text-sm" },
    md: { container: "py-3 px-5", text: "text-base" },
    lg: { container: "py-4 px-6", text: "text-lg" },
  };

  const styles = variantStyles[variant];
  const sizes = sizeStyles[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      className={`rounded-2xl flex-row items-center justify-center gap-2 ${styles.container} ${sizes.container} ${
        disabled ? "opacity-50" : ""
      }`}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variant === "primary" ? "#0A0A0F" : "#C9A84C"} />
      ) : (
        <>
          {icon && (
            <MaterialIcons
              name={icon}
              size={18}
              color={variant === "primary" ? "#0A0A0F" : "#C9A84C"}
            />
          )}
          <Text className={`font-sans-bold ${styles.text} ${sizes.text}`}>
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

// Section Header
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  return (
    <View className="flex-row justify-between items-center mb-4">
      <View>
        <Text className="text-white text-xl font-serif-bold">{title}</Text>
        {subtitle && (
          <Text className="text-neutral-500 text-sm font-sans mt-0.5">
            {subtitle}
          </Text>
        )}
      </View>
      {actionLabel && onAction && (
        <TouchableOpacity onPress={onAction}>
          <Text className="text-primary text-sm font-sans-medium">
            {actionLabel}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Stat Item
interface StatItemProps {
  icon: keyof typeof MaterialIcons.glyphMap;
  value: string;
  label: string;
}

export function StatItem({ icon, value, label }: StatItemProps) {
  return (
    <View className="items-center">
      <View className="w-10 h-10 rounded-xl bg-primary/10 items-center justify-center mb-1">
        <MaterialIcons name={icon} size={18} color="#C9A84C" />
      </View>
      <Text className="text-white font-sans-semibold">{value}</Text>
      <Text className="text-neutral-500 text-xs font-sans">{label}</Text>
    </View>
  );
}

// Empty State
interface EmptyStateProps {
  icon: keyof typeof MaterialIcons.glyphMap;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center py-20">
      <View className="w-20 h-20 rounded-full bg-neutral-900 items-center justify-center mb-4">
        <MaterialIcons name={icon} size={36} color="#2A2A3E" />
      </View>
      <Text className="text-white text-xl font-serif-bold">{title}</Text>
      <Text className="text-neutral-500 text-sm font-sans text-center mt-2 px-10">
        {message}
      </Text>
      {actionLabel && onAction && (
        <TouchableOpacity
          onPress={onAction}
          className="mt-6 bg-primary px-6 py-3 rounded-full"
        >
          <Text className="text-dark font-sans-semibold">{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

