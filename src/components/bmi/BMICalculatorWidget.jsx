import React, { useState, useRef } from 'react';
import { calculateTDEE, WA_COACH_NUMBER } from '../../utils/calorieCalculator';
import {
  User,
  Activity,
  Dumbbell,
  Calculator,
  ArrowRight,
  Info,
  Clock,
  Footprints,
  Lock,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';

const DEFAULT_INPUTS = {
  sex: 'm',
  age: '28',
  heightCm: '172',
  weightKg: '78',
  bodyFat: '',
  jobFactor: '1.20',
  steps: '8000',
  sits3h: false,
  met: '4.5',
  sessionsPerWeek: '4',
  minutesPerSession: '60',
  surplusBase: '0.07',
  isMedicalBlocked: false,
};

export const BMICalculatorWidget = () => {
  // Inputs (seeded from defaults so the mount calculation is reproducible)
  const [sex, setSex] = useState(DEFAULT_INPUTS.sex);
  const [age, setAge] = useState(DEFAULT_INPUTS.age);
  const [heightCm, setHeightCm] = useState(DEFAULT_INPUTS.heightCm);
  const [weightKg, setWeightKg] = useState(DEFAULT_INPUTS.weightKg);
  const [bodyFat, setBodyFat] = useState(DEFAULT_INPUTS.bodyFat);
  const [jobFactor, setJobFactor] = useState(DEFAULT_INPUTS.jobFactor);
  const [steps, setSteps] = useState(DEFAULT_INPUTS.steps);
  const [sits3h, setSits3h] = useState(DEFAULT_INPUTS.sits3h);
  const [met, setMet] = useState(DEFAULT_INPUTS.met);
  const [sessionsPerWeek, setSessionsPerWeek] = useState(
    DEFAULT_INPUTS.sessionsPerWeek
  );
  const [minutesPerSession, setMinutesPerSession] = useState(
    DEFAULT_INPUTS.minutesPerSession
  );
  const [surplusBase, setSurplusBase] = useState(DEFAULT_INPUTS.surplusBase);
  const [isMedicalBlocked, setIsMedicalBlocked] = useState(
    DEFAULT_INPUTS.isMedicalBlocked
  );

  // Results & Errors
  const [result, setResult] = useState(() => {
    const initial = calculateTDEE(DEFAULT_INPUTS);
    return initial.error ? null : initial;
  });
  const [error, setError] = useState(() => {
    const initial = calculateTDEE(DEFAULT_INPUTS);
    return initial.error ? initial.error : '';
  });
  const resultRef = useRef(null);

  const runCalculation = (scrollToResult = false) => {
    setError('');

    const res = calculateTDEE({
      sex,
      age,
      heightCm,
      weightKg,
      bodyFat,
      jobFactor,
      steps,
      sits3h,
      met,
      sessionsPerWeek,
      minutesPerSession,
      surplusBase,
      isMedicalBlocked,
    });

    if (res.error) {
      setError(res.error);
      setResult(null);
    } else {
      setResult(res);
      setError('');
      if (scrollToResult) {
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCalculation(true);
  };

  return (
    <div className="w-full text-white font-inter">
      {/* ========================================================
          MASTER CALCULATOR CARD (MATCHING USER MOCKUP EXACTLY)
      ======================================================== */}
      <div className="relative rounded-3xl bg-[#0c0d11]/95 border border-white/10 shadow-[0_0_50px_rgba(237,4,23,0.12),0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Ambient Top Red Edge Glow */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#ED0417]/70 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-14 bg-[#ED0417]/12 blur-2xl pointer-events-none" />

        <form onSubmit={handleSubmit}>
          {/* 3-COLUMN INPUT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
            {/* COLUMN 1: YOUR DETAILS */}
            <div className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                {/* Column Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#ED0417] text-white flex items-center justify-center shadow-[0_0_15px_rgba(237,4,23,0.4)] shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-barlow font-bold text-lg text-white uppercase tracking-wide leading-tight">
                      Your Details
                    </h2>
                    <p className="text-xs text-[#8E8E93]">
                      Basic information about you
                    </p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  {/* Row 1: Sex & Age */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="user-sex" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                        Sex
                      </label>
                      <div className="relative">
                        <select
                          id="user-sex"
                          value={sex}
                          onChange={(e) => setSex(e.target.value)}
                          className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#ED0417] appearance-none cursor-pointer pr-8 transition-colors"
                        >
                          <option value="m">Male</option>
                          <option value="f">Female</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#8E8E93] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="user-age" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                        Age
                      </label>
                      <input
                        id="user-age"
                        type="number"
                        inputMode="numeric"
                        min="18"
                        max="99"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="28"
                        className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ED0417] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Height & Weight */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="user-ht" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                        Height (cm)
                      </label>
                      <input
                        id="user-ht"
                        type="number"
                        inputMode="decimal"
                        value={heightCm}
                        onChange={(e) => setHeightCm(e.target.value)}
                        placeholder="172"
                        className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ED0417] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="user-wt" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                        Weight (kg)
                      </label>
                      <input
                        id="user-wt"
                        type="number"
                        inputMode="decimal"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                        placeholder="78"
                        className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ED0417] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 3: Body Fat % (optional) */}
                  <div>
                    <label htmlFor="user-bf" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                      Body fat % (optional)
                    </label>
                    <input
                      id="user-bf"
                      type="number"
                      inputMode="decimal"
                      step="any"
                      min="3"
                      max="60"
                      value={bodyFat}
                      onChange={(e) => setBodyFat(e.target.value)}
                      placeholder="Leave blank if unknown"
                      className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ED0417] transition-colors"
                    />
                    <div className="flex items-center gap-1.5 text-[11px] text-[#8E8E93] mt-2">
                      <Info className="w-3.5 h-3.5 text-[#8E8E93] shrink-0" />
                      <span>Blank: we estimate it from BMI, age and sex (less accurate).</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN 2: DAILY ACTIVITY */}
            <div className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                {/* Column Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#ED0417] text-white flex items-center justify-center shadow-[0_0_15px_rgba(237,4,23,0.4)] shrink-0">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-barlow font-bold text-lg text-white uppercase tracking-wide leading-tight">
                      Daily Activity
                    </h2>
                    <p className="text-xs text-[#8E8E93]">
                      Your day-to-day movement level
                    </p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  {/* Your day-to-day */}
                  <div>
                    <label htmlFor="act-job" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                      Your day-to-day
                    </label>
                    <div className="relative">
                      <select
                        id="act-job"
                        value={jobFactor}
                        onChange={(e) => setJobFactor(e.target.value)}
                        className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#ED0417] appearance-none cursor-pointer pr-8 transition-colors"
                      >
                        <option value="1.10">Desk job, mostly sitting</option>
                        <option value="1.20">Mixed or standing</option>
                        <option value="1.30">On my feet all day</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#8E8E93] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Average steps per day */}
                  <div>
                    <label htmlFor="act-steps" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                      Average steps per day
                    </label>
                    <div className="relative">
                      <Footprints className="w-4 h-4 text-[#8E8E93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="act-steps"
                        type="number"
                        inputMode="numeric"
                        min="0"
                        max="50000"
                        step="500"
                        value={steps}
                        onChange={(e) => setSteps(e.target.value)}
                        placeholder="8000"
                        className="w-full bg-[#131418] border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ED0417] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Sits 3h checkbox */}
                  <div className="pt-2">
                    <label className="flex items-center gap-3 cursor-pointer text-xs sm:text-sm text-[#C5C7CA] select-none">
                      <input
                        type="checkbox"
                        checked={sits3h}
                        onChange={(e) => setSits3h(e.target.checked)}
                        className="w-4 h-4 rounded border-white/20 bg-[#131418] text-[#ED0417] focus:ring-0 cursor-pointer accent-[#ED0417]"
                      />
                      <span>I often sit more than 3 hours at a stretch</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN 3: TRAINING */}
            <div className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                {/* Column Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#ED0417] text-white flex items-center justify-center shadow-[0_0_15px_rgba(237,4,23,0.4)] shrink-0">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-barlow font-bold text-lg text-white uppercase tracking-wide leading-tight">
                      Training
                    </h2>
                    <p className="text-xs text-[#8E8E93]">
                      Your workout details
                    </p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  {/* Training style */}
                  <div>
                    <label htmlFor="trn-style" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                      Training style
                    </label>
                    <div className="relative">
                      <select
                        id="trn-style"
                        value={met}
                        onChange={(e) => setMet(e.target.value)}
                        className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#ED0417] appearance-none cursor-pointer pr-8 transition-colors"
                      >
                        <option value="3.5">Powerlifting</option>
                        <option value="4.5">Bodybuilding</option>
                        <option value="7">Athlete or sport</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#8E8E93] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Sessions / week & Minutes / session */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="trn-days" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                        Sessions / week
                      </label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-[#8E8E93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="trn-days"
                          type="number"
                          inputMode="numeric"
                          min="0"
                          max="14"
                          value={sessionsPerWeek}
                          onChange={(e) => setSessionsPerWeek(e.target.value)}
                          placeholder="4"
                          className="w-full bg-[#131418] border border-white/10 rounded-lg pl-8 pr-2.5 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ED0417] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="trn-mins" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                        Minutes / session
                      </label>
                      <div className="relative">
                        <Clock className="w-3.5 h-3.5 text-[#8E8E93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="trn-mins"
                          type="number"
                          inputMode="numeric"
                          min="0"
                          max="240"
                          step="5"
                          value={minutesPerSession}
                          onChange={(e) => setMinutesPerSession(e.target.value)}
                          placeholder="60"
                          className="w-full bg-[#131418] border border-white/10 rounded-lg pl-8 pr-2.5 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ED0417] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Lifting experience */}
                  <div>
                    <label htmlFor="trn-lvl" className="block text-xs text-[#8E8E93] font-medium mb-1.5">
                      Lifting experience
                    </label>
                    <div className="relative">
                      <select
                        id="trn-lvl"
                        value={surplusBase}
                        onChange={(e) => setSurplusBase(e.target.value)}
                        className="w-full bg-[#131418] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#ED0417] appearance-none cursor-pointer pr-8 transition-colors"
                      >
                        <option value="0.12">Beginner (under 1 year)</option>
                        <option value="0.07">Intermediate (1–3 years)</option>
                        <option value="0.04">Advanced (3+ years)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#8E8E93] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Medical checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#C5C7CA] select-none">
                      <input
                        type="checkbox"
                        checked={isMedicalBlocked}
                        onChange={(e) => setIsMedicalBlocked(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-white/20 bg-[#131418] text-[#ED0417] focus:ring-0 cursor-pointer accent-[#ED0417]"
                      />
                      <span>I’m pregnant, breastfeeding, or have a medical condition affecting diet</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FULL-WIDTH ACTION BUTTON */}
          <div className="p-6 sm:p-7 pt-2">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#ED0417] via-[#E50924] to-[#B3061A] text-white font-barlow font-bold uppercase tracking-wider text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(237,4,23,0.5)] hover:shadow-[0_0_45px_rgba(237,4,23,0.75)] hover:scale-[1.008] active:scale-[0.99] transition-all cursor-pointer"
            >
              <Calculator className="w-5 h-5 text-white" />
              <span>Calculate My Calories</span>
              <ArrowRight className="w-5 h-5 text-white ml-0.5" />
            </button>

            {error && (
              <p className="text-sm text-[#FF4D5E] font-medium pt-3 text-center" role="alert">
                {error}
              </p>
            )}
          </div>
        </form>
      </div>

      {/* ========================================================
          RESULTS DASHBOARD (APPEARS WHEN CALCULATED)
      ======================================================== */}
      {result && (
        <section ref={resultRef} className="mt-8 space-y-6 animate-fadeIn">
          {/* STATS HIGHLIGHT CARD */}
          <div className="rounded-3xl bg-[#0c0d11]/95 border border-white/10 p-6 sm:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.85)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-white/[0.08] gap-2">
              <div>
                <h3 className="font-barlow font-bold uppercase text-xl text-white tracking-wide">
                  Your Calorie Targets
                </h3>
                <p className="text-xs text-[#8E8E93]">
                  Precision intake based on your movement, training intensity and body composition
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {/* TDEE Main */}
              <div className="sm:col-span-2 lg:col-span-1 bg-[#131418] border-2 border-[#ED0417]/50 rounded-2xl p-4 flex flex-col justify-between shadow-[0_0_20px_rgba(237,4,23,0.15)]">
                <div>
                  <span className="block text-xs font-barlow font-bold uppercase text-[#ED0417] tracking-wider">
                    Maintenance (TDEE)
                  </span>
                  <div className="font-barlow font-black text-3xl sm:text-4xl text-white tracking-tight leading-tight my-1">
                    {result.tdee.toLocaleString()}
                  </div>
                </div>
                <span className="block text-xs text-[#8E8E93]">kcal per day</span>
              </div>

              {/* Fat Loss */}
              <div className="bg-[#131418] border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="block text-xs font-barlow font-bold uppercase text-[#8E8E93] tracking-wider">
                    Fat Loss
                  </span>
                  <div className="font-barlow font-black text-2xl sm:text-3xl text-white tracking-tight my-1">
                    {result.goals.fatLoss.kcal.toLocaleString()}
                  </div>
                </div>
                <span className="block text-xs text-[#8E8E93] leading-snug">
                  {result.goals.fatLoss.pctChange} · about {result.goals.fatLoss.weeklyRate}
                </span>
              </div>

              {/* Lean Gain */}
              <div className="bg-[#131418] border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="block text-xs font-barlow font-bold uppercase text-[#8E8E93] tracking-wider">
                    Lean Gain
                  </span>
                  <div className="font-barlow font-black text-2xl sm:text-3xl text-white tracking-tight my-1">
                    {result.goals.leanGain.kcal.toLocaleString()}
                  </div>
                </div>
                <span className="block text-xs text-[#8E8E93] leading-snug">
                  {result.goals.leanGain.pctChange} · slow, lean
                </span>
              </div>

              {/* Muscle Building */}
              <div className="bg-[#131418] border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="block text-xs font-barlow font-bold uppercase text-[#8E8E93] tracking-wider">
                    Muscle Building
                  </span>
                  <div className="font-barlow font-black text-2xl sm:text-3xl text-white tracking-tight my-1">
                    {result.goals.muscle.kcal.toLocaleString()}
                  </div>
                </div>
                <span className="block text-xs text-[#8E8E93] leading-snug">
                  {result.goals.muscle.pctChange} · steady
                </span>
              </div>

              {/* Bulking */}
              <div className="bg-[#131418] border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="block text-xs font-barlow font-bold uppercase text-[#8E8E93] tracking-wider">
                    Bulking
                  </span>
                  <div className="font-barlow font-black text-2xl sm:text-3xl text-white tracking-tight my-1">
                    {result.goals.bulk.kcal.toLocaleString()}
                  </div>
                </div>
                <span className="block text-xs text-[#8E8E93] leading-snug">
                  {result.goals.bulk.pctChange} · fast
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#8E8E93] mt-5 leading-relaxed pt-3 border-t border-white/[0.06]">
              {result.metaSummary}
            </p>
          </div>

          {/* LOCKED 1:1 COACHING BOX */}
          <div className="rounded-3xl bg-[#0c0d11]/95 border-2 border-dashed border-[#ED0417]/40 p-6 sm:p-8 text-center relative overflow-hidden">
            {/* Blurred macro preview */}
            <div
              className="text-xs sm:text-sm text-[#777] font-mono select-none pointer-events-none filter blur-[5px] mb-3 leading-relaxed opacity-50"
              aria-hidden="true"
            >
              Protein 164 g · Carbs 290 g · Fat 68 g<br />
              Carb cycling: high 3 days, low 4 days<br />
              Refeed and diet break schedule
            </div>

            <div className="max-w-xl mx-auto relative z-10">
              <div className="w-12 h-12 rounded-full bg-[#180406] border border-[#ED0417]/40 flex items-center justify-center text-[#ED0417] mx-auto mb-3 shadow-[0_0_20px_rgba(237,4,23,0.3)]">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-barlow font-bold uppercase text-xl sm:text-2xl text-white mb-2 tracking-wide">
                Macros and Strategy are Coached 1:1
              </h3>
              <p className="text-xs sm:text-sm text-[#C5C7CA] mb-5 leading-relaxed font-inter">
                Your protein, carbs and fat split, calorie and carb cycling, refeeds and the periodized plan to reach your goal are customized personally by Coach Arjun.
              </p>

              <a
                href={result.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-barlow font-bold uppercase tracking-wider text-sm shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Get My Macros on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* EQUATIONS ACCORDION */}
          <div className="rounded-2xl bg-[#0c0d11]/95 border border-white/10 p-4 sm:p-5">
            <details className="cursor-pointer group">
              <summary className="text-xs sm:text-sm font-barlow font-bold uppercase tracking-wider text-white outline-none select-none flex items-center justify-between">
                <span>For the developer: equations & physiological references</span>
                <ChevronDown className="w-4 h-4 text-[#8E8E93] group-open:rotate-180 transition-transform" />
              </summary>
              <pre className="mt-3 p-4 bg-[#08090b] border border-white/10 rounded-xl text-[11px] font-mono text-[#8E8E93] overflow-x-auto leading-relaxed">
{`INPUTS: sex, age, height_cm, weight_kg, bf% (optional),
 job_factor (1.10 / 1.20 / 1.30), steps, sits3h (bool),
 MET (3.5 PL / 4.5 BB / 7 athlete), sessions/wk, minutes,
 surplus_base (0.12 beginner / 0.07 inter / 0.04 adv)

1. BODY FAT (if blank)
 BMI = kg / (m^2)
 BF% = 1.2*BMI + 0.23*age - 10.8*(1 male, 0 female) - 5.4

2. BMR
 LBM = kg * (1 - BF/100)
 BF given:   BMR = 370 + 21.6 * LBM   (Katch-McArdle)
 BF blank:   Mifflin-St Jeor
   M: 10*kg + 6.25*cm - 5*age + 5
   F: 10*kg + 6.25*cm - 5*age - 161
 (Option: Cunningham 500 + 22*LBM for athletes with BF given)

3. DAILY MOVEMENT
 base = BMR * job_factor * (sits3h ? 0.97 : 1)
 step_kcal = max(0, steps - 3000) * kg * 0.0004

4. TRAINING
 session_kcal = (MET - 1) * kg * (minutes / 60)
 train_kcal = session_kcal * sessions / 7

5. TDEE
 TDEE = (base + step_kcal + train_kcal) * 1.08   (1.08 = TEF)

6. GOALS
 deficit% = 0.22 if BF>25, 0.17 if 15-25, 0.12 if <15
 fat_loss = TDEE * (1 - deficit%)
   - cap loss at 1% bodyweight/week: deficit_kcal <= kg*0.01*7700/7
 lean_gain = TDEE * (1 + surplus_base * 0.5)
 muscle    = TDEE * (1 + surplus_base)
 bulk      = TDEE * (1 + min(surplus_base * 1.5, 0.20))

7. SAFETY
 floor = max(BMR, 1200 female / 1500 male)
 fat_loss = max(fat_loss, floor)
 Block: age < 18, pregnant/breastfeeding/medical box ticked.
 Validate ranges (age 18-99, height 120-230, weight 35-250).
 Round all results to nearest 10 kcal.

8. LOCKED (not shown): protein/fat/carb split, cycling, refeeds.
 CTA opens https://wa.me/${WA_COACH_NUMBER}?text=ENCODED_MESSAGE`}
              </pre>
            </details>
          </div>

          {/* FOOTNOTE */}
          <p className="text-xs text-[#787f87] text-center leading-relaxed">
            Estimates only, typically within 10–15%. Track your weight for 2 weeks and adjust by 100–200 kcal if the trend is off. Not medical advice.
          </p>
        </section>
      )}
    </div>
  );
};
