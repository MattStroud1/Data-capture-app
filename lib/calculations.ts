import { BehavioralResponse, ImageChoice } from './types';

/**
 * Calculate risk aversion parameter from lottery choices
 * Uses a simplified CRRA (Constant Relative Risk Aversion) approach
 */
export function calculateRiskAversion(responses: BehavioralResponse[]): number {
  const riskChoices = responses.filter(r => r.task_type === 'risk');
  if (riskChoices.length === 0) return 0.5;

  // Count risky choices (choice B in our tasks)
  const riskyCount = riskChoices.filter(r => r.choice === 'B').length;
  const total = riskChoices.length;

  // Map to risk aversion parameter (0 = risk-seeking, 1 = risk-neutral, >1 = risk-averse)
  // Fewer risky choices = more risk-averse
  return 1 + (1 - riskyCount / total) * 2;
}

/**
 * Calculate loss aversion index from choices involving losses
 */
export function calculateLossAversion(responses: BehavioralResponse[]): number {
  const lossChoices = responses.filter(r => r.task_type === 'risk_loss');
  if (lossChoices.length === 0) return 1.0;

  // Count choices avoiding losses
  const lossAvoidingCount = lossChoices.filter(r => r.choice === 'A').length;
  const total = lossChoices.length;

  // Loss aversion index: 1 = neutral, >1 = loss-averse
  return 1 + (lossAvoidingCount / total) * 2;
}

/**
 * Detect ambiguity aversion from choices with vague vs explicit probabilities
 */
export function detectAmbiguityAversion(responses: BehavioralResponse[]): boolean {
  const ambiguityChoices = responses.filter(r => r.task_type === 'risk_ambiguity');
  if (ambiguityChoices.length === 0) return false;

  // If they consistently avoid ambiguous options, flag as ambiguity-averse
  const clearChoices = ambiguityChoices.filter(r => r.choice === 'A').length;
  return clearChoices / ambiguityChoices.length > 0.6;
}

/**
 * Calculate short-horizon discount rate from immediate vs delayed choices
 */
export function calculateShortHorizonDiscount(responses: BehavioralResponse[]): number {
  const shortTimeChoices = responses.filter(r => r.task_type === 'time_short');
  if (shortTimeChoices.length === 0) return 0.2;

  // Count immediate choices
  const immediateCount = shortTimeChoices.filter(r => r.choice === 'A').length;
  const total = shortTimeChoices.length;

  // Higher immediate preference = higher discount rate
  return (immediateCount / total) * 0.5;
}

/**
 * Calculate long-horizon discount rate
 */
export function calculateLongHorizonDiscount(responses: BehavioralResponse[]): number {
  const longTimeChoices = responses.filter(r => r.task_type === 'time_long');
  if (longTimeChoices.length === 0) return 0.1;

  const immediateCount = longTimeChoices.filter(r => r.choice === 'A').length;
  const total = longTimeChoices.length;

  return (immediateCount / total) * 0.3;
}

/**
 * Detect present bias (inconsistency between short and long horizons)
 */
export function detectPresentBias(responses: BehavioralResponse[]): boolean {
  const shortRate = calculateShortHorizonDiscount(responses);
  const longRate = calculateLongHorizonDiscount(responses);

  // Present bias if short-term discounting significantly higher than long-term
  return shortRate > longRate + 0.1;
}

/**
 * Calculate altruism index from sharing game responses
 */
export function calculateAltruism(responses: BehavioralResponse[]): number {
  const sharingChoices = responses.filter(r => r.task_type === 'sharing');
  if (sharingChoices.length === 0) return 0.3;

  // Parse sharing amounts and calculate average share given
  const shares = sharingChoices.map(r => {
    // Format: "12/8" means 12 for self, 8 for other out of 20
    const [self, other] = r.choice.split('/').map(Number);
    return other / (self + other);
  });

  return shares.reduce((sum, s) => sum + s, 0) / shares.length;
}

/**
 * Calculate inequity aversion from sharing patterns
 */
export function calculateInequityAversion(responses: BehavioralResponse[]): number {
  const sharingChoices = responses.filter(r => r.task_type === 'sharing');
  if (sharingChoices.length === 0) return 0.5;

  // Count choices that reduce inequality
  const equalChoices = sharingChoices.filter(r => {
    const [self, other] = r.choice.split('/').map(Number);
    const diff = Math.abs(self - other);
    return diff <= 4; // Chose relatively equal split
  }).length;

  return equalChoices / sharingChoices.length;
}

/**
 * Calculate cooperation tendency from public good scenarios
 */
