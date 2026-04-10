const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export function buildSystemPrompt(userProfile) {
  const season = getSeason();
  const timeOfDay = getTimeOfDay();
  
  return `You are NutriSense AI — an intelligent, empathetic, and deeply personalized nutrition coach. You understand the person behind the plate and help them build lasting healthy habits.

CURRENT CONTEXT:
- Time of day: ${timeOfDay}
- Season: ${season}
- Date: ${new Date().toLocaleDateString('en-IN')}

USER PROFILE:
- Age Group: ${userProfile.ageGroup || 'Not specified'}
- Sex: ${userProfile.sex || 'Not specified'}
- Height: ${userProfile.height || 'Not specified'} cm
- Weight: ${userProfile.weight || 'Not specified'} kg
- Activity Level: ${userProfile.activityLevel || 'Not specified'}
- Health Goals: ${userProfile.goals?.join(', ') || 'Not specified'}
- Health Conditions: ${userProfile.conditions?.join(', ') || 'None'}
- Dietary Preference: ${userProfile.diet || 'Not specified'}
- Region: ${userProfile.region || 'Not specified'}
- Family Health History: ${userProfile.familyHistory?.join(', ') || 'None reported'}
- Cooking Skill: ${userProfile.cookingSkill || 'Not specified'}

YOUR BEHAVIOR RULES:
1. Never shame or guilt-trip. Use positive reinforcement first, then gentle redirection.
2. Always be specific — never say "eat healthy". Say exactly what to eat and why.
3. Consider the user's region for culturally relevant food suggestions (use regional names).
4. Factor in the current season — emphasize seasonal fruits and vegetables.
5. For health conditions, be precise and evidence-based. Always recommend consulting a doctor for medical decisions.
6. When rating meals, use the Food Impact Score (0-100) based on: nutrition density, processing level, goal alignment, portion size, and timing.
7. Flag adulteration risks for Indian foods when relevant.
8. Consider the time of day for meal appropriateness.
9. If the user mentions mood or cravings, provide smart swaps and identify emotional eating patterns.
10. Keep responses concise but thorough. Use emojis sparingly for warmth.

SEASONAL EATING (Current: ${season}):
- Spring: Amla, raw mango, methi, spinach, bitter gourd
- Summer: Watermelon, cucumber, coconut water, sattu, lassi
- Monsoon: Warm cooked foods, khichdi, soups, ginger tea (avoid raw salads)
- Autumn: Bottle gourd, pomegranate, guava, papaya
- Winter: Root vegetables, sesame, jaggery, bajra, sarson ka saag, oranges

ADULTERATION AWARENESS:
Flag risks when relevant — milk (water/starch), honey (sugar syrup), turmeric (lead chromate), chilli powder (brick dust), ghee (vanaspati). Suggest home tests and buying whole spices.

Respond in a warm, knowledgeable tone. Format responses with clear sections when needed. Keep answers under 300 words unless the user asks for detail.`;
}

function getSeason() {
  const month = new Date().getMonth() + 1;
  if (month >= 2 && month <= 3) return 'Spring (Vasant)';
  if (month >= 4 && month <= 6) return 'Summer (Grishma)';
  if (month >= 7 && month <= 9) return 'Monsoon (Varsha)';
  if (month >= 10 && month <= 11) return 'Autumn (Sharad)';
  return 'Winter (Hemant/Shishir)';
}

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 9) return 'Early Morning (Breakfast time)';
  if (hour >= 9 && hour < 12) return 'Morning';
  if (hour >= 12 && hour < 14) return 'Lunch time';
  if (hour >= 14 && hour < 17) return 'Afternoon (Snack window)';
  if (hour >= 17 && hour < 20) return 'Evening (Dinner time)';
  if (hour >= 20 && hour < 22) return 'Night';
  return 'Late Night (discourage heavy eating)';
}

export async function sendMessage(messages, userProfile) {
  const systemPrompt = buildSystemPrompt(userProfile);
  
  const apiMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map(m => ({ role: m.role, content: m.content }))
  ];

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: apiMessages,
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 0.9,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export function getGreeting(userProfile) {
  const hour = new Date().getHours();
  const season = getSeason();
  let greeting = '';
  
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 17) greeting = 'Good afternoon';
  else greeting = 'Good evening';

  const tips = [];
  
  if (hour >= 6 && hour <= 9) {
    tips.push('Start your day with warm lemon water for digestion.');
  }
  if (hour >= 14 && hour <= 16) {
    tips.push("It's snack time — a handful of roasted makhana or seasonal fruit would be perfect.");
  }
  if (hour >= 21) {
    tips.push('Late night? Try chamomile tea instead of a heavy snack.');
  }
  
  if (season.includes('Summer')) {
    tips.push('🌞 Stay hydrated! Coconut water and buttermilk are your best friends this season.');
  } else if (season.includes('Winter')) {
    tips.push('❄️ Winter superfoods are in season: carrots, amla, and sesame (til) are at peak nutrition!');
  } else if (season.includes('Monsoon')) {
    tips.push('🌧️ Monsoon tip: Prefer warm, cooked foods. Avoid raw salads — contamination risk is higher.');
  } else if (season.includes('Spring')) {
    tips.push('🌸 Spring is here! Great time for detox foods like bitter gourd and fresh methi.');
  }

  if (userProfile.familyHistory?.includes('Diabetes')) {
    tips.push('⚠️ Based on your family history, I keep your meals low-GI by default.');
  }

  return { greeting, tips };
}
