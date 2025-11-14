import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import {
  calculateRiskAversion,
  calculateLossAversion,
  detectAmbiguityAversion,
  calculateShortHorizonDiscount,
  calculateLongHorizonDiscount,
  detectPresentBias,
  calculateAltruism,
  calculateInequityAversion,
  calculateCooperation,
  calculateTrust,
  calculateNormSensitivity,
  calculateFramingSensitivity,
  calculateBigFive,
  calculateEnvironmentPreferences,
} from '@/lib/calculations';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { userId, sessionId, moduleData, startTime, completionTime } = data;

    // Extract module data
    const module1 = moduleData?.module1 || {};
    const module2 = moduleData?.module2 || { responses: [] };
    const module3 = moduleData?.module3 || { responses: [] };
    const module4 = moduleData?.module4 || { responses: [] };
    const module5 = moduleData?.module5 || {};

    // Calculate behavioral parameters from Module 2
    const behavioralResponses = module2.responses || [];
    const riskAversion = calculateRiskAversion(behavioralResponses);
    const lossAversion = calculateLossAversion(behavioralResponses);
    const ambiguityAversion = detectAmbiguityAversion(behavioralResponses);
    const shortDiscount = calculateShortHorizonDiscount(behavioralResponses);
    const longDiscount = calculateLongHorizonDiscount(behavioralResponses);
    const presentBias = detectPresentBias(behavioralResponses);
    const altruism = calculateAltruism(behavioralResponses);
    const inequityAversion = calculateInequityAversion(behavioralResponses);
    const cooperation = calculateCooperation(behavioralResponses);
    const trust = calculateTrust(behavioralResponses);
    const normSensitivity = calculateNormSensitivity(behavioralResponses);
    const framingSensitivity = calculateFramingSensitivity(behavioralResponses);

    // Calculate Big Five from Module 3
    const personalityResponses = module3.responses || [];
    const bigFive = calculateBigFive(personalityResponses);

    // Calculate environment preferences from Module 4
    const envResponses = module4.responses || [];
    const envPrefs = calculateEnvironmentPreferences(envResponses);

    // Get device type from localStorage (passed in request)
    const deviceType = typeof window !== 'undefined'
      ? localStorage.getItem('deviceType')
      : 'unknown';

    // Insert main profile
    const insertProfile = db.prepare(`
      INSERT INTO user_profiles (
        user_id, session_id,
        age_band, gender_identity, country_of_residence, country_of_origin,
        city_or_region, urban_rural_upbringing, education_level,
        household_income_band, employment_status, sector, current_housing_type,
        openness, conscientiousness, extraversion, agreeableness, neuroticism,
        risk_attitude_self_report, time_preference_self_report,
        social_value_orientation_self_report, environmental_concern,
        tolerance_for_ambiguity,
        risk_aversion_param, loss_aversion_index, ambiguity_aversion_flag,
        discount_rate_short_horizon, discount_rate_long_horizon, present_bias_flag,
        altruism_index, inequity_aversion_index, cooperation_tendency,
        trust_propensity, norm_sensitivity_index, framing_effect_sensitivity,
        biophilia_score, urban_hardscape_tolerance,
        complexity_preference, variety_preference,
        outdoor_openness_preference, indoor_openness_preference,
        daylight_priority, view_quality_priority,
        density_tolerance, buzz_preference, traffic_tolerance,
        historic_style_preference, contemporary_style_preference,
        natural_materials_preference, iconic_building_tolerance,
        legibility_preference, exploratory_complexity_preference,
        home_open_plan_preference, home_privacy_preference,
        workplace_open_plan_preference,
        device_type, session_language, completion_time_seconds
      ) VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
      )
    `);

    insertProfile.run(
      userId,
      sessionId,
      module1.age_band,
      module1.gender_identity,
      module1.country_of_residence,
      module1.country_of_origin,
      module1.city_or_region,
      module1.urban_rural_upbringing,
      module1.education_level,
      module1.household_income_band,
      module1.employment_status,
      module1.sector,
      module1.current_housing_type,
      bigFive.openness,
      bigFive.conscientiousness,
      bigFive.extraversion,
      bigFive.agreeableness,
      bigFive.neuroticism,
      module1.risk_attitude_self_report,
      module1.time_preference_self_report,
      module1.social_value_orientation_self_report,
      module1.environmental_concern,
      module1.tolerance_for_ambiguity,
      riskAversion,
      lossAversion,
      ambiguityAversion ? 1 : 0,
      shortDiscount,
      longDiscount,
      presentBias ? 1 : 0,
      altruism,
      inequityAversion,
      cooperation,
      trust,
      normSensitivity,
      framingSensitivity,
      envPrefs.biophilia || 0.5,
      envPrefs.hardscape || 0.5,
      envPrefs.complexity || 0.5,
      envPrefs.variety || 0.5,
      envPrefs.outdoor_openness || 0.5,
      envPrefs.indoor_openness || 0.5,
      envPrefs.daylight || 0.5,
      envPrefs.views || 0.5,
      envPrefs.density || 0.5,
      envPrefs.buzz || 0.5,
      envPrefs.traffic || 0.5,
      envPrefs.historic_style || 0.5,
      envPrefs.contemporary_style || 0.5,
      envPrefs.natural_materials || 0.5,
      envPrefs.iconic_buildings || 0.5,
      envPrefs.legibility || 0.5,
      envPrefs.exploratory || 0.5,
      envPrefs.home_open_plan || 0.5,
      envPrefs.home_privacy || 0.5,
      envPrefs.workplace_open_plan || 0.5,
      deviceType,
      'en',
      completionTime
    );

    // Insert behavioral responses
    const insertBehavioral = db.prepare(`
      INSERT INTO behavioral_responses (user_id, task_type, task_id, choice, response_time_ms)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const response of behavioralResponses) {
      insertBehavioral.run(
        userId,
        response.task_type,
        response.task_id,
        response.choice,
        response.response_time_ms
      );
    }

    // Insert image choices (Module 3 + Module 4)
    const insertImageChoice = db.prepare(`
      INSERT INTO image_choices (user_id, dimension, pair_id, choice, response_time_ms)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const response of [...personalityResponses, ...envResponses]) {
      insertImageChoice.run(
        userId,
        response.dimension,
        response.pair_id,
        response.choice,
        response.response_time_ms
      );
    }

    return NextResponse.json({
      success: true,
      userId,
      message: 'Profile saved successfully',
    });
  } catch (error) {
    console.error('Error saving profile:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save profile' },
      { status: 500 }
    );
  }
}
