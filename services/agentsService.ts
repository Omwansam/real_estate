import { supabase } from "@/lib/supabase";

export const agentsService = {
  // Get all agents
  async getAllAgents() {
    try {
      const { data, error } = await supabase
        .from("agents")
        .select("*")
        .order("rating", { ascending: false });

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get all agents error:", error);
      return { success: false, error, data: null };
    }
  },

  // Get agent by ID
  async getAgentById(id: string) {
    try {
      const { data, error } = await supabase
        .from("agents")
        .select(
          `
          *,
          properties(*)
        `
        )
        .eq("id", id)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get agent by ID error:", error);
      return { success: false, error, data: null };
    }
  },

  // Get top rated agents
  async getTopAgents(limit = 5) {
    try {
      const { data, error } = await supabase
        .from("agents")
        .select("*")
        .order("rating", { ascending: false })
        .limit(limit);

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Get top agents error:", error);
      return { success: false, error, data: null };
    }
  },

  // Search agents by name
  async searchAgents(searchQuery: string) {
    try {
      const { data, error } = await supabase
        .from("agents")
        .select("*")
        .ilike("name", `%${searchQuery}%`)
        .order("rating", { ascending: false });

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Search agents error:", error);
      return { success: false, error, data: null };
    }
  },

  // Get agent with all their properties
  async getAgentWithProperties(id: string) {
    try {
      const { data: agentData, error: agentError } = await supabase
        .from("agents")
        .select("*")
        .eq("id", id)
        .single();

      if (agentError) throw agentError;

      const { data: propertiesData, error: propertiesError } = await supabase
        .from("properties")
        .select(
          `
          *,
          property_images(*)
        `
        )
        .eq("agent_id", id)
        .order("created_at", { ascending: false });

      if (propertiesError) throw propertiesError;

      return { success: true, data: { ...agentData, properties: propertiesData } };
    } catch (error) {
      console.error("Get agent with properties error:", error);
      return { success: false, error, data: null };
    }
  },

  // Contact agent (save inquiry)
  async contactAgent(
    userId: string,
    agentId: string,
    message: string,
    propertyId?: string
  ) {
    try {
      // In a real app, you'd store this in an separate inquiries table
      // For now, you could send an email notification
      console.log(
        `Inquiry from user ${userId} to agent ${agentId}:`,
        message
      );

      return { success: true };
    } catch (error) {
      console.error("Contact agent error:", error);
      return { success: false, error };
    }
  },
};
