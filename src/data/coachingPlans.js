export const coachingPlans = [
  {
    id: 'two-week',
    name: 'Two-Week Guidance',
    slug: 'two-week-guidance',
    price: 1000,
    duration: '14 Days',
    badge: 'FOUNDATION RESET',
    popular: false,
    tagline: 'Rapid kickstart and baseline orientation for beginners.',
    description: 'A focused, two-week calibration protocol designed to eliminate guesswork and establish proper nutritional and workout structure from Day 1.',
    features: [
      'Customized diet plan based on goals and food preferences',
      'Customized workout plan',
      'Form and exercise guidance',
      'Doubt support throughout the plan',
      'Progress tracking and necessary adjustments'
    ],
    notIncluded: [
      'Weekly scheduled video technique audits',
      'Unlimited mid-week dietary re-calibrations',
      'Direct 1-on-1 WhatsApp priority channel'
    ],
    idealFor: 'Beginners or experienced lifters experiencing a plateau who need an immediate structured reset.'
  },
  {
    id: 'one-month',
    name: 'One-Month Coaching',
    slug: 'one-month-coaching',
    price: 1599,
    duration: '30 Days',
    badge: 'MOMENTUM BUILDER',
    popular: false,
    tagline: 'Deep habit building and progressive adaptation.',
    description: 'Comprehensive 4-week coaching regime designed to establish progressive overload mechanics and optimize digestive metabolic response.',
    features: [
      'Everything included in the two-week plan',
      'Weekly progress reviews',
      'Diet modifications based on results',
      'Workout progression updates',
      'Priority support'
    ],
    notIncluded: [
      'Monthly structural physique assessments',
      'Long-term metabolic reverse dieting protocol'
    ],
    idealFor: 'Committed trainees looking for structured weekly feedback and progression management.'
  },
  {
    id: 'three-month',
    name: 'Three-Month Transformation',
    slug: 'three-month-transformation',
    price: 4000,
    duration: '90 Days',
    badge: 'COMPLETE OVERHAUL',
    popular: false,
    tagline: 'Noticeable physiological and metabolic body recomposition.',
    description: 'A full quarter of dedicated, high-touch coaching and relentless accountability. Experience dramatic improvements in strength, body fat reduction, and muscle definition.',
    features: [
      'Complete coaching and accountability',
      'Regular plan updates',
      'Monthly physique assessment',
      'Continuous guidance to build sustainable habits',
      'Priority support throughout',
      'Comprehensive macro-nutrient adjustments'
    ],
    notIncluded: [
      'Unlimited real-time plan adjustments',
      'Seasonal lifestyle integration mentorship'
    ],
    idealFor: 'Individuals ready for a verified, visible body transformation with dedicated accountability.'
  },
  {
    id: 'six-month',
    name: 'Six-Month Elite Transformation',
    slug: 'six-month-elite-transformation',
    price: 6000,
    duration: '180 Days',
    badge: 'BEST VALUE',
    popular: true,
    tagline: 'Our flagship elite transformation program with guaranteed results.',
    description: 'Long-term body transformation coaching engineered for serious athletes and executives. Covers all phases: aggressive fat loss, metabolic priming, lean hypertrophy, and sustainable lifestyle anchoring.',
    features: [
      'Long-term body transformation coaching',
      'Unlimited plan adjustments',
      'Detailed progress monitoring',
      'Personalized nutrition and training guidance',
      'Accountability and support throughout the journey',
      'Suitable for fat loss, muscle gain, or body recomposition',
      'Priority direct WhatsApp communication line',
      'Bi-weekly video form audits and corrective feedback'
    ],
    notIncluded: [],
    idealFor: 'Trainees seeking a total, life-defining physique metamorphosis with maximum coach bandwidth.'
  },
  {
    id: 'one-year',
    name: 'One-Year Transformation',
    slug: 'one-year-transformation',
    price: 10000,
    duration: '365 Days',
    badge: 'ULTIMATE MASTERY',
    popular: false,
    tagline: 'One year. A long-term commitment to more sustainable goals.',
    description: 'One year. A long-term commitment to more sustainable goals. Fully bespoke athlete development covering multiple training mesocycles, metabolic adaptation, travel regimens, and permanent lifestyle transformation.',
    features: [
      'Complete 365-day athlete development mentorship',
      'Multi-phase periodization (Hypertrophy, Strength, Cut, Maintenance)',
      'Unlimited real-time diet and training adjustments',
      'Metabolic reverse-dieting and hormonal health optimization',
      'Travel and social dining execution protocols',
      'VIP priority 1-on-1 direct coaching line with Arjun Sivan (+91 6282 853 207)',
      'Lifetime transformation knowledge base access'
    ],
    notIncluded: [],
    idealFor: 'High-performing executives and athletes seeking lifelong physical mastery, injury resilience, and sustainable habits.'
  }
];

export const planComparisonFeatures = [
  { name: 'Custom Diet Plan & Grocery Framework', plans: ['yes', 'yes', 'yes', 'yes', 'yes'] },
  { name: 'Custom Resistance Training Plan', plans: ['yes', 'yes', 'yes', 'yes', 'yes'] },
  { name: 'Exercise Form & Technique Guidance', plans: ['yes', 'yes', 'yes', 'yes', 'yes'] },
  { name: 'Doubt & Support Channel', plans: ['Standard', 'Priority', 'Priority', 'VIP Direct Line', 'VIP 24/7 Mentorship'] },
  { name: 'Review Frequency', plans: ['End of Plan', 'Weekly', 'Weekly + Monthly', 'Weekly + Bi-weekly Video', 'Continuous Dynamic'] },
  { name: 'Diet Re-Calibrations', plans: ['1 Adjustment', 'Weekly', 'Bi-weekly', 'Unlimited', 'Unlimited'] },
  { name: 'Physique & Biometric Assessments', plans: ['Initial', 'Initial + Final', 'Monthly', 'Bi-weekly', 'Weekly Telemetry'] },
  { name: 'Video Movement Audits', plans: ['no', 'no', 'Monthly', 'Bi-weekly', 'Unlimited'] },
  { name: 'Reverse Dieting / Maintenance Phase', plans: ['no', 'no', 'no', 'Included', 'Included'] }
];
