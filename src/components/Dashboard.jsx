import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Leaf, Flame, Droplets, Zap, Apple, Calendar, TrendingUp,
  MessageCircle, Shield, MapPin, Award, Sun, Moon, CloudRain,
  Snowflake, ChevronRight, Plus, X, AlertTriangle, CheckCircle2,
  Utensils, Heart
} from 'lucide-react';
import ChatPanel from './ChatPanel';
import { getGreeting } from '../services/groqApi';

export default function Dashboard({ userProfile }) {
  const [showChat, setShowChat] = useState(false);
  const [meals, setMeals] = useState([]);
  const [waterCount, setWaterCount] = useState(0);
  const [showMealLogger, setShowMealLogger] = useState(false);
  const [mealInput, setMealInput] = useState('');
  const [mealType, setMealType] = useState('Breakfast');
  const [mood, setMood] = useState('');
  const [activeTab, setActiveTab] = useState('home');

  const { greeting, tips } = getGreeting(userProfile);

  // Compute daily stats from meals
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const avgScore = meals.length > 0 ? Math.round(meals.reduce((s, m) => s + m.score, 0) / meals.length) : 0;
  const targetCalories = userProfile.activityLevel === 'Very Active' || userProfile.activityLevel === 'Athlete' ? 2800 : userProfile.activityLevel === 'Moderately Active' ? 2400 : 2000;
  const waterTarget = 8;

  const addMeal = () => {
    if (!mealInput.trim()) return;
    const newMeal = {
      id: Date.now(),
      name: mealInput,
      type: mealType,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      calories: Math.floor(Math.random() * 400) + 200,
      protein: Math.floor(Math.random() * 25) + 5,
      score: Math.floor(Math.random() * 30) + 60,
    };
    setMeals(prev => [...prev, newMeal]);
    setMealInput('');
    setShowMealLogger(false);
  };

  const getSeason = () => {
    const m = new Date().getMonth() + 1;
    if (m >= 2 && m <= 3) return { name: 'Spring', icon: <Sun className="w-4 h-4" />, color: '#f59e0b' };
    if (m >= 4 && m <= 6) return { name: 'Summer', icon: <Sun className="w-4 h-4" />, color: '#ef4444' };
    if (m >= 7 && m <= 9) return { name: 'Monsoon', icon: <CloudRain className="w-4 h-4" />, color: '#3b82f6' };
    if (m >= 10 && m <= 11) return { name: 'Autumn', icon: <Leaf className="w-4 h-4" />, color: '#f97316' };
    return { name: 'Winter', icon: <Snowflake className="w-4 h-4" />, color: '#6366f1' };
  };

  const seasonalFoods = {
    Spring: ['Amla', 'Raw Mango', 'Methi', 'Spinach', 'Bitter Gourd', 'Drumstick'],
    Summer: ['Watermelon', 'Cucumber', 'Coconut Water', 'Muskmelon', 'Sattu', 'Lassi'],
    Monsoon: ['Ginger Tea', 'Khichdi', 'Soups', 'Tulsi', 'Light Dals', 'Turmeric Milk'],
    Autumn: ['Pomegranate', 'Guava', 'Papaya', 'Bottle Gourd', 'Ridge Gourd'],
    Winter: ['Carrots', 'Amla', 'Oranges', 'Bajra Roti', 'Sarson Saag', 'Jaggery'],
  };

  const season = getSeason();

  const moods = [
    { label: 'Happy 😊', value: 'happy', color: '#22c55e' },
    { label: 'Stressed 😰', value: 'stressed', color: '#ef4444' },
    { label: 'Tired 😴', value: 'tired', color: '#6366f1' },
    { label: 'Sad 😔', value: 'sad', color: '#3b82f6' },
    { label: 'Energetic ⚡', value: 'energetic', color: '#f59e0b' },
  ];

  const scoreColor = avgScore >= 80 ? '#16a34a' : avgScore >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <div className="min-h-screen" style={{ background: '#f8fafb', fontFamily: 'Inter, sans-serif' }}>
      {/* === NAVBAR === */}
      <nav className="sticky top-0 z-50 px-4 py-3" style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #f1f5f9' }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}>
              🥗
            </div>
            <div>
              <h1 className="text-lg font-bold" style={{ fontFamily: 'Outfit, sans-serif', color: '#0f172a' }}>
                Nutri<span style={{ color: '#16a34a' }}>Sense</span> AI
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowChat(!showChat)}
              className="relative p-2.5 rounded-xl transition-all"
              style={{ background: showChat ? '#16a34a' : '#f0fdf4', color: showChat ? 'white' : '#16a34a' }}>
              <MessageCircle className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full" style={{ background: '#22c55e', border: '2px solid white' }} />
            </button>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: '#e2e8f0', color: '#475569' }}>
              {userProfile.sex === 'Male' ? '👨' : '👩'}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-4 flex gap-6">
        {/* === MAIN CONTENT === */}
        <div className={`flex-1 space-y-6 transition-all ${showChat ? 'w-[60%]' : 'w-full'}`}>

          {/* Greeting Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-3xl text-white relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #16a34a, #0d9488, #0891b2)' }}>
            <div className="relative z-10">
              <p className="text-sm font-medium opacity-80">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
              <h2 className="text-2xl font-bold mt-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {greeting}! 👋
              </h2>
              {tips.length > 0 && (
                <p className="mt-3 text-sm leading-relaxed opacity-90 max-w-lg">{tips[0]}</p>
              )}
              <div className="flex gap-3 mt-5">
                <button onClick={() => setShowMealLogger(true)}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-transform active:scale-95"
                  style={{ background: 'white', color: '#16a34a' }}>
                  <Plus className="w-4 h-4" /> Log Meal
                </button>
                <button onClick={() => setShowChat(true)}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 border border-white/30"
                  style={{ color: 'white' }}>
                  <MessageCircle className="w-4 h-4" /> Ask AI
                </button>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20" style={{ background: 'white' }} />
            <div className="absolute -bottom-10 -right-20 w-60 h-60 rounded-full opacity-10" style={{ background: 'white' }} />
          </motion.div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={<Flame className="w-5 h-5" />} label="Calories" value={totalCalories} target={targetCalories} unit="kcal" color="#f97316" bg="#fff7ed" />
            <StatCard icon={<Zap className="w-5 h-5" />} label="Protein" value={totalProtein} target={120} unit="g" color="#3b82f6" bg="#eff6ff" />
            <StatCard icon={<Droplets className="w-5 h-5" />} label="Water" value={waterCount} target={waterTarget} unit="glasses" color="#06b6d4" bg="#ecfeff"
              action={<button onClick={() => setWaterCount(w => w + 1)} className="text-xs font-bold mt-2 px-3 py-1 rounded-lg" style={{ background: '#ecfeff', color: '#06b6d4' }}>+ Add Glass</button>} />
            <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Impact Score" value={avgScore || '—'} target={100} unit="/100" color={scoreColor} bg={avgScore >= 80 ? '#f0fdf4' : avgScore >= 60 ? '#fffbeb' : '#fef2f2'} noBar />
          </div>

          {/* Mood Check-in */}
          <div className="p-5 rounded-2xl" style={{ background: 'white', border: '1px solid #f1f5f9' }}>
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color: '#334155' }}>
              <Heart className="w-4 h-4" style={{ color: '#ec4899' }} /> How are you feeling?
            </h3>
            <div className="flex gap-2 flex-wrap">
              {moods.map(m => (
                <button key={m.value} onClick={() => setMood(m.value)}
                  className="px-4 py-2 rounded-full text-xs font-semibold transition-all"
                  style={{
                    background: mood === m.value ? m.color : '#f8fafc',
                    color: mood === m.value ? 'white' : '#64748b',
                    border: `1px solid ${mood === m.value ? m.color : '#e2e8f0'}`,
                  }}>
                  {m.label}
                </button>
              ))}
            </div>
            {mood && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="text-xs mt-3 p-3 rounded-xl" style={{ background: '#f0fdf4', color: '#15803d' }}>
                {mood === 'stressed' && '💡 Try magnesium-rich foods: bananas, almonds, dark chocolate. Avoid caffeine right now.'}
                {mood === 'tired' && '💡 You might need iron & B12. Consider eggs, spinach, or a glass of buttermilk.'}
                {mood === 'sad' && '💡 Serotonin boosters: oats, eggs, dark chocolate (in moderation). A warm meal helps!'}
                {mood === 'happy' && '🎉 Great mood! Perfect time to try a new healthy recipe. Keep the streak going!'}
                {mood === 'energetic' && '⚡ Channel that energy! Great time for a protein-rich meal to sustain it.'}
              </motion.p>
            )}
          </div>

          {/* Meal Log */}
          <div className="p-5 rounded-2xl" style={{ background: 'white', border: '1px solid #f1f5f9' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm flex items-center gap-2" style={{ color: '#334155' }}>
                <Utensils className="w-4 h-4" style={{ color: '#16a34a' }} /> Today's Meals
              </h3>
              <button onClick={() => setShowMealLogger(true)} className="text-xs font-bold px-3 py-1.5 rounded-lg" style={{ background: '#f0fdf4', color: '#16a34a' }}>
                + Add
              </button>
            </div>
            {meals.length === 0 ? (
              <div className="text-center py-8">
                <Apple className="w-10 h-10 mx-auto mb-3" style={{ color: '#cbd5e1' }} />
                <p className="text-sm" style={{ color: '#94a3b8' }}>No meals logged yet today</p>
                <p className="text-xs mt-1" style={{ color: '#cbd5e1' }}>Tap "Log Meal" to start tracking</p>
              </div>
            ) : (
              <div className="space-y-3">
                {meals.map(meal => (
                  <div key={meal.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: '#fafbfc' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ background: '#f0fdf4' }}>
                        {meal.type === 'Breakfast' ? '🌅' : meal.type === 'Lunch' ? '☀️' : meal.type === 'Dinner' ? '🌙' : '🍪'}
                      </div>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#334155' }}>{meal.name}</p>
                        <p className="text-xs" style={{ color: '#94a3b8' }}>{meal.type} · {meal.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold" style={{ color: meal.score >= 80 ? '#16a34a' : meal.score >= 60 ? '#f59e0b' : '#ef4444' }}>
                          {meal.score}
                        </span>
                        <span className="text-xs" style={{ color: '#94a3b8' }}>/100</span>
                      </div>
                      <p className="text-xs" style={{ color: '#94a3b8' }}>{meal.calories} kcal</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Seasonal Foods */}
          <div className="p-5 rounded-2xl" style={{ background: 'white', border: '1px solid #f1f5f9' }}>
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color: '#334155' }}>
              <span style={{ color: season.color }}>{season.icon}</span>
              Seasonal Picks — {season.name}
            </h3>
            <div className="flex gap-2 flex-wrap">
              {(seasonalFoods[season.name] || []).map(food => (
                <span key={food} className="px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #dcfce7' }}>
                  🟢 {food}
                </span>
              ))}
            </div>
          </div>

          {/* Adulteration Tip */}
          <div className="p-5 rounded-2xl" style={{ background: '#fffbeb', border: '1px solid #fef3c7' }}>
            <h3 className="font-bold text-sm mb-2 flex items-center gap-2" style={{ color: '#92400e' }}>
              <Shield className="w-4 h-4" /> Food Safety Tip
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: '#a16207' }}>
              🧪 <strong>Honey test:</strong> Drop a spoon of honey in a glass of water. Pure honey sinks and doesn't dissolve.
              If it dissolves — it's likely mixed with sugar syrup. Always buy from FSSAI-certified brands.
            </p>
          </div>

          {/* Health Condition Alerts */}
          {userProfile.conditions?.length > 0 && !userProfile.conditions.includes('None') && (
            <div className="p-5 rounded-2xl" style={{ background: '#fef2f2', border: '1px solid #fecaca' }}>
              <h3 className="font-bold text-sm mb-2 flex items-center gap-2" style={{ color: '#991b1b' }}>
                <AlertTriangle className="w-4 h-4" /> Active Health Filters
              </h3>
              <div className="flex gap-2 flex-wrap">
                {userProfile.conditions.map(c => (
                  <span key={c} className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: '#fee2e2', color: '#dc2626' }}>
                    {c}
                  </span>
                ))}
              </div>
              <p className="text-xs mt-2" style={{ color: '#b91c1c' }}>
                All meal suggestions are filtered based on your conditions. The AI will flag any risky foods.
              </p>
            </div>
          )}
        </div>

        {/* === CHAT PANEL (RIGHT) === */}
        {showChat && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="w-[400px] shrink-0 rounded-2xl overflow-hidden sticky top-20"
            style={{ background: 'white', border: '1px solid #f1f5f9', height: 'calc(100vh - 100px)' }}
          >
            <div className="flex items-center justify-between px-4 pt-3">
              <span></span>
              <button onClick={() => setShowChat(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-4 h-4" style={{ color: '#94a3b8' }} />
              </button>
            </div>
            <ChatPanel userProfile={userProfile} />
          </motion.div>
        )}
      </div>

      {/* === MEAL LOGGER MODAL === */}
      {showMealLogger && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md p-6 rounded-3xl" style={{ background: 'white' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold" style={{ fontFamily: 'Outfit, sans-serif', color: '#0f172a' }}>Log a Meal</h3>
              <button onClick={() => setShowMealLogger(false)} className="p-2 rounded-xl" style={{ background: '#f8fafc' }}>
                <X className="w-4 h-4" style={{ color: '#94a3b8' }} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex gap-2">
                {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map(t => (
                  <button key={t} onClick={() => setMealType(t)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all"
                    style={{
                      background: mealType === t ? '#16a34a' : '#f8fafc',
                      color: mealType === t ? 'white' : '#64748b',
                    }}>
                    {t}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={mealInput}
                onChange={e => setMealInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addMeal()}
                placeholder="e.g. Dal rice with sabzi and salad"
                className="input-field"
                autoFocus
              />

              <button onClick={addMeal} disabled={!mealInput.trim()} className="btn-primary w-full flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Add Meal
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* === FLOATING CHAT BUTTON (when chat is hidden) === */}
      {!showChat && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowChat(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-50"
          style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white' }}
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, target, unit, color, bg, action, noBar }) {
  const percent = target > 0 ? Math.min((typeof value === 'number' ? value : 0) / target * 100, 100) : 0;
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-2xl" style={{ background: 'white', border: '1px solid #f1f5f9' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="p-2 rounded-xl" style={{ background: bg, color }}>{icon}</div>
        <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#94a3b8' }}>{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold" style={{ fontFamily: 'Outfit, sans-serif', color: '#0f172a' }}>{value}</span>
        <span className="text-xs" style={{ color: '#94a3b8' }}>{unit}</span>
      </div>
      {!noBar && (
        <div className="mt-3 h-1.5 w-full rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{ background: color }}
          />
        </div>
      )}
      {action}
    </motion.div>
  );
}
