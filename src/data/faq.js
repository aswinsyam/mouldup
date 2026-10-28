export const faqData = [
  {
    id: 1,
    question: "What is MOULD UP?",
    category: "General",
    answer: "MOULD UP is an elite online fitness coaching and body transformation platform founded on the philosophy 'BUILD YOUR BODY. SHAPE YOUR MIND.' We combine sports science, biomechanically sound workout programming, personalized nutrition, and relentless daily accountability to help clients forge sustainable, athletic physiques.",
    action: { label: "Learn About MOULD UP", path: "/about" }
  },
  {
    id: 2,
    question: "How does online fitness coaching work?",
    category: "Coaching",
    answer: "Online coaching provides you with a 100% personalized training and nutrition regime designed specifically around your body mechanics, food preferences, schedule, and goals. You log your workouts, submit weekly video form check-ins, receive iterative nutritional adjustments, and communicate directly with your coach via WhatsApp for doubt resolution.",
    action: { label: "Explore Coaching Plans", path: "/coaching" }
  },
  {
    id: 3,
    question: "Which coaching plan should I choose?",
    category: "Coaching",
    answer: "If you want a quick baseline diagnostic and structured kickstart, choose the Two-Week Guidance (₹1,000). For deep habit formation and monthly momentum, the One-Month (₹1,599) or Three-Month (₹4,000) are excellent. For a total, life-defining physique transformation with maximum coach attention, our Six-Month Elite Transformation (₹6,000) is marked as our Best Value tier.",
    action: { label: "Compare All 5 Plans", path: "/coaching" }
  },
  {
    id: 4,
    question: "What is included in the two-week plan?",
    category: "Coaching",
    answer: "The Two-Week Guidance plan (₹1,000) includes: (1) A customized diet plan based on your specific goals and food preferences, (2) A customized workout plan, (3) Exercise form and technique guidance, (4) Direct doubt support throughout the 14 days, and (5) Progress tracking with necessary adjustments.",
    action: { label: "Enroll in 2-Week Plan", path: "/coaching" }
  },
  {
    id: 5,
    question: "What is included in the six-month program?",
    category: "Coaching",
    answer: "The Six-Month Elite Transformation (₹6,000 - Best Value) includes: (1) Long-term body transformation coaching, (2) Unlimited plan and macro adjustments, (3) Detailed weekly progress monitoring, (4) Personalized nutrition and training guidance, (5) Unwavering accountability and direct coach support, and (6) Suitability for fat loss, muscle gain, or body recomposition across multiple phases.",
    action: { label: "View 6-Month Elite Tier", path: "/coaching" }
  },
  {
    id: 6,
    question: "Do you provide customized diet plans?",
    category: "Nutrition",
    answer: "Yes, 100%. Every nutrition plan is tailored from scratch to your dietary lifestyle (Vegetarian, Non-Vegetarian, Vegan, Eggitarian, Jain, etc.), daily schedule, budget, and local grocery availability. We do not use cookie-cutter starvation diets or mandate exotic ingredients.",
    action: { label: "View Coaching Plans", path: "/coaching" }
  },
  {
    id: 7,
    question: "Are workout plans suitable for beginners?",
    category: "Training",
    answer: "Absolutely. We specialize in taking complete beginners with zero gym experience and teaching them safe, effective lifting biomechanics. Every exercise in your plan includes video guidance and direct form audit reviews so you can lift with confidence without risking injury.",
    action: { label: "Meet Coach Arjun", path: "/coach" }
  },
  {
    id: 8,
    question: "Can I connect with a coach?",
    category: "Community",
    answer: "Yes! Enrolled athletes get direct 1-on-1 access to Lead Coach Arjun Sivan via WhatsApp (+91 6282 853 207) and can connect with fellow transformation members, trainers, and athletes in our Fitness Connections network. Public visitors can preview member profiles; full messaging is unlocked upon coaching enrollment.",
    action: { label: "Explore Fitness Connections", path: "/community" }
  },
  {
    id: 9,
    question: "How can I purchase an e-book?",
    category: "E-Books",
    answer: "Visit our E-Book Store, browse through our science-backed masterclasses (ranging from Beginner Blueprint to Biomechanical Precision), add your chosen guide to your cart, and proceed to checkout. Digital guides come in PDF format with lifetime updates.",
    action: { label: "Browse E-Book Store", path: "/ebooks" }
  },
  {
    id: 10,
    question: "How does the BMI calculator work?",
    category: "Tools",
    answer: "Our BMI Calculator computes your Body Mass Index using the standard physiological formula: BMI = weight (kg) / [height (m)]². It provides an instant classification (Underweight, Healthy weight, Overweight, Obesity range) and explains your next steps. Please note: BMI is a screening metric and does not differentiate muscle mass from body fat.",
    action: { label: "Use BMI Calculator", path: "/bmi-calculator" }
  },
  {
    id: 11,
    question: "How do I track my progress?",
    category: "Coaching",
    answer: "Progress is tracked through a multi-dimensional telemetry system: weekly bodyweight rolling averages, front/side/back physique check-in photos, tape measurements, workout strength logs (reps & load), and subjective markers such as sleep quality, energy levels, and hunger ratings.",
    action: { label: "See Client Results", path: "/transformations" }
  },
  {
    id: 12,
    question: "How can I contact MOULD UP?",
    category: "Support",
    answer: "You can reach us through our official Contact page by submitting your inquiry or program questions. Our coaching team typically responds within 24 business hours.",
    action: { label: "Go to Contact Us", path: "/contact" }
  }
];

export const fallbackFaqResponse = {
  answer: "We could not find an exact match for your question in our predefined knowledge base. Please select one of the suggested questions above or reach out directly to our team via our Contact page.",
  action: { label: "Contact MOULD UP Team", path: "/contact" }
};
