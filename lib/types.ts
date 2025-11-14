// Type definitions for the user profiling app

export interface UserProfile {
  user_id: string;
  session_id: string;

  // A. Core identity & context
  age_band?: string;
  gender_identity?: string;
  country_of_residence?: string;
  country_of_origin?: string;
  city_or_region?: string;
  urban_rural_upbringing?: string;
  education_level?: string;
  household_income_band?: string;
  employment_status?: string;
  sector?: string;
  current_housing_type?: string;

  // B1. Big Five
  openness?: number;
  conscientiousness?: number;
  extraversion?: number;
  agreeableness?: number;
  neuroticism?: number;

  // B2. Extra dispositions
  risk_attitude_self_report?: number;
  time_preference_self_report?: number;
  social_value_orientation_self_report?: number;
  environmental_concern?: number;
  tolerance_for_ambiguity?: number;

  // C. Behavioral primitives
  risk_aversion_param?: number;
  loss_aversion_index?: number;
  ambiguity_aversion_flag?: boolean;
  discount_rate_short_horizon?: number;
  discount_rate_long_horizon?: number;
  present_bias_flag?: boolean;
  altruism_index?: number;
  inequity_aversion_index?: number;
  cooperation_tendency?: number;
  trust_propensity?: number;
  norm_sensitivity_index?: number;
  framing_effect_sensitivity?: number;

  // D. Built-environment preferences
  biophilia_score?: number;
  urban_hardscape_tolerance?: number;
  complexity_preference?: number;
  variety_preference?: number;
  outdoor_openness_preference?: number;
  indoor_openness_preference?: number;
  daylight_priority?: number;
  view_quality_priority?: number;
  glare_sensitivity?: number;
  density_tolerance?: number;
  buzz_preference?: number;
  traffic_tolerance?: number;
  historic_style_preference?: number;
  contemporary_style_preference?: number;
  natural_materials_preference?: number;
  iconic_building_tolerance?: number;
  legibility_preference?: number;
  exploratory_complexity_preference?: number;
  home_open_plan_preference?: number;
  home_privacy_preference?: number;
  workplace_open_plan_preference?: number;
  noise_sensitivity?: number;
  main_daily_mode?: string;
  walking_time_per_day_band?: string;
  cycling_time_per_day_band?: string;
  mobility_constraint_flag?: boolean;
  sensory_sensitivity_flag?: boolean;

  // E. Session metadata
  device_type?: string;
  session_language?: string;
  completion_time_seconds?: number;
  attention_checks_passed?: number;
  response_consistency_index?: number;

  created_at?: string;
  updated_at?: string;
}

export interface BehavioralResponse {
  task_type: string;
  task_id: string;
  choice: string;
  response_time_ms?: number;
}

export interface ImageChoice {
  dimension: string;
  pair_id: string;
  choice: string;
  response_time_ms?: number;
}

export interface SessionData {
  userId: string;
  sessionId: string;
  currentModule: number;
  startTime: number;
  moduleData: {
    module1?: Module1Data;
    module2?: Module2Data;
    module3?: Module3Data;
    module4?: Module4Data;
    module5?: Module5Data;
  };
}

export interface Module1Data {
  age_band?: string;
  gender_identity?: string;
  country_of_residence?: string;
  country_of_origin?: string;
  city_or_region?: string;
  urban_rural_upbringing?: string;
  education_level?: string;
  household_income_band?: string;
  employment_status?: string;
  sector?: string;
  current_housing_type?: string;
  risk_attitude_self_report?: number;
  time_preference_self_report?: number;
  social_value_orientation_self_report?: number;
  environmental_concern?: number;
  tolerance_for_ambiguity?: number;
}

export interface Module2Data {
  responses: BehavioralResponse[];
}

export interface Module3Data {
  responses: ImageChoice[];
}

export interface Module4Data {
  responses: ImageChoice[];
}

export interface Module5Data {
  choice_confidence?: number;
  difficult_images?: string[];
  consent_aggregate?: boolean;
  consent_befm?: boolean;
  consent_recontact?: boolean;
}