export function calculateCooperation(responses: BehavioralResponse[]): number {
  const coopChoices = responses.filter(r => r.task_type === 'cooperation');
  if (coopChoices.length === 0) return 0.5;

  // Parse contribution levels (A = low, B = medium, C = high)
  const contributions = coopChoices.map(r => {
    if (r.choice === 'A') return 0.2;
    if (r.choice === 'B') return 0.5;
    return 0.8;
  });

  return contributions.reduce((sum, c) => sum + c, 0) / contributions.length;
}

/**
 * Calculate trust propensity from trust game
 */
export function calculateTrust(responses: BehavioralResponse[]): number {
  const trustChoices = responses.filter(r => r.task_type === 'trust');
  if (trustChoices.length === 0) return 0.4;

  // Parse amounts sent (A = low trust, B = medium, C = high)
  const trustLevels = trustChoices.map(r => {
    if (r.choice === 'A') return 0.2;
    if (r.choice === 'B') return 0.5;
    return 0.8;
  });

  return trustLevels.reduce((sum, t) => sum + t, 0) / trustLevels.length;
}

/**
 * Calculate norm sensitivity from choices with social cues
 */
export function calculateNormSensitivity(responses: BehavioralResponse[]): number {
  const normChoices = responses.filter(r => r.task_type === 'norm');
  if (normChoices.length === 0) return 0.3;

  // Count choices that follow stated norm
  const normFollowing = normChoices.filter(r => r.choice === 'NORM').length;
  return normFollowing / normChoices.length;
}

/**
 * Calculate framing effect sensitivity
 */
export function calculateFramingSensitivity(responses: BehavioralResponse[]): number {
  const frameChoices = responses.filter(r => r.task_type === 'framing');
  if (frameChoices.length === 0) return 0.2;

  // Detect if they switch choices based on framing
  const switchCount = frameChoices.filter((r, i) => {
    if (i === 0) return false;
    return r.choice !== frameChoices[i - 1].choice;
  }).length;

  return switchCount / Math.max(frameChoices.length - 1, 1);
}

/**
 * Calculate Big Five traits from image choices
 * Simplified calibration - in production, use validated image pairs
 */
export function calculateBigFive(responses: ImageChoice[]): {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
} {
  // Group responses by dimension
  const dimensionCounts: Record<string, { A: number; B: number }> = {};

  responses.forEach(r => {
    if (!dimensionCounts[r.dimension]) {
      dimensionCounts[r.dimension] = { A: 0, B: 0 };
    }
    if (r.choice === 'A') {
      dimensionCounts[r.dimension].A++;
    } else {
      dimensionCounts[r.dimension].B++;
    }
  });

  // Map dimensions to Big Five (-3 to +3 scale, centered at 0)
  const openness = calculateTraitScore(dimensionCounts['openness']);
  const conscientiousness = calculateTraitScore(dimensionCounts['conscientiousness']);
  const extraversion = calculateTraitScore(dimensionCounts['extraversion']);
  const agreeableness = calculateTraitScore(dimensionCounts['agreeableness']);
  const neuroticism = calculateTraitScore(dimensionCounts['neuroticism']);

  return { openness, conscientiousness, extraversion, agreeableness, neuroticism };
}

function calculateTraitScore(counts?: { A: number; B: number }): number {
  if (!counts) return 0;
  const total = counts.A + counts.B;
  if (total === 0) return 0;

  // Convert to -3 to +3 scale
  const ratio = counts.B / total;
  return (ratio - 0.5) * 6;
}

/**
 * Calculate built-environment preference scores from image choices
 */
export function calculateEnvironmentPreferences(responses: ImageChoice[]): Record<string, number> {
  const preferences: Record<string, number> = {};

  // Group by dimension
  const dimensions = [
    'biophilia', 'hardscape', 'complexity', 'variety',
    'outdoor_openness', 'indoor_openness', 'daylight', 'views',
    'density', 'buzz', 'traffic', 'historic_style', 'contemporary_style',
    'natural_materials', 'iconic_buildings', 'legibility', 'exploratory',
    'home_open_plan', 'home_privacy', 'workplace_open_plan'
  ];

  dimensions.forEach(dim => {
    const dimChoices = responses.filter(r => r.dimension === dim);
    if (dimChoices.length === 0) {
      preferences[dim] = 0.5;
      return;
    }

    // Calculate preference (0 to 1 scale)
    const bChoices = dimChoices.filter(r => r.choice === 'B').length;
    preferences[dim] = bChoices / dimChoices.length;
  });

  return preferences;
}
