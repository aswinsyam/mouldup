export { calculateTDEE, WA_COACH_NUMBER, r10 } from './calorieCalculator';

export const calculateBMI = ({ heightValue, heightUnit, weightValue, weightUnit, feet, inches }) => {
  let heightMeters = 0;
  let weightKg = 0;

  // Height conversion
  if (heightUnit === 'cm') {
    const cm = parseFloat(heightValue);
    if (isNaN(cm) || cm <= 40 || cm >= 300) {
      return { error: 'Please enter a valid height between 40 cm and 300 cm.' };
    }
    heightMeters = cm / 100;
  } else if (heightUnit === 'ft') {
    const ft = parseFloat(feet);
    const inc = parseFloat(inches) || 0;
    if (isNaN(ft) || ft < 1 || ft > 8 || inc < 0 || inc >= 12) {
      return { error: 'Please enter valid feet (1-8) and inches (0-11).' };
    }
    const totalInches = ft * 12 + inc;
    heightMeters = totalInches * 0.0254;
  } else {
    return { error: 'Unsupported height unit.' };
  }

  // Weight conversion
  if (weightUnit === 'kg') {
    const kg = parseFloat(weightValue);
    if (isNaN(kg) || kg <= 20 || kg >= 350) {
      return { error: 'Please enter a valid weight between 20 kg and 350 kg.' };
    }
    weightKg = kg;
  } else if (weightUnit === 'lbs') {
    const lbs = parseFloat(weightValue);
    if (isNaN(lbs) || lbs <= 44 || lbs >= 770) {
      return { error: 'Please enter a valid weight between 44 lbs and 770 lbs.' };
    }
    weightKg = lbs * 0.45359237;
  } else {
    return { error: 'Unsupported weight unit.' };
  }

  if (heightMeters <= 0 || weightKg <= 0 || !isFinite(heightMeters) || !isFinite(weightKg)) {
    return { error: 'Invalid numerical inputs.' };
  }

  const rawBMI = weightKg / (heightMeters * heightMeters);
  const bmi = Math.round(rawBMI * 10) / 10;

  let category = '';
  let color = '';
  let description = '';
  let recommendation = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#F59E0B'; // Amber
    description = 'Your BMI indicates you are in the underweight category.';
    recommendation = 'Focus on a caloric surplus and progressive strength training to build lean muscle mass under guided supervision.';
  } else if (bmi < 25) {
    category = 'Healthy weight range';
    color = '#10B981'; // Green
    description = 'Your BMI is within the standard healthy weight range.';
    recommendation = 'Maintain metabolic optimization, optimize body recomposition, and enhance functional strength with structured nutrition.';
  } else if (bmi < 30) {
    category = 'Overweight';
    color = '#F97316'; // Orange
    description = 'Your BMI indicates you are in the overweight range.';
    recommendation = 'A calibrated caloric deficit combined with resistance training will protect muscle while systematically stripping body fat.';
  } else {
    category = 'Obesity range';
    color = '#E50924'; // Brand Red
    description = 'Your BMI places you in the obesity classification range.';
    recommendation = 'Structured cardiovascular conditioning, insulin sensitivity management, and a gradual, sustainable nutrition protocol are recommended.';
  }

  // Position percentage on scale (15 to 35 range mapped to 0-100%)
  const minScale = 15;
  const maxScale = 35;
  const clampedBMI = Math.max(minScale, Math.min(maxScale, bmi));
  const scalePercent = Math.round((((clampedBMI - minScale) / (maxScale - minScale)) * 100) * 100) / 100;

  return {
    bmi: bmi.toFixed(1),
    category,
    color,
    description,
    recommendation,
    scalePercent,
    heightMeters,
    weightKg,
    disclaimer: 'BMI is a general screening measure, not a diagnosis. It does not directly measure body fat or distinguish muscle from fat.',
  };
};
