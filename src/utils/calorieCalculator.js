/**
 * MOULD UP Precision Calorie & Metabolic Engine
 *
 * Implements scientific formulas:
 * 1. Body Fat Estimation (Deurenberg BMI formula) if not provided
 * 2. BMR via Katch-McArdle (when BF provided) or Mifflin-St Jeor (when BF blank)
 *    Optional Cunningham formula for advanced athletic lean mass
 * 3. Daily Movement (NEAT base * job factor * prolonged sitting penalty + step expenditure)
 * 4. Resistance Training Expenditures (MET intensity * kg * duration * frequency)
 * 5. TDEE with 8% Thermic Effect of Food (TEF)
 * 6. Periodized Goals (Fat Loss with 1% BW/week cap, Lean Gain, Muscle Hypertrophy, Bulking)
 * 7. Metabolic Floor & Safety Constraints
 */

export const WA_COACH_NUMBER = '916282853207';

export const r10 = (x) => Math.round(x / 10) * 10;

export const calculateTDEE = ({
  sex = 'm', // 'm' | 'f'
  age = 28,
  heightCm = 172,
  weightKg = 78,
  bodyFat = '', // optional number or string
  jobFactor = 1.20, // 1.10 | 1.20 | 1.30
  steps = 8000,
  sits3h = false,
  met = 4.5, // 3.5 | 4.5 | 7.0
  sessionsPerWeek = 4,
  minutesPerSession = 60,
  surplusBase = 0.07, // 0.12 | 0.07 | 0.04
  isMedicalBlocked = false,
  bmrFormulaOption = 'katch', // 'katch' | 'cunningham'
}) => {
  // 1. Safety & Medical Pre-checks
  if (isMedicalBlocked) {
    return {
      error: 'Because of pregnancy, breastfeeding or a medical condition affecting diet, please consult your doctor or registered dietitian for specialized nutritional guidance.',
    };
  }

  const ageNum = Number(age);
  if (!age || isNaN(ageNum) || ageNum < 18 || ageNum > 99) {
    return {
      error: 'This calculator is validated for adults aged 18 to 99.',
    };
  }

  const cmNum = Number(heightCm);
  const kgNum = Number(weightKg);
  if (isNaN(cmNum) || cmNum < 120 || cmNum > 230 || isNaN(kgNum) || kgNum < 35 || kgNum > 250) {
    return {
      error: 'Please verify your height (120–230 cm) and weight (35–250 kg).',
    };
  }

  const bfIn =
    bodyFat !== '' &&
    bodyFat !== null &&
    bodyFat !== undefined &&
    !isNaN(Number(bodyFat));
  const bfVal = bfIn ? Number(bodyFat) : null;
  if (bfIn && (bfVal < 3 || bfVal > 60)) {
    return {
      error: 'Body fat should be between 3% and 60%, or leave it blank to auto-estimate.',
    };
  }

  const daysNum = Number(sessionsPerWeek);
  const minsNum = Number(minutesPerSession);
  if (isNaN(daysNum) || daysNum < 0 || daysNum > 14 || isNaN(minsNum) || minsNum < 0 || minsNum > 240) {
    return {
      error: 'Please enter valid training sessions per week (0–14) and duration (0–240 minutes).',
    };
  }

  const isMale = sex === 'm';
  const heightM = cmNum / 100;
  const bmi = kgNum / (heightM * heightM);

  // 2. Body Fat % calculation
  const calculatedBf = bfIn
    ? bfVal
    : Math.max(5, 1.2 * bmi + 0.23 * ageNum - 10.8 * (isMale ? 1 : 0) - 5.4);
  const lbm = kgNum * (1 - calculatedBf / 100);

  // 3. BMR calculation
  let bmr;
  let bmrFormulaName;
  if (bfIn) {
    if (bmrFormulaOption === 'cunningham') {
      bmr = 500 + 22 * lbm;
      bmrFormulaName = 'Cunningham (Athlete LBM)';
    } else {
      bmr = 370 + 21.6 * lbm; // Katch-McArdle
      bmrFormulaName = 'Katch-McArdle (LBM)';
    }
  } else {
    // Mifflin-St Jeor
    bmr = isMale
      ? 10 * kgNum + 6.25 * cmNum - 5 * ageNum + 5
      : 10 * kgNum + 6.25 * cmNum - 5 * ageNum - 161;
    bmrFormulaName = 'Mifflin-St Jeor';
  }

  // 4. Daily Movement (NEAT + Steps)
  const job = Number(jobFactor) || 1.20;
  const baseMovement = bmr * job * (sits3h ? 0.97 : 1);
  const stepsNum = Math.max(0, Number(steps) || 0);
  const stepKcal = Math.max(0, stepsNum - 3000) * kgNum * 0.0004;

  // 5. Resistance Training Expenditure
  const metNum = Number(met) || 4.5;
  const sessionKcal = (metNum - 1) * kgNum * (minsNum / 60);
  const trainKcal = (sessionKcal * daysNum) / 7;

  // 6. TDEE with 8% Thermic Effect of Food (TEF)
  const tdee = (baseMovement + stepKcal + trainKcal) * 1.08;

  // 7. Goals & Caloric Targets
  // Deficit: 22% if BF > 25, 17% if 15-25, 12% if < 15
  const deficitPct = calculatedBf > 25 ? 0.22 : calculatedBf >= 15 ? 0.17 : 0.12;
  // Cap max deficit at 1% bodyweight per week (1 kg fat = ~7,700 kcal)
  const maxWeeklyDeficit = (kgNum * 0.01 * 7700) / 7;
  const deficitKcal = Math.min(tdee * deficitPct, maxWeeklyDeficit);

  // Safety floor: max(BMR, 1500 male / 1200 female)
  const floor = Math.max(bmr, isMale ? 1500 : 1200);
  const fatLoss = Math.max(tdee - deficitKcal, floor);

  const surplus = Number(surplusBase) || 0.07;
  const leanGain = tdee * (1 + surplus * 0.5);
  const muscle = tdee * (1 + surplus);
  const bulk = tdee * (1 + Math.min(surplus * 1.5, 0.20));

  // Rate of weekly fat loss
  const weeklyLossKg = Math.round(((tdee - fatLoss) * 7 / 7700) * 10) / 10;
  const fatLossPct = Math.round((fatLoss / tdee - 1) * 100);
  const leanGainPct = Math.round((leanGain / tdee - 1) * 100);
  const musclePct = Math.round((muscle / tdee - 1) * 100);
  const bulkPct = Math.round((bulk / tdee - 1) * 100);

  // BMI Category & Color
  let bmiCategory = 'Healthy weight range';
  let bmiColor = '#10B981';
  if (bmi < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = '#F59E0B';
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = 'Overweight';
    bmiColor = '#F97316';
  } else if (bmi >= 30) {
    bmiCategory = 'Obesity range';
    bmiColor = '#ED0417';
  }

  // Encoded WhatsApp URL
  const waMessage = `Hi, I used the Mould Up calculator. My maintenance is ${r10(tdee)} kcal. I’m ${Math.round(kgNum)} kg, ${Math.round(cmNum)} cm, age ${ageNum}. I’d like my macros and strategy.`;
  const waUrl = `https://wa.me/${WA_COACH_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  return {
    error: null,
    isMale,
    age: ageNum,
    cm: cmNum,
    kg: kgNum,
    bmi: Math.round(bmi * 10) / 10,
    bmiCategory,
    bmiColor,
    bodyFat: Math.round(calculatedBf * 10) / 10,
    isBfEstimated: !bfIn,
    lbm: Math.round(lbm * 10) / 10,
    bmr: r10(bmr),
    bmrFormulaName,
    baseMovement: r10(baseMovement),
    stepKcal: r10(stepKcal),
    trainKcal: r10(trainKcal),
    tdee: r10(tdee),
    safetyFloor: r10(floor),
    isFloorActive: (tdee - deficitKcal) < floor,
    goals: {
      fatLoss: {
        kcal: r10(fatLoss),
        pctChange: `${fatLossPct}%`,
        weeklyRate: `~${weeklyLossKg} kg/week`,
        title: 'Fat Loss',
        subtitle: 'Targeted Deficit',
        description: 'Strip body fat while preserving lean muscle mass and metabolic rate.',
      },
      leanGain: {
        kcal: r10(leanGain),
        pctChange: `+${leanGainPct}%`,
        title: 'Lean Gain',
        subtitle: 'Micro-Surplus',
        description: 'Slow, ultra-clean muscular additions with near-zero fat accumulation.',
      },
      muscle: {
        kcal: r10(muscle),
        pctChange: `+${musclePct}%`,
        title: 'Muscle Building',
        subtitle: 'Optimal Hypertrophy',
        description: 'Peak muscular adaptation, high glycogen replenishment, and continuous PRs.',
      },
      bulk: {
        kcal: r10(bulk),
        pctChange: `+${bulkPct}%`,
        title: 'Bulking',
        subtitle: 'Mass Phase',
        description: 'Accelerated growth phase calibrated for hardgainers and high-expenditure athletes.',
      },
    },
    metaSummary: `Body fat used: ${Math.round(calculatedBf)}% (${bfIn ? 'yours' : 'estimated'}). BMR ${r10(bmr)} kcal, steps add ${r10(stepKcal)} kcal, training adds ${r10(trainKcal)} kcal/day.`,
    waUrl,
    waMessage,
  };
};

