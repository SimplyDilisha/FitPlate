import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Heart, Activity, User, Globe, Dna, Utensils, Clock } from 'lucide-react';

const steps = [
  { id: 'profile', title: 'About You', subtitle: 'Basic health profile', icon: <User className="w-5 h-5" /> },
  { id: 'health', title: 'Health Goals', subtitle: 'What matters most', icon: <Heart className="w-5 h-5" /> },
  { id: 'conditions', title: 'Health Conditions', subtitle: 'So we can keep you safe', icon: <Activity className="w-5 h-5" /> },
  { id: 'lifestyle', title: 'Lifestyle', subtitle: 'Activity & cooking', icon: <Clock className="w-5 h-5" /> },
  { id: 'regional', title: 'Food & Culture', subtitle: 'Personalized to you', icon: <Globe className="w-5 h-5" /> },
  { id: 'genetics', title: 'Family History', subtitle: 'Preventative nutrition', icon: <Dna className="w-5 h-5" /> },
];

const goalEmojis = {
  'Weight Loss': '⚖️', 'Muscle Gain': '💪', 'Diabetes Management': '🩸',
  'Heart Health': '❤️', 'Energy Boost': '⚡', 'Better Sleep': '😴',
  'Gut Health': '🦠', 'PCOS Management': '🩺',
};

const conditionList = [
  'Type 2 Diabetes', 'PCOS', 'Hypothyroid', 'Hypertension',
  'IBS', 'Celiac Disease', 'Kidney Disease', 'Lactose Intolerance',
  'Food Allergies', 'None',
];

