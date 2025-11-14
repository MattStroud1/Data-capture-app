import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'user_profiles.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database schema
export function initDB() {
  // Main user profile table
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_profiles (
      user_id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL,

      -- A. Core identity & context (DP)
      age_band TEXT,
      gender_identity TEXT,
      country_of_residence TEXT,
      country_of_origin TEXT,
      city_or_region TEXT,
      urban_rural_upbringing TEXT,
      education_level TEXT,
      household_income_band TEXT,
      employment_status TEXT,
      sector TEXT,
      current_housing_type TEXT,

      -- B1. Big Five
      openness REAL,
      conscientiousness REAL,
      extraversion REAL,
      agreeableness REAL,
      neuroticism REAL,

      -- B2. Extra dispositions
      risk_attitude_self_report INTEGER,
      time_preference_self_report INTEGER,
      social_value_orientation_self_report INTEGER,
      environmental_concern INTEGER,
      tolerance_for_ambiguity INTEGER,

      -- C1. Risk preferences
      risk_aversion_param REAL,
      loss_aversion_index REAL,
      ambiguity_aversion_flag BOOLEAN,

      -- C2. Time preferences
      discount_rate_short_horizon REAL,
      discount_rate_long_horizon REAL,
      present_bias_flag BOOLEAN,

      -- C3. Social preferences & cooperation
      altruism_index REAL,
      inequity_aversion_index REAL,
      cooperation_tendency REAL,
      trust_propensity REAL,

      -- C4. Norm & framing sensitivity
      norm_sensitivity_index REAL,
      framing_effect_sensitivity REAL,

      -- D1. Nature & biophilia
      biophilia_score REAL,
      urban_hardscape_tolerance REAL,

      -- D2. Visual complexity & ornament
      complexity_preference REAL,
      variety_preference REAL,

      -- D3. Openness vs enclosure
      outdoor_openness_preference REAL,
      indoor_openness_preference REAL,

      -- D4. Light, windows & views
      daylight_priority REAL,
      view_quality_priority REAL,
      glare_sensitivity REAL,

      -- D5. Density & buzz
      density_tolerance REAL,
      buzz_preference REAL,
      traffic_tolerance REAL,

      -- D6. Style & materials
      historic_style_preference REAL,
      contemporary_style_preference REAL,
      natural_materials_preference REAL,
      iconic_building_tolerance REAL,

      -- D7. Legibility vs exploratory complexity
      legibility_preference REAL,
      exploratory_complexity_preference REAL,

      -- D8. Interior layout & privacy
      home_open_plan_preference REAL,
      home_privacy_preference REAL,
      workplace_open_plan_preference REAL,
      noise_sensitivity REAL,

      -- D9. Mobility & mode
      main_daily_mode TEXT,
      walking_time_per_day_band TEXT,
      cycling_time_per_day_band TEXT,

      -- D10. Accessibility & sensory needs
      mobility_constraint_flag BOOLEAN,
      sensory_sensitivity_flag BOOLEAN,

      -- E. Session & data quality metadata
      device_type TEXT,
      session_language TEXT,
      completion_time_seconds INTEGER,
      attention_checks_passed INTEGER,
      response_consistency_index REAL,

      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Table to store raw behavioral task responses
  db.exec(`
    CREATE TABLE IF NOT EXISTS behavioral_responses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      task_type TEXT NOT NULL,
      task_id TEXT NOT NULL,
      choice TEXT NOT NULL,
      response_time_ms INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES user_profiles(user_id)
    );
  `);

  // Table to store image choice responses
  db.exec(`
    CREATE TABLE IF NOT EXISTS image_choices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      dimension TEXT NOT NULL,
      pair_id TEXT NOT NULL,
      choice TEXT NOT NULL,
      response_time_ms INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES user_profiles(user_id)
    );
  `);

  console.log('Database initialized successfully');
}

// Call initDB on import
initDB();

export default db;
