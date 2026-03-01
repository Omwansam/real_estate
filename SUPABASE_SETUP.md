# Supabase Integration Guide

This document provides a comprehensive guide to set up and use Supabase with your Real Estate App.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Setup Instructions](#setup-instructions)
3. [Database Schema](#database-schema)
4. [Services](#services)
5. [Usage Examples](#usage-examples)
6. [Environment Variables](#environment-variables)

## Prerequisites

- Node.js 16+
- npm or yarn
- Supabase account (https://supabase.com)
- Basic understanding of SQL and React Native

## Setup Instructions

### 1. Create Supabase Project

1. Go to https://supabase.com and sign up
2. Create a new project
3. Wait for the project to be set up
4. Go to Settings > API to get your credentials:
   - **Project URL**: Your Supabase URL
   - **Anon Public Key**: Your public API key

### 2. Set Environment Variables

Create or update your `.env.local` file:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Create Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire content from `lib/supabase-schema.sql`
4. Paste it into the SQL editor
5. Click **Run**

### 4. Install Supabase Packages

```bash
npm install @supabase/supabase-js @supabase/react-native
```

## Database Schema

### Tables

#### Users
Stores app user information.

```sql
users {
  id: UUID (Primary Key)
  email: VARCHAR
  phone: VARCHAR
  avatar_url: VARCHAR
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
}
```

#### Agents
Real estate agents managing properties.

```sql
agents {
  id: UUID (Primary Key)
  name: VARCHAR
  avatar_url: VARCHAR
  phone: VARCHAR
  email: VARCHAR
  rating: FLOAT
  listings: INTEGER
  experience: INTEGER
  created_at: TIMESTAMP
}
```

#### Properties
Real estate property listings.

```sql
properties {
  id: UUID (Primary Key)
  title: VARCHAR
  address: VARCHAR
  city: VARCHAR
  state: VARCHAR
  price: BIGINT
  price_per_sqft: INTEGER
  bedrooms: INTEGER
  bathrooms: FLOAT
  sqft: INTEGER
  type: VARCHAR ('Villa', 'Penthouse', 'Estate', 'Townhouse', 'Condo')
  status: VARCHAR ('For Sale', 'For Rent', 'Sold')
  description: TEXT
  year_built: INTEGER
  pool: BOOLEAN
  garage: INTEGER
  is_featured: BOOLEAN
  agent_id: UUID (Foreign Key)
  coordinates: GEOGRAPHY (POINT)
  rating: FLOAT
  reviews: INTEGER
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
}
```

#### Property Images
Images for each property.

```sql
property_images {
  id: UUID (Primary Key)
  property_id: UUID (Foreign Key)
  image_url: VARCHAR
  is_thumbnail: BOOLEAN
  image_order: INTEGER
  created_at: TIMESTAMP
}
```

#### Amenities
Amenities for each property.

```sql
amenities {
  id: UUID (Primary Key)
  property_id: UUID (Foreign Key)
  name: VARCHAR
  created_at: TIMESTAMP
}
```

#### Favorites
User favorite properties.

```sql
favorites {
  id: UUID (Primary Key)
  user_id: UUID (Foreign Key)
  property_id: UUID (Foreign Key)
  created_at: TIMESTAMP
  UNIQUE(user_id, property_id)
}
```

#### Reviews
User reviews for properties.

```sql
reviews {
  id: UUID (Primary Key)
  user_id: UUID (Foreign Key)
  property_id: UUID (Foreign Key)
  rating: INTEGER (1-5)
  comment: TEXT
  created_at: TIMESTAMP
}
```

#### Search History
User search history tracking.

```sql
search_history {
  id: UUID (Primary Key)
  user_id: UUID (Foreign Key)
  search_query: VARCHAR
  filters: JSONB
  created_at: TIMESTAMP
}
```

## Services

### Auth Service (`services/authService.ts`)

Handle user authentication.

```typescript
import { authService } from "@/services/authService";

// Sign Up
await authService.signUp(email, password, fullName);

// Sign In
await authService.signIn(email, password);

// Sign Out
await authService.signOut();

// Get Current User
const user = await authService.getCurrentUser();

// Update Profile
await authService.updateProfile(userId, { phone: "123456789" });

// Reset Password
await authService.resetPassword(email);

// Subscribe to Auth Changes
const subscription = authService.onAuthStateChange((user) => {
  console.log("User:", user);
});
```

### Properties Service (`services/propertiesService.ts`)

Manage property data and user interactions.

```typescript
import { propertiesService } from "@/services/propertiesService";

// Get All Properties
const { success, data } = await propertiesService.getProperties({ city: "New York" });

// Get Featured Properties
const { data: featured } = await propertiesService.getFeaturedProperties();

// Get Property by ID
const { data: property } = await propertiesService.getPropertyById(propertyId);

// Add to Favorites
await propertiesService.addToFavorites(userId, propertyId);

// Remove from Favorites
await propertiesService.removeFromFavorites(userId, propertyId);

// Get User Favorites
const { data: favorites } = await propertiesService.getUserFavorites(userId);

// Add Review
await propertiesService.addReview(userId, propertyId, rating, comment);

// Get Reviews
const { data: reviews } = await propertiesService.getPropertyReviews(propertyId);

// Save Search History
await propertiesService.saveSearchHistory(userId, "luxury homes", { city: "Malibu" });
```

### Agents Service (`services/agentsService.ts`)

Manage agent information.

```typescript
import { agentsService } from "@/services/agentsService";

// Get All Agents
const { data: agents } = await agentsService.getAllAgents();

// Get Agent by ID
const { data: agent } = await agentsService.getAgentById(agentId);

// Get Top Agents
const { data: topAgents } = await agentsService.getTopAgents(5);

// Search Agents
const { data: results } = await agentsService.searchAgents("John");

// Get Agent with Properties
const { data: agentData } = await agentsService.getAgentWithProperties(agentId);

// Contact Agent
await agentsService.contactAgent(userId, agentId, message, propertyId);
```

## Usage Examples

### Example 1: User Authentication

```typescript
import { authService } from "@/services/authService";
import { useAppStore } from "@/hooks/useStore";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const setCurrentUser = useAppStore((state) => state.setCurrentUser);

  const handleSignIn = async () => {
    const result = await authService.signIn(email, password);
    if (result.success) {
      setCurrentUser(result.user);
      // Navigate to home screen
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TouchableOpacity onPress={handleSignIn}>
        <Text>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}
```

### Example 2: Loading Properties

```typescript
import { useEffect } from "react";
import { useAppStore } from "@/hooks/useStore";

export default function HomeScreen() {
  const { properties, loadProperties } = useAppStore();

  useEffect(() => {
    loadProperties();
  }, []);

  return (
    <FlatList
      data={properties}
      renderItem={({ item }) => <PropertyCard property={item} />}
      keyExtractor={(item) => item.id}
    />
  );
}
```

### Example 3: Managing Favorites

```typescript
import { useAppStore } from "@/hooks/useStore";

export default function PropertyDetailScreen({ propertyId }) {
  const { favorites, toggleFavorite, currentUser } = useAppStore();
  const isFavorite = favorites.includes(propertyId);

  const handleToggleFavorite = () => {
    if (!currentUser) {
      // Prompt user to sign in
      return;
    }
    toggleFavorite(propertyId);
  };

  return (
    <View>
      <TouchableOpacity onPress={handleToggleFavorite}>
        <Text>
          {isFavorite ? "❤️ Liked" : "🤍 Like"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
```

### Example 4: Searching Properties

```typescript
import { propertiesService } from "@/services/propertiesService";

export default function SearchScreen() {
  const [results, setResults] = useState([]);

  const handleSearch = async (query) => {
    const { data } = await propertiesService.getProperties({
      searchQuery: query,
      city: "New York",
    });
    setResults(data || []);
  };

  return (
    <View>
      <TextInput
        placeholder="Search properties..."
        onChangeText={handleSearch}
      />
      <FlatList
        data={results}
        renderItem={({ item }) => <PropertyCard property={item} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}
```

## Environment Variables

### `.env.local`

```env
# Supabase Configuration
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Important Notes

- **Never commit** `.env.local` to version control
- Use `.env.example` for template
- Keep your API keys secure
- Use Row Level Security (RLS) for data protection
- Use separate keys for different environments (dev, staging, production)

## Troubleshooting

### Issue: "Cannot find module '@supabase/supabase-js'"

**Solution:**
```bash
npm install @supabase/supabase-js @supabase/react-native
```

### Issue: Environment variables not loading

**Solution:**
- Restart your dev server after adding/changing `.env.local`
- Use `EXPO_PUBLIC_` prefix for variables in Expo apps
- Check that `.env.local` is in the project root

### Issue: Database queries returning null

**Solution:**
- Verify RLS policies are correctly configured
- Check that user is authenticated
- Ensure table names and column names are correct
- Review Supabase logs for specific errors

### Issue: Authentication not persisting

**Solution:**
- AsyncStorage is already configured in `lib/supabase.ts`
- Ensure `@react-native-async-storage/async-storage` is installed
- Check app permissions on device

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase React Native Guide](https://supabase.com/docs/guides/getting-started/quickstarts/react-native)
- [Supabase Auth Guide](https://supabase.com/docs/guides/auth)
- [PostGIS Documentation](https://postgis.net/documentation/) (for location-based queries)

## Next Steps

1. ✅ Set up Supabase project
2. ✅ Create database schema
3. ✅ Configure environment variables
4. ✅ Import initial data (optional)
5. ✅ Test authentication flows
6. ✅ Implement property search
7. ✅ Add favorites functionality
8. ✅ Deploy to production

Happy coding! 🚀
