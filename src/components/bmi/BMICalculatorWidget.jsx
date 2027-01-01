import React, { useMemo, useState } from 'react';
import { calculateTDEE } from '../../utils/calorieCalculator';
import { ArrowUpRight, AlertCircle, RotateCcw } from 'lucide-react';

const DEFAULT_INPUTS = {
  sex: 'm',
  age: 28,
  heightCm: 172,
  weightKg: 78,
  bodyFat: '',
  jobFactor: '1.20',
  steps: 8000,
  sits3h: false,
  met: '4.5',
  sessionsPerWeek: 4,
  minutesPerSession: 60,
  surplusBase: '0.07',
  isMedicalBlocked: false,
};

const PillGroup = ({ options, value, onChange, name }) => (
  <div
    role="radiogroup"
    aria-label={name}
    className="grid gap-1.5 rounded-lg bg-[#141414] p-1 border border-white/[0.07]"
    style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
  >
    {options.map((opt) => {
      const active = String(value) === String(opt.value);
      return (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={active}
          onClick={() => onChange(opt.value)}
          className={`rounded-md px-2 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
            active
              ? 'bg-[#E50924] text-white'
              : 'text-[#9A9A9A] hover:text-white hover:bg-white/[0.04]'
          }`}
        >
          {opt.label}
        </button>
      );
    })}
  </div>
);

const SliderField = ({
  id,
  label,
  value,
  unit,
  min,
  max,
  step = 1,
  onChange,
}) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-xs font-medium text-[#A6A6A6]">
        {label}
      </label>
      <div className="flex items-center gap-1 rounded-md bg-[#141414] border border-white/[0.08] px-2.5 py-1">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-14 bg-transparent text-right text-xs font-semibold text-white tabular-nums focus:outline-none"
        />
        {unit && <span className="text-[11px] text-[#7A7A7A]">{unit}</span>}
      </div>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={Number(value) || min}
      onChange={(e) => onChange(Number(e.target.value))}
      aria-label={label}
      className="w-full h-1.5 rounded-full bg-white/[0.1] appearance-none cursor-pointer accent-[#E50924]"
    />
  </div>
);

