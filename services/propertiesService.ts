import { supabase } from "@/lib/supabase";

export interface PropertyFilter {
  city?: string;
  state?: string;
  type?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  hasPool?: boolean;
  isFeatured?: boolean;
  searchQuery?: string;
}

export const propertiesService = {
  // Get all properties with optional filters
  async getProperties(filters?: PropertyFilter, limit = 20, offset = 0) {
    try {
      let query = supabase
        .from("properties")
        .select(
          `
          *,
          agents(*),
          property_images(*),
          amenities(*)
        `
        )
        .order("created_at", { ascending: false })
        .range(offset, offset + limit - 1);

      if (filters?.city) {
        query = query.eq("city", filters.city);
      }
      if (filters?.state) {
        query = query.eq("state", filters.state);
      }
      if (filters?.type) {
        query = query.eq("type", filters.type);
      }
      if (filters?.status) {
        query = query.eq("status", filters.status);
      }
      if (filters?.minPrice) {
        query = query.gte("price", filters.minPrice);
      }
      if (filters?.maxPrice) {
        query = query.lte("price", filters.maxPrice);
      }
      if (filters?.bedrooms) {
        query = query.eq("bedrooms", filters.bedrooms);
      }
      if (filters?.bathrooms) {
        query = query.eq("bathrooms", filters.bathrooms);
      }
      if (filters?.hasPool) {
        query = query.eq("pool", true);
      }
      if (filters?.isFeatured) {
        query = query.eq("is_featured", true);
      }
      if (filters?.searchQuery) {
        query = query.or(
          `title.ilike.%${filters.searchQuery}%,address.ilike.%${filters.searchQuery}%`
        );
      }

      const { data, error, count } = await query;

      if (error) throw error;

      return { success: true, data, count };
    } catch (error) {
      console.error("Get properties error:", error);
      return { success: false, error, data: null, count: 0 };
    }
  },

  // Get featured properties
  async getFeaturedProperties() {
    try {
      const { data, error } = await supabase
        .from("properties")
        .select(
          `
          *,
          agents(*),
          property_images(*)
        `
        )
        .eq("is_featured", true)
        .limit(10);

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get featured properties error:", error);
      return { success: false, error, data: null };
    }
  },

  // Get single property by ID
  async getPropertyById(id: string) {
    try {
      const { data, error } = await supabase
        .from("properties")
        .select(
          `
          *,
          agents(*),
          property_images(*),
          amenities(*),
          reviews(*)
        `
        )
        .eq("id", id)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get property by ID error:", error);
      return { success: false, error, data: null };
    }
  },

  // Get properties by agent ID
  async getPropertiesByAgent(agentId: string) {
    try {
      const { data, error } = await supabase
        .from("properties")
        .select(
          `
          *,
          property_images(*)
        `
        )
        .eq("agent_id", agentId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get properties by agent error:", error);
      return { success: false, error, data: null };
    }
  },

  // Get property images
  async getPropertyImages(propertyId: string) {
    try {
      const { data, error } = await supabase
        .from("property_images")
        .select("*")
        .eq("property_id", propertyId)
        .order("image_order", { ascending: true });

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get property images error:", error);
      return { success: false, error, data: null };
    }
  },

  // Get amenities for property
  async getAmenities(propertyId: string) {
    try {
      const { data, error } = await supabase
        .from("amenities")
        .select("*")
        .eq("property_id", propertyId);

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get amenities error:", error);
      return { success: false, error, data: null };
    }
  },

  // Search properties by location
  async searchByLocation(lat: number, lng: number, radiusKm = 50) {
    try {
      const { data, error } = await supabase.rpc("nearby_properties", {
        lat,
        lng,
        radius_km: radiusKm,
      });

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Search by location error:", error);
      return { success: false, error, data: null };
    }
  },

  // Add property to favorites
  async addToFavorites(userId: string, propertyId: string) {
    try {
      const { data, error } = await supabase
        .from("favorites")
        .insert({
          user_id: userId,
          property_id: propertyId,
        })
        .select()
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Add to favorites error:", error);
      return { success: false, error };
    }
  },

  // Remove from favorites
  async removeFromFavorites(userId: string, propertyId: string) {
    try {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", userId)
        .eq("property_id", propertyId);

      if (error) throw error;

      return { success: true };
    } catch (error) {
      console.error("Remove from favorites error:", error);
      return { success: false, error };
    }
  },

  // Get user's favorites
  async getUserFavorites(userId: string) {
    try {
      const { data, error } = await supabase
        .from("favorites")
        .select(
          `
          properties(
            *,
            agents(*),
            property_images(*)
          )
        `
        )
        .eq("user_id", userId);

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get user favorites error:", error);
      return { success: false, error, data: null };
    }
  },

  // Add review to property
  async addReview(
    userId: string,
    propertyId: string,
    rating: number,
    comment: string
  ) {
    try {
      const { data, error } = await supabase
        .from("reviews")
        .insert({
          user_id: userId,
          property_id: propertyId,
          rating,
          comment,
        })
        .select()
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Add review error:", error);
      return { success: false, error };
    }
  },

  // Get property reviews
  async getPropertyReviews(propertyId: string) {
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select(
          `
          *,
          users(id, email, avatar_url)
        `
        )
        .eq("property_id", propertyId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get property reviews error:", error);
      return { success: false, error, data: null };
    }
  },

  // Save search history
  async saveSearchHistory(userId: string, query: string, filters?: any) {
    try {
      const { error } = await supabase.from("search_history").insert({
        user_id: userId,
        search_query: query,
        filters,
      });

      if (error) throw error;

      return { success: true };
    } catch (error) {
      console.error("Save search history error:", error);
      return { success: false, error };
    }
  },
};
