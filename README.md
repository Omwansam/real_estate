# 🏡 LuxeEstate — React Native Real Estate App

A full-featured, production-ready real estate mobile application built with **React Native**, **Expo**, and **NativeWind** (Tailwind CSS for React Native).

---

## ✨ Features

- 🏠 **Home Feed** — Categorized listings, featured properties, stats
- 🔍 **Explore & Search** — Full-text search, filters, list/map toggle
- ❤️ **Favorites** — Save and manage favorite properties
- 👤 **Profile** — User profile, activity, settings with toggles
- 🏘️ **Property Details** — Full image gallery, amenities, agent contact, schedule tour
- 👨‍💼 **Agent Profiles** — Agent bio, ratings, their active listings
- 🔎 **Advanced Search** — Filters by bedrooms, bathrooms, price range, category

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React Native** | Core mobile framework |
| **Expo ~51** | Dev tools, build pipeline, native modules |
| **expo-router** | File-based navigation (v3) |
| **NativeWind v4** | Tailwind CSS utility classes for React Native |
| **Zustand** | Lightweight global state management |
| **@expo/vector-icons** | Material Icons & more |
| **expo-linear-gradient** | Gradient overlays |
| **TypeScript** | Full type safety |

---

## 📁 Project Structure

```
RealEstateApp/
├── app/                        # expo-router pages
│   ├── _layout.tsx             # Root layout
│   ├── index.tsx               # Entry redirect
│   ├── search.tsx              # Search screen
│   ├── (tabs)/                 # Bottom tab navigator
│   │   ├── _layout.tsx         # Tab bar config
│   │   ├── home.tsx            # Home/Feed screen
│   │   ├── explore.tsx         # Explore screen
│   │   ├── favorites.tsx       # Saved properties
│   │   └── profile.tsx         # User profile
│   ├── property/
│   │   └── [id].tsx            # Property detail (dynamic route)
│   └── agent/
│       └── [id].tsx            # Agent profile (dynamic route)
├── components/
│   ├── PropertyCard.tsx        # Reusable list card
│   ├── FeaturedCard.tsx        # Hero horizontal card
│   └── ui.tsx                  # Badge, Button, SectionHeader, etc.
├── data/
│   └── properties.ts           # Mock property & agent data + types
├── hooks/
│   └── useStore.ts             # Zustand global store
├── constants/
│   └── utils.ts                # formatPrice, getStatusColor, etc.
├── global.css                  # NativeWind base CSS
├── tailwind.config.js          # Custom theme tokens
├── babel.config.js             # NativeWind babel preset
├── metro.config.js             # NativeWind metro config
└── app.config.ts               # Expo app config
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your phone OR an iOS/Android simulator

### Installation

```bash
# 1. Clone / navigate to the project
cd RealEstateApp

# 2. Install dependencies
npm install

# 3. Start the dev server
npx expo start

# 4. Scan QR code with Expo Go (iOS/Android)
# OR press 'a' for Android emulator, 'i' for iOS simulator
```

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| `primary` | `#C9A84C` | Gold accent, CTAs |
| `dark` | `#0A0A0F` | App background |
| `neutral-900` | `#14141A` | Cards |
| `neutral-800` | `#1C1C24` | Borders |

### Custom Fonts
- **Outfit** (sans) — UI text, labels, body
- **Cormorant** (serif) — Headlines, prices, display text

---

## 📱 Screens Overview

### Home
- Morning greeting + user avatar
- Live search bar → opens Search screen
- Stats banner (250+ listings, 98% satisfaction)
- Horizontal category filter chips
- Horizontal featured property cards with gradient overlay
- Vertical all-properties list with filter + sort

### Explore
- Search + sort filters (Price ↑, Price ↓, Top Rated)
- List/Map toggle (Map view placeholder + property pins)
- Responsive results grid

### Favorites
- Aggregated stats (count, avg price, avg sqft)
- Full list of saved properties
- Empty state with CTA

### Property Detail
- Swipeable image gallery with dot indicators
- Price, status badge, star ratings
- Bedrooms / Bathrooms / Sqft / Garage stats row
- Amenity chips
- Agent card with call/email buttons
- Sticky bottom bar: Save + Schedule Tour

### Agent Profile
- Full-screen hero with avatar
- Stats row (listings, experience, rating)
- Call / Message CTA buttons
- Grid of agent's active listings

### Search
- Auto-focused search input
- Popular search chips
- Advanced filters panel (beds, baths, price range)
- Live results list

### Profile
- Avatar with edit button
- Activity stats (saved, tours, membership)
- Quick menu with notification counts
- Settings with live toggle switches
- Sign Out

---

## 🔌 Adding Real Data

Replace `data/properties.ts` mock data with real API calls:

```typescript
// Example: fetch from your API
const fetchProperties = async () => {
  const res = await fetch('https://your-api.com/properties');
  return res.json();
};
```

Integrate with Zustand store by replacing `initialProperties` with async fetch logic.

---

## 📦 Building for Production

```bash
# iOS
eas build --platform ios

# Android  
eas build --platform android

# Both
eas build --platform all
```

---

## 🗺 Adding Real Maps

To enable the map view in Explore:

```bash
npx expo install react-native-maps
```

Then uncomment the `MapView` component in `explore.tsx` and add Google Maps API key to `app.config.ts`.

---

## 🤝 License

MIT — Built with ❤️ using React Native + Expo + NativeWind

