import React, { useState } from 'react';
import { calculateBMI } from '../../utils/bmi';
import { Button } from '../common/Button';
import { AlertCircle, RotateCcw, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BMICalculatorWidget = ({ compact = false }) => {
  const [heightUnit, setHeightUnit] = useState('cm'); // 'cm' | 'ft'
  const [weightUnit, setWeightUnit] = useState('kg'); // 'kg' | 'lbs'

  const [heightCm, setHeightCm] = useState('175');
  const [feet, setFeet] = useState('5');
  const [inches, setInches] = useState('9');
  const [weight, setWeight] = useState('75');

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleCalculate = (e) => {
    e?.preventDefault();
    setError(null);

    const calcResult = calculateBMI({
      heightValue: heightCm,
      heightUnit,
      weightValue: weight,
      weightUnit,
      feet,
      inches,
    });

    if (calcResult.error) {
      setError(calcResult.error);
      setResult(null);
    } else {
      setResult(calcResult);
      setError(null);
    }
  };

  const handleReset = () => {
    setHeightCm('175');
    setFeet('5');
    setInches('9');
    setWeight('75');
    setResult(null);
    setError(null);
  };

  const handleHeightUnitChange = (newUnit) => {
    if (newUnit === heightUnit) return;
    if (newUnit === 'ft') {
      const cmVal = parseFloat(heightCm) || 175;
      const totalInches = cmVal / 2.54;
      const ft = Math.floor(totalInches / 12);
      const inc = Math.round(totalInches % 12);
      setFeet(ft.toString());
      setInches(inc.toString());
    } else {
      const ftVal = parseFloat(feet) || 5;
      const incVal = parseFloat(inches) || 9;
      const cm = Math.round((ftVal * 12 + incVal) * 2.54);
      setHeightCm(cm.toString());
    }
    setHeightUnit(newUnit);
  };

  const handleWeightUnitChange = (newUnit) => {
    if (newUnit === weightUnit) return;
    const currentWeight = parseFloat(weight) || 75;
    if (newUnit === 'lbs') {
      setWeight(Math.round(currentWeight * 2.20462).toString());
    } else {
      setWeight(Math.round(currentWeight / 2.20462).toString());
    }
    setWeightUnit(newUnit);
  };

  return (
    <div className="rounded bg-[#111111] border border-[#292929] p-6 sm:p-8 shadow-xl">
      <form onSubmit={handleCalculate} className="space-y-6">
        {/* Height section */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA]">
              Height
            </label>
            <div className="inline-flex rounded bg-[#0B0B0B] p-0.5 border border-[#292929]">
              <button
                type="button"
                onClick={() => handleHeightUnitChange('cm')}
                className={`px-2.5 py-1 text-[11px] font-barlow font-bold uppercase rounded transition-colors ${
                  heightUnit === 'cm' ? 'bg-[#E50924] text-white' : 'text-[#A6A6A6] hover:text-white'
                }`}
              >
                Centimetres (CM)
              </button>
              <button
                type="button"
                onClick={() => handleHeightUnitChange('ft')}
                className={`px-2.5 py-1 text-[11px] font-barlow font-bold uppercase rounded transition-colors ${
                  heightUnit === 'ft' ? 'bg-[#E50924] text-white' : 'text-[#A6A6A6] hover:text-white'
                }`}
              >
                Feet / Inches
              </button>
            </div>
          </div>

          {heightUnit === 'cm' ? (
            <div className="relative">
              <input
                type="number"
                step="any"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="175"
                className="w-full px-4 py-3 rounded bg-[#0B0B0B] border border-[#292929] text-white text-base focus:outline-none focus:border-[#C5C7CA] transition-colors"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-barlow text-[#A6A6A6] uppercase">
                CM
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <input
                  type="number"
                  value={feet}
                  onChange={(e) => setFeet(e.target.value)}
                  placeholder="5"
                  className="w-full px-4 py-3 rounded bg-[#0B0B0B] border border-[#292929] text-white text-base focus:outline-none focus:border-[#C5C7CA] transition-colors"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-barlow text-[#A6A6A6] uppercase">
                  FT
                </span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  value={inches}
                  onChange={(e) => setInches(e.target.value)}
                  placeholder="9"
                  className="w-full px-4 py-3 rounded bg-[#0B0B0B] border border-[#292929] text-white text-base focus:outline-none focus:border-[#C5C7CA] transition-colors"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-barlow text-[#A6A6A6] uppercase">
                  IN
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Weight section */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-barlow font-bold uppercase tracking-wider text-[#C5C7CA]">
              Weight
            </label>
            <div className="inline-flex rounded bg-[#0B0B0B] p-0.5 border border-[#292929]">
              <button
                type="button"
                onClick={() => handleWeightUnitChange('kg')}
                className={`px-2.5 py-1 text-[11px] font-barlow font-bold uppercase rounded transition-colors ${
                  weightUnit === 'kg' ? 'bg-[#E50924] text-white' : 'text-[#A6A6A6] hover:text-white'
                }`}
              >
                Kilograms (KG)
              </button>
              <button
                type="button"
                onClick={() => handleWeightUnitChange('lbs')}
                className={`px-2.5 py-1 text-[11px] font-barlow font-bold uppercase rounded transition-colors ${
                  weightUnit === 'lbs' ? 'bg-[#E50924] text-white' : 'text-[#A6A6A6] hover:text-white'
                }`}
              >
                Pounds (LBS)
              </button>
            </div>
          </div>

          <div className="relative">
            <input
              type="number"
              step="any"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="75"
              className="w-full px-4 py-3 rounded bg-[#0B0B0B] border border-[#292929] text-white text-base focus:outline-none focus:border-[#C5C7CA] transition-colors"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-barlow text-[#A6A6A6] uppercase">
              {weightUnit.toUpperCase()}
            </span>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded bg-[#E50924]/10 border border-[#E50924]/40 text-xs text-[#E50924] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" className="flex-1">
            Calculate BMI
          </Button>
          <button
            type="button"
            onClick={handleReset}
            className="p-3 rounded bg-[#171717] border border-[#292929] text-[#A6A6A6] hover:text-white transition-colors"
            title="Reset form"
            aria-label="Reset Calculator"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Result Display Section */}
      {result && (
        <div className="mt-8 pt-8 border-t border-[#292929] animate-fadeIn">
          <div className="p-5 rounded bg-[#0B0B0B] border border-[#292929] text-center mb-6">
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#A6A6A6] block mb-1">
              Your Calculated BMI
            </span>
            <div className="text-5xl font-barlow font-extrabold text-white tracking-tight mb-2">
              {result.bmi}
            </div>
            <div
              className="inline-block px-3 py-1 rounded text-xs font-barlow font-bold uppercase tracking-wider"
              style={{ backgroundColor: `${result.color}25`, color: result.color, border: `1px solid ${result.color}` }}
            >
              {result.category}
            </div>
          </div>

          {/* Visual BMI Spectrum Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-[10px] font-barlow font-bold uppercase text-[#A6A6A6] mb-1.5">
              <span>Underweight (&lt;18.5)</span>
              <span>Healthy (18.5-24.9)</span>
              <span>Overweight (25-29.9)</span>
              <span>Obese (30+)</span>
            </div>
            <div className="relative h-3 w-full rounded bg-[#171717] border border-[#292929] overflow-hidden flex">
              <div className="w-[20%] bg-amber-500/60" title="Underweight"></div>
              <div className="w-[35%] bg-emerald-500/70" title="Healthy"></div>
              <div className="w-[25%] bg-orange-500/70" title="Overweight"></div>
              <div className="w-[20%] bg-[#E50924]/80" title="Obesity"></div>
            </div>
            <div className="relative h-2 w-full mt-1">
              <div
                className="absolute top-0 -translate-x-1/2 w-3 h-3 bg-white border-2 border-[#E50924] rounded-full shadow-lg"
                style={{ left: `${result.scalePercent}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-3 mb-6 text-xs text-[#C5C7CA] leading-relaxed">
            <p>
              <strong className="text-white">Analysis:</strong> {result.description}
            </p>
            <p>
              <strong className="text-[#E50924]">Recommended Protocol:</strong> {result.recommendation}
            </p>
          </div>

          {/* Disclaimer */}
          <div className="p-3 rounded bg-[#171717] border border-[#292929] text-[11px] text-[#A6A6A6] flex items-start gap-2 mb-6">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p>{result.disclaimer}</p>
          </div>

          <div className="p-4 rounded bg-gradient-to-r from-[#171717] to-[#141414] border border-[#E50924]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h5 className="text-sm font-barlow font-bold uppercase text-white">
                Ready for a Targeted Transformation?
              </h5>
              <p className="text-xs text-[#A6A6A6]">
                Our coaches design your custom calories, macros, and resistance split.
              </p>
            </div>
            <Link
              to="/coaching"
              className="px-4 py-2 bg-[#E50924] hover:bg-[#A8071C] text-white text-xs font-barlow font-bold uppercase tracking-wider rounded transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span>Explore Coaching</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
