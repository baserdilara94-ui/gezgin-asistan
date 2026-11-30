export type UserProfile = "ogrenci" | "turist" | "yerel" | "is" | string;

export interface TripStop {
  step: number;
  name: string;
  category?: string;
  description: string;
  vibe?: string;
  duration?: string;
  cost?: string | number;
  best_time?: string;
  latitude: number;
  longitude: number;
  transit_lines?: string[];
  transit_stops?: string[];
  transportation_to_next?: string;
  alternative_restaurants?: string[];
}

export interface RouteOption {
  option_id: number;
  option_name: string;
  summary_text?: string;
  itinerary: TripStop[];
}

export interface TravelPlan {
  city_name?: string;
  selected_route_id?: number;
  summary_text?: string;
  itinerary?: TripStop[];
  route_options?: RouteOption[];
  assistant_chat_response?: string;
  whatsapp_message?: string;
}

export interface TravelPreferences {
  city_name: string;
  profile: string;
  days_count: number;
  budget: string;
  transit_modes: string[];
  food_category: string;
  interests: string[];
  tempo: string;
  companion: string;
  accommodation: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "assistant";
  text: string;
  timestamp: Date;
  plan?: TravelPlan;
}
