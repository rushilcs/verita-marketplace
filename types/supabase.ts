export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          role: "talent" | "ops";
          resume_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          role?: "talent" | "ops";
          resume_url?: string | null;
          created_at?: string;
        };
        Update: {
          email?: string | null;
          full_name?: string | null;
          role?: "talent" | "ops";
          resume_url?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      opportunities: {
        Row: {
          id: string;
          title: string;
          description: string;
          pay_min: number | null;
          pay_max: number | null;
          pay_type: "hourly" | "fixed";
          commitment_type: "hourly" | "contract" | "project";
          estimated_hours_min: number | null;
          estimated_hours_max: number | null;
          tags: string[] | null;
          highlight_tag: string | null;
          status: "active" | "paused" | "closed";
          visibility: "public" | "limited";
          location: string | null;
          role_type: string | null;
          created_at: string;
        };
        Insert: {
          title: string;
          description: string;
          pay_min?: number | null;
          pay_max?: number | null;
          pay_type?: "hourly" | "fixed";
          commitment_type?: "hourly" | "contract" | "project";
          estimated_hours_min?: number | null;
          estimated_hours_max?: number | null;
          tags?: string[] | null;
          highlight_tag?: string | null;
          status?: "active" | "paused" | "closed";
          visibility?: "public" | "limited";
          location?: string | null;
          role_type?: string | null;
        };
        Update: {
          title?: string;
          description?: string;
          pay_min?: number | null;
          pay_max?: number | null;
          pay_type?: "hourly" | "fixed";
          commitment_type?: "hourly" | "contract" | "project";
          estimated_hours_min?: number | null;
          estimated_hours_max?: number | null;
          tags?: string[] | null;
          highlight_tag?: string | null;
          status?: "active" | "paused" | "closed";
          visibility?: "public" | "limited";
          location?: string | null;
          role_type?: string | null;
        };
        Relationships: [];
      };
      applications: {
        Row: {
          id: string;
          user_id: string;
          opportunity_id: string;
          status:
            | "applied"
            | "under_review"
            | "interview"
            | "accepted"
            | "rejected";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          opportunity_id: string;
          status?: "applied" | "under_review" | "interview" | "accepted" | "rejected";
        };
        Update: {
          status?: "applied" | "under_review" | "interview" | "accepted" | "rejected";
        };
        Relationships: [];
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
    CompositeTypes: {};
  };
};