export const BMICalculatorWidget = () => {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);
  const [selectedGoal, setSelectedGoal] = useState('fatLoss');

  const update = (key, val) => {
    setInputs((prev) => ({ ...prev, [key]: val }));
  };

  const reset = () => {
    setInputs(DEFAULT_INPUTS);
    setSelectedGoal('fatLoss');
  };

  const result = useMemo(() => calculateTDEE(inputs), [inputs]);

  const tefKcal = result.error
    ? 0
    : Math.max(0, result.tdee - (result.baseMovement + result.stepKcal + result.trainKcal));

  const breakdown = result.error
    ? []
    : [
        { label: 'BMR', value: result.bmr, color: 'bg-white/80' },
        {
          label: 'Activity',
          value: Math.max(0, result.baseMovement - result.bmr),
          color: 'bg-[#A6A6A6]',
        },
        { label: 'Steps', value: result.stepKcal, color: 'bg-[#E50924]/70' },
        { label: 'Training', value: result.trainKcal, color: 'bg-[#E50924]' },
        { label: 'TEF', value: tefKcal, color: 'bg-white/30' },
      ];

  const totalBreakdown = breakdown.reduce((sum, item) => sum + item.value, 0) || 1;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: CLEAN INTERACTIVE INPUTS */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0D0D0D] border border-white/[0.08] p-5 sm:p-7 space-y-6">
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
            <div>
              <h3 className="text-base font-semibold text-white tracking-tight">
                Your Metrics
              </h3>
              <p className="text-xs text-[#8A8A8A] mt-0.5">
                Adjust any slider — calories update live.
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] px-2.5 py-1.5 text-[11px] font-medium text-[#9A9A9A] hover:text-white hover:border-white/[0.25] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Sex & Body Fat */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-[#A6A6A6]">Sex</span>
              <PillGroup
                name="Sex"
                value={inputs.sex}
                onChange={(v) => update('sex', v)}
                options={[
                  { value: 'm', label: 'Male' },
                  { value: 'f', label: 'Female' },
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-bf" className="block text-xs font-medium text-[#A6A6A6]">
                Body fat % <span className="text-[#666]">(optional)</span>
              </label>
              <input
                id="calc-bf"
                type="number"
                inputMode="decimal"
                step="any"
                min="3"
                max="60"
                value={inputs.bodyFat}
                onChange={(e) => update('bodyFat', e.target.value)}
                placeholder="Auto-estimate"
                className="w-full h-[38px] rounded-lg bg-[#141414] border border-white/[0.08] px-3 text-xs text-white placeholder-[#555] focus:outline-none focus:border-[#E50924] transition-colors"
              />
            </div>
          </div>

          {/* Sliders: Age, Height, Weight */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <SliderField
              id="calc-age"
              label="Age"
              value={inputs.age}
              unit="yrs"
              min={18}
              max={85}
              onChange={(v) => update('age', v)}
            />
            <SliderField
              id="calc-height"
              label="Height"
              value={inputs.heightCm}
              unit="cm"
              min={130}
              max={220}
              onChange={(v) => update('heightCm', v)}
            />
            <SliderField
              id="calc-weight"
              label="Weight"
              value={inputs.weightKg}
              unit="kg"
              min={35}
              max={200}
              onChange={(v) => update('weightKg', v)}
            />
          </div>

          <div className="h-px bg-white/[0.06]" />

          {/* Activity */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-[#A6A6A6]">Daily job</span>
              <PillGroup
                name="Daily job"
                value={inputs.jobFactor}
                onChange={(v) => update('jobFactor', v)}
                options={[
                  { value: '1.10', label: 'Desk' },
                  { value: '1.20', label: 'Mixed' },
                  { value: '1.30', label: 'Active' },
                ]}
              />
            </div>

            <SliderField
              id="calc-steps"
              label="Average steps per day"
              value={inputs.steps}
              unit="steps"
              min={0}
              max={25000}
              step={500}
              onChange={(v) => update('steps', v)}
            />
          </div>

          <div className="h-px bg-white/[0.06]" />

          {/* Training */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#A6A6A6]">Training style</span>
                <PillGroup
                  name="Training style"
                  value={inputs.met}
                  onChange={(v) => update('met', v)}
                  options={[
                    { value: '3.5', label: 'Power' },
                    { value: '4.5', label: 'Hypertrophy' },
                    { value: '7.0', label: 'Athlete' },
                  ]}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#A6A6A6]">Experience</span>
                <PillGroup
                  name="Experience"
                  value={inputs.surplusBase}
                  onChange={(v) => update('surplusBase', v)}
                  options={[
                    { value: '0.12', label: 'Beginner' },
                    { value: '0.07', label: 'Interm.' },
                    { value: '0.04', label: 'Advanced' },
                  ]}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <SliderField
                id="calc-sessions"
                label="Sessions / week"
                value={inputs.sessionsPerWeek}
                unit="days"
                min={0}
                max={10}
                onChange={(v) => update('sessionsPerWeek', v)}
              />
              <SliderField
                id="calc-minutes"
                label="Minutes / session"
                value={inputs.minutesPerSession}
                unit="min"
                min={0}
                max={150}
                step={5}
                onChange={(v) => update('minutesPerSession', v)}
              />
            </div>
          </div>

          {/* Minimal toggles */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#8A8A8A]">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inputs.sits3h}
                onChange={(e) => update('sits3h', e.target.checked)}
                className="accent-[#E50924] rounded"
              />
              <span>Sit 3+ hours straight daily</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inputs.isMedicalBlocked}
                onChange={(e) => update('isMedicalBlocked', e.target.checked)}
                className="accent-[#E50924] rounded"
              />
              <span>Pregnant / medical diet condition</span>
            </label>
          </div>
        </div>

        {/* RIGHT: LIVE RESULT SUMMARY */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-[#0D0D0D] border border-white/[0.08] p-5 sm:p-7 space-y-6">
          {result.error ? (
            <div className="flex items-start gap-3 rounded-xl bg-[#E50924]/10 border border-[#E50924]/30 p-4 text-xs text-[#FF8A97] leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#E50924]" />
              <span>{result.error}</span>
            </div>
          ) : (
            <>
              {/* Maintenance Hero Stat */}
              <div className="border-b border-white/[0.07] pb-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E50924]">
                  Maintenance (TDEE)
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-white tabular-nums">
                    {result.tdee.toLocaleString()}
                  </span>
                  <span className="text-sm text-[#8A8A8A]">kcal / day</span>
                </div>
                <p className="mt-2 text-xs text-[#8A8A8A] leading-relaxed">
                  {result.bmrFormulaName} · Est. BF {result.bodyFat}% · BMI {result.bmi}
                </p>
              </div>

              {/* Interactive Goal Cards */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[#A6A6A6]">
                  Target Goal
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {Object.entries(result.goals).map(([key, goal]) => {
                    const active = selectedGoal === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedGoal(key)}
                        className={`text-left rounded-xl p-3 border transition-all duration-150 ${
                          active
                            ? 'bg-[#E50924]/10 border-[#E50924]/60'
                            : 'bg-[#141414] border-white/[0.06] hover:border-white/[0.18]'
                        }`}
                      >
                        <div className="text-[11px] text-[#9A9A9A]">{goal.title}</div>
                        <div className="mt-1 text-xl font-semibold text-white tabular-nums">
                          {goal.kcal.toLocaleString()}
                        </div>
                        <div className="mt-0.5 text-[10px] font-medium text-[#E50924]">
                          {goal.pctChange}
                          {goal.weeklyRate ? ` · ${goal.weeklyRate}` : ''}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Proportional Energy Breakdown Bar */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] text-[#8A8A8A]">
                  <span>Daily Energy Breakdown</span>
                  <span>{result.tdee.toLocaleString()} kcal</span>
                </div>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  {breakdown.map((item) => (
                    <div
                      key={item.label}
                      className={`${item.color} h-full transition-all duration-300`}
                      style={{ width: `${(item.value / totalBreakdown) * 100}%` }}
                      title={`${item.label}: ${Math.round(item.value)} kcal`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#8A8A8A]">
                  {breakdown.map((item) => (
                    <span key={item.label} className="inline-flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                      {item.label} {Math.round(item.value)}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-2 space-y-2.5">
                <a
                  href={result.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E50924] hover:bg-[#c8071e] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
                >
                  <span>Get My Macros on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-[#6E6E6E] leading-relaxed text-center">
                  Estimates only (~10–15%). Track weight for 2 weeks and adjust 100–200 kcal as needed.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BMICalculatorWidget;
