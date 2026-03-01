export const formatPrice = (price: number): string => {
  if (price >= 1_000_000) {
    return `$${(price / 1_000_000).toFixed(1)}M`;
  }
  if (price >= 1_000) {
    return `$${(price / 1_000).toFixed(0)}K`;
  }
  return `$${price.toLocaleString()}`;
};

export const formatFullPrice = (price: number): string => {
  return `$${price.toLocaleString()}`;
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "For Sale":
      return { bg: "bg-emerald-500/20", text: "text-emerald-400" };
    case "For Rent":
      return { bg: "bg-blue-500/20", text: "text-blue-400" };
    case "Sold":
      return { bg: "bg-red-500/20", text: "text-red-400" };
    default:
      return { bg: "bg-gray-500/20", text: "text-gray-400" };
  }
};

