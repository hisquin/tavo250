export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      correction_reports: {
        Row: {
          created_at: string
          id: string
          message: string
          opportunity_id: string | null
          resolved: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          opportunity_id?: string | null
          resolved?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          opportunity_id?: string | null
          resolved?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "correction_reports_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "correction_reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      editorial_content: {
        Row: {
          body: string
          category: string | null
          editorial_owner: string
          id: string
          kind: string
          publication_date: string | null
          published: boolean
          slug: string
          sources: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          category?: string | null
          editorial_owner?: string
          id?: string
          kind: string
          publication_date?: string | null
          published?: boolean
          slug: string
          sources?: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string | null
          editorial_owner?: string
          id?: string
          kind?: string
          publication_date?: string | null
          published?: boolean
          slug?: string
          sources?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          archived: boolean
          category: string
          closing_at: string | null
          country: string
          created_at: string
          created_by: string | null
          currency: string | null
          description: string
          editorial_summary: string | null
          eligibility: string | null
          id: string
          industry: string
          issuing_organisation: string
          last_checked_at: string | null
          location: string
          organisation_id: string | null
          publication_date: string | null
          published: boolean
          required_documents: string | null
          requirements: string | null
          slug: string
          source_id: string | null
          source_name: string
          source_status: string
          source_url: string
          status: string
          submission_instructions: string | null
          title: string
          updated_at: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          category: string
          closing_at?: string | null
          country?: string
          created_at?: string
          created_by?: string | null
          currency?: string | null
          description?: string
          editorial_summary?: string | null
          eligibility?: string | null
          id?: string
          industry?: string
          issuing_organisation: string
          last_checked_at?: string | null
          location?: string
          organisation_id?: string | null
          publication_date?: string | null
          published?: boolean
          required_documents?: string | null
          requirements?: string | null
          slug: string
          source_id?: string | null
          source_name: string
          source_status?: string
          source_url: string
          status?: string
          submission_instructions?: string | null
          title: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          archived?: boolean
          category?: string
          closing_at?: string | null
          country?: string
          created_at?: string
          created_by?: string | null
          currency?: string | null
          description?: string
          editorial_summary?: string | null
          eligibility?: string | null
          id?: string
          industry?: string
          issuing_organisation?: string
          last_checked_at?: string | null
          location?: string
          organisation_id?: string | null
          publication_date?: string | null
          published?: boolean
          required_documents?: string | null
          requirements?: string | null
          slug?: string
          source_id?: string | null
          source_name?: string
          source_status?: string
          source_url?: string
          status?: string
          submission_instructions?: string | null
          title?: string
          updated_at?: string
          value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_category_fkey"
            columns: ["category"]
            isOneToOne: false
            referencedRelation: "opportunity_categories"
            referencedColumns: ["slug"]
          },
          {
            foreignKeyName: "opportunities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "opportunity_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_categories: {
        Row: {
          active: boolean
          description: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          description: string
          name: string
          slug: string
        }
        Update: {
          active?: boolean
          description?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      opportunity_sources: {
        Row: {
          id: string
          name: string
          notes: string
          url: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          notes?: string
          url: string
        }
        Update: {
          id?: string
          name?: string
          notes?: string
          url?: string
        }
        Relationships: []
      }
      organisations: {
        Row: {
          country: string
          id: string
          name: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string
          id?: string
          name: string
          website?: string | null
        }
        Update: {
          country?: string
          id?: string
          name?: string
          website?: string | null
        }
        Relationships: []
      }
      platform_settings: {
        Row: {
          key: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      profiles: {
        Row: {
          activities: string
          alerts_deadlines: boolean
          alerts_new: boolean
          business_name: string
          business_size: string
          business_type: string
          categories: string[]
          country: string
          geographic_interests: string[]
          id: string
          industry: string
          onboarded: boolean
          registration_status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activities?: string
          alerts_deadlines?: boolean
          alerts_new?: boolean
          business_name?: string
          business_size?: string
          business_type?: string
          categories?: string[]
          country?: string
          geographic_interests?: string[]
          id: string
          industry?: string
          onboarded?: boolean
          registration_status?: string | null
          updated_at?: string
        }
        Update: {
          activities?: string
          alerts_deadlines?: boolean
          alerts_new?: boolean
          business_name?: string
          business_size?: string
          business_type?: string
          categories?: string[]
          country?: string
          geographic_interests?: string[]
          id?: string
          industry?: string
          onboarded?: boolean
          registration_status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      saved_opportunities: {
        Row: {
          created_at: string
          notes: string
          opportunity_id: string
          stage: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          notes?: string
          opportunity_id: string
          stage?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          notes?: string
          opportunity_id?: string
          stage?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_opportunities_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_opportunities_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