export default function Onboarding({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState({
    ageGroup: '', sex: '', height: '', weight: '',
    activityLevel: '', goals: [], conditions: [],
    diet: '', region: '', familyHistory: [],
    cookingSkill: '', mealFrequency: '3',
  });

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  const update = (key, value) => setFormData(prev => ({ ...prev, [key]: value }));

  const toggleArray = (key, item) => {
    setFormData(prev => {
      const arr = prev[key];
      if (item === 'None') return { ...prev, [key]: arr.includes('None') ? [] : ['None'] };
      const filtered = arr.filter(i => i !== 'None');
      return { ...prev, [key]: filtered.includes(item) ? filtered.filter(i => i !== item) : [...filtered, item] };
    });
  };

  const variants = {
    enter: (d) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 30%, #f8fafc 100%)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className="w-full max-w-2xl"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}>
              🥗
            </div>
            <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Nutri<span style={{ color: '#16a34a' }}>Sense</span> AI
            </h1>
          </div>
          <p className="text-sm" style={{ color: '#64748b' }}>Your intelligent nutrition companion</p>
        </div>

        {/* Card */}
        <div className="glass-card overflow-hidden">
          {/* Progress */}
          <div className="flex h-1" style={{ background: '#f1f5f9' }}>
            {steps.map((_, i) => (
              <div key={i} className="flex-1" style={{
                background: i <= currentStep ? 'linear-gradient(90deg, #16a34a, #22c55e)' : 'transparent',
                transition: 'background 0.5s ease',
              }} />
            ))}
          </div>

          <div className="p-8 md:p-10">
            {/* Step Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-2xl" style={{ background: '#dcfce7', color: '#16a34a' }}>
                {steps[currentStep].icon}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16a34a' }}>
                  Step {currentStep + 1} of {steps.length}
                </span>
                <h2 className="text-2xl font-bold" style={{ fontFamily: 'Outfit, sans-serif', color: '#0f172a' }}>
                  {steps[currentStep].title}
                </h2>
                <p className="text-sm" style={{ color: '#94a3b8' }}>{steps[currentStep].subtitle}</p>
              </div>
            </div>

            {/* Form Content */}
            <div style={{ minHeight: '320px' }}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStep}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                >
                  {/* Step 0: Basic Profile */}
                  {currentStep === 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold mb-2" style={{ color: '#475569' }}>Age Group</label>
                        <select className="input-field" value={formData.ageGroup} onChange={e => update('ageGroup', e.target.value)}>
                          <option value="">Select...</option>
                          <option value="Child (5-12)">Child (5-12)</option>
                          <option value="Teen (13-17)">Teen (13-17)</option>
                          <option value="Young Adult (18-30)">Young Adult (18-30)</option>
                          <option value="Adult (31-50)">Adult (31-50)</option>
                          <option value="Senior (51+)">Senior (51+)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2" style={{ color: '#475569' }}>Biological Sex</label>
                        <div className="flex gap-3">
                          {['Male', 'Female'].map(s => (
                            <button key={s} onClick={() => update('sex', s)} className="flex-1 py-3 rounded-xl font-semibold text-sm transition-all" style={{
                              border: `2px solid ${formData.sex === s ? '#16a34a' : '#e2e8f0'}`,
                              background: formData.sex === s ? '#f0fdf4' : 'white',
                              color: formData.sex === s ? '#15803d' : '#64748b',
                            }}>
                              {s === 'Male' ? '♂ ' : '♀ '}{s}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2" style={{ color: '#475569' }}>Height (cm)</label>
                        <input type="number" className="input-field" placeholder="e.g. 170" value={formData.height} onChange={e => update('height', e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2" style={{ color: '#475569' }}>Weight (kg)</label>
                        <input type="number" className="input-field" placeholder="e.g. 65" value={formData.weight} onChange={e => update('weight', e.target.value)} />
                      </div>
                    </div>
                  )}

                  {/* Step 1: Health Goals */}
                  {currentStep === 1 && (
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(goalEmojis).map(([goal, emoji]) => (
                        <button key={goal} onClick={() => toggleArray('goals', goal)}
                          className="p-4 rounded-2xl text-left transition-all flex items-center gap-3"
                          style={{
                            border: `2px solid ${formData.goals.includes(goal) ? '#16a34a' : '#e2e8f0'}`,
                            background: formData.goals.includes(goal) ? '#f0fdf4' : 'white',
                          }}>
                          <span className="text-xl">{emoji}</span>
                          <span className="text-sm font-semibold" style={{ color: formData.goals.includes(goal) ? '#15803d' : '#475569' }}>{goal}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Step 2: Health Conditions */}
                  {currentStep === 2 && (
                    <div className="grid grid-cols-2 gap-3">
                      {conditionList.map(c => (
                        <button key={c} onClick={() => toggleArray('conditions', c)}
                          className="p-4 rounded-2xl text-left transition-all text-sm font-semibold"
                          style={{
                            border: `2px solid ${formData.conditions.includes(c) ? (c === 'None' ? '#16a34a' : '#ef4444') : '#e2e8f0'}`,
                            background: formData.conditions.includes(c) ? (c === 'None' ? '#f0fdf4' : '#fef2f2') : 'white',
                            color: formData.conditions.includes(c) ? (c === 'None' ? '#15803d' : '#dc2626') : '#475569',
                          }}>
                          {c}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Step 3: Lifestyle */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold mb-3" style={{ color: '#475569' }}>Activity Level</label>
                        <div className="space-y-2">
                          {[
                            { val: 'Sedentary', desc: 'Little to no exercise' },
                            { val: 'Lightly Active', desc: '1-3 days/week' },
                            { val: 'Moderately Active', desc: '3-5 days/week' },
                            { val: 'Very Active', desc: '6-7 days/week' },
                            { val: 'Athlete', desc: 'Intense training daily' },
                          ].map(({ val, desc }) => (
                            <button key={val} onClick={() => update('activityLevel', val)}
                              className="w-full p-4 rounded-xl text-left transition-all flex justify-between items-center"
                              style={{
                                border: `2px solid ${formData.activityLevel === val ? '#16a34a' : '#e2e8f0'}`,
                                background: formData.activityLevel === val ? '#f0fdf4' : 'white',
                              }}>
                              <span className="font-semibold text-sm" style={{ color: formData.activityLevel === val ? '#15803d' : '#334155' }}>{val}</span>
                              <span className="text-xs" style={{ color: '#94a3b8' }}>{desc}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2" style={{ color: '#475569' }}>Cooking Skill</label>
                        <div className="flex gap-3">
                          {['Beginner', 'Intermediate', 'Advanced'].map(s => (
                            <button key={s} onClick={() => update('cookingSkill', s)}
                              className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
                              style={{
                                border: `2px solid ${formData.cookingSkill === s ? '#16a34a' : '#e2e8f0'}`,
                                background: formData.cookingSkill === s ? '#f0fdf4' : 'white',
                                color: formData.cookingSkill === s ? '#15803d' : '#64748b',
                              }}>
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Food & Culture */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold mb-2" style={{ color: '#475569' }}>Region</label>
                        <select className="input-field" value={formData.region} onChange={e => update('region', e.target.value)}>
                          <option value="">Select your region...</option>
                          <option value="North India (UP, Punjab, Delhi)">North India (UP, Punjab, Delhi)</option>
                          <option value="South India (TN, Kerala, Karnataka)">South India (TN, Kerala, Karnataka)</option>
                          <option value="West India (Gujarat, Maharashtra, Rajasthan)">West India (Gujarat, Maharashtra, Rajasthan)</option>
                          <option value="East India (Bengal, Odisha, Bihar)">East India (Bengal, Odisha, Bihar)</option>
                          <option value="Northeast India">Northeast India</option>
                          <option value="Western / International">Western / International</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-3" style={{ color: '#475569' }}>Dietary Preference</label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { val: 'Vegetarian', emoji: '🥬' }, { val: 'Non-Veg', emoji: '🍗' },
                            { val: 'Vegan', emoji: '🌱' }, { val: 'Eggetarian', emoji: '🥚' },
                            { val: 'Jain', emoji: '🙏' }, { val: 'Keto', emoji: '🥑' },
                          ].map(({ val, emoji }) => (
                            <button key={val} onClick={() => update('diet', val)}
                              className="p-3 rounded-xl text-center transition-all"
                              style={{
                                border: `2px solid ${formData.diet === val ? '#16a34a' : '#e2e8f0'}`,
                                background: formData.diet === val ? '#f0fdf4' : 'white',
                              }}>
                              <span className="text-lg">{emoji}</span>
                              <p className="text-xs font-semibold mt-1" style={{ color: formData.diet === val ? '#15803d' : '#64748b' }}>{val}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Family History */}
                  {currentStep === 5 && (
                    <div className="space-y-3">
                      <p className="text-sm mb-4" style={{ color: '#64748b' }}>
                        Select any conditions that run in your family. This helps us provide preventative nutrition guidance.
                      </p>
                      {['Diabetes', 'Heart Disease', 'Hypertension', 'Obesity', 'Osteoporosis', 'Cancer History', 'None'].map(item => (
                        <label key={item} className="flex items-center p-4 rounded-2xl cursor-pointer transition-all"
                          style={{
                            background: formData.familyHistory.includes(item) ? '#f0fdf4' : '#f8fafc',
                            border: `2px solid ${formData.familyHistory.includes(item) ? '#16a34a' : 'transparent'}`,
                          }}>
                          <input
                            type="checkbox"
                            checked={formData.familyHistory.includes(item)}
                            onChange={() => toggleArray('familyHistory', item)}
                            style={{ accentColor: '#16a34a', width: 18, height: 18 }}
                          />
                          <span className="ml-4 font-medium text-sm" style={{ color: '#334155' }}>{item}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-10 pt-6" style={{ borderTop: '1px solid #f1f5f9' }}>
              <button onClick={prevStep}
                className="flex items-center gap-2 font-semibold text-sm transition-colors"
                style={{ color: currentStep === 0 ? 'transparent' : '#64748b', pointerEvents: currentStep === 0 ? 'none' : 'auto' }}>
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <button onClick={nextStep} className="btn-primary flex items-center gap-2 text-sm">
                {currentStep === steps.length - 1 ? '🚀 Start My Journey' : 'Continue'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
