import { AiChatMessage } from '../types';

export const INITIAL_AI_MESSAGES: AiChatMessage[] = [
  {
    id: 'ai-msg-intro',
    sender: 'assistant',
    content: `👋 **Welcome to Eco AI — Your Planetary Intelligence Companion.**

I can help you:
- **Diagnose pollution** & recommend municipal/community actions
- **Build custom 30-day decarbonization** & zero-waste lifestyle plans
- **Organize high-impact cleanups** for schools, universities, or housing societies
- **Navigate local environmental regulations** & reporting channels
- **Identify materials** & find authorized recycling streams

How can I assist your environmental mission today?`,
    timestamp: 'Just now',
    suggestedPrompts: [
      'How can I reduce plastic waste in my daily routine?',
      'How do I properly dispose of lithium batteries and e-waste?',
      'How can my school or college organize a river cleanup?',
      'What should I do about toxic waste burning near my area?',
      'Create a 30-day zero-waste personal eco challenge plan.',
    ],
  },
];

export async function askEcoAi(
  userQuery: string,
  history: AiChatMessage[] = []
): Promise<AiChatMessage> {
  const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;

  // Real Gemini conversational AI integration if API key is provided
  if (geminiApiKey) {
    try {
      const systemInstruction = `You are Eco AI, the planetary intelligence assistant of the EcoGuard platform. 
Your tone is intelligent, action-oriented, hopeful, and scientifically grounded.
Format your responses in clean GitHub Markdown with clear headings, bullet points, and actionable steps.
Never make unsupported environmental claims. Always suggest practical civic actions or using EcoGuard platform tools (Report Wizard, EcoLive Map, Missions).`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemInstruction }] },
            contents: [
              ...history.slice(-4).map((m) => ({
                role: m.sender === 'user' ? 'user' : 'model',
                parts: [{ text: m.content }]
              })),
              { role: 'user', parts: [{ text: userQuery }] }
            ]
          })
        }
      );

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;
        return {
          id: `ai-msg-${Date.now()}`,
          sender: 'assistant',
          content: text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedPrompts: [
            'How can I convert this into an EcoGuard report?',
            'Find active missions near me',
            'What is my city Eco Score?'
          ]
        };
      }
    } catch (e) {
      console.warn('Gemini chat API call failed, falling back to local engine:', e);
    }
  }

  // Built-in intelligent response knowledge base
  await new Promise((resolve) => setTimeout(resolve, 900));

  const lower = userQuery.toLowerCase();
  let responseContent = '';
  let suggestedPrompts: string[] = [];

  if (lower.includes('30-day') || lower.includes('plan') || lower.includes('challenge')) {
    responseContent = `### 🌿 30-Day Planetary Action Plan

Here is a structured, high-impact blueprint to reduce your environmental footprint by an estimated **38 kg CO2e / month**:

#### **Week 1: Single-Use Plastic Elimination**
- **Day 1–3**: Audit your kitchen and pantry. Replace plastic cling wrap with beeswax wraps or silicone lids.
- **Day 4–5**: Equip an "Everyday Eco Kit" (stainless steel water bottle, bamboo cutlery set, cloth tote bag).
- **Day 6–7**: Refuse single-use cutlery and sauce sachets in all food deliveries.

#### **Week 2: Food Waste & Organic Composting**
- **Day 8–10**: Set up a compact aerobic bokashi bin or kitchen scrap composter.
- **Day 11–12**: Introduce "Meatless Monday" and prioritize seasonal local legumes.
- **Day 13–14**: Measure weekly food waste reduction (Target: < 200g discarded).

#### **Week 3: Energy & Water Conservation**
- **Day 15–18**: Fix any dripping taps and install 3.5 LPM aerators on faucets.
- **Day 19–21**: Switch off vampire draw electronics with smart power strips.

#### **Week 4: Community & Civic Stewardship**
- **Day 22–25**: Log 3 local pollution points using **EcoGuard Vision Scanner**.
- **Day 26–28**: Attend or initiate a weekend neighborhood cleanup squad.
- **Day 29–30**: Audit your monthly impact on **My Impact Dashboard** and claim +500 EcoPoints!

> 💡 *Tip: Complete these daily missions inside the EcoGuard app to earn Guardian Badges & level up!*`;
    suggestedPrompts = [
      'How do I make a simple kitchen compost bin?',
      'Find nearby cleanup missions in Surat',
      'How to calculate my personal carbon footprint?'
    ];
  } else if (lower.includes('plastic') || lower.includes('reduce plastic')) {
    responseContent = `### ♻️ Practical Strategies to Eliminate Single-Use Plastics

1. **The 'Big Four' Targets (90% of plastic litter)**:
   - **Bottles**: Carry a vacuum-insulated stainless steel flask.
   - **Bags**: Keep 2 foldable canvas bags in your vehicle or backpack.
   - **Straws & Cutlery**: Keep a washable metal/bamboo travel kit.
   - **Takeaway Containers**: Request restaurants to pack food in your own tiffin carriers.

2. **Smart Grocery Shopping**:
   - Buy grains, pulses, and spices in bulk from local zero-waste dispensaries.
   - Choose bar soaps and shampoo bars instead of bottled liquids.
   - Avoid shrink-wrapped fruits and vegetables.

3. **High-Impact Civic Action**:
   - When you spot plastic hotspots in rivers or open land, snap a photo in **EcoGuard Vision** to alert municipal squads!`;
    suggestedPrompts = [
      'What are the best alternatives to plastic packaging?',
      'How can I join a coastal cleanup?',
      'What happens to recycled plastic?'
    ];
  } else if (lower.includes('battery') || lower.includes('e-waste') || lower.includes('electronic')) {
    responseContent = `### 🔋 Safe Disposal Protocol for Batteries & E-Waste

> ⚠️ **CAUTION**: Never discard lithium-ion batteries or electronics in normal municipal trash or burning pits. They cause chemical fires and leach heavy metals (cadmium, lead, cobalt) into groundwater.

#### **Step-by-Step Recycling Guide**:
1. **Insulate Terminals**: Tape the positive and negative terminals with non-conductive electrical tape to prevent accidental short circuits.
2. **Locate Authorized E-Waste Hub**:
   - Certified collection bins in major electronics retail centers.
   - EcoGuard verified drop-off hubs in your city.
3. **Formal Recycler Handover**:
   - Authorized recyclers utilize pyrometallurgical & hydrometallurgical recovery, recovering up to **95% of battery-grade metals**.

*Would you like me to show authorized e-waste collection points on the EcoLive Map?*`;
    suggestedPrompts = [
      'Show e-waste drop-off points on EcoLive Map',
      'How to dispose of old laptops safely?',
      'What are heavy metal contamination risks?'
    ];
  } else if (lower.includes('school') || lower.includes('college') || lower.includes('organize') || lower.includes('cleanup')) {
    responseContent = `### 🏫 Guide: How to Organize an Eco Cleanup Event

Here is the EcoGuard 5-Phase Playbook:

1. **Phase 1: Scout & Permitting (1-2 Weeks Prior)**:
   - Use the **EcoLive Map** to select an accessible, safe public site (riverfront, park, beach).
   - Obtain formal permission from local municipal authorities or school administration.

2. **Phase 2: Safety & Gear Checklist**:
   - Puncture-resistant rubber work gloves (1 pair per volunteer)
   - Heavy-duty color-coded sacks (Blue = Recyclables, Black = Non-recyclables)
   - First-aid kit, hydration station & organic sunscreen
   - Litter pickers/tongs for hazardous debris

3. **Phase 3: Create an EcoGuard Project**:
   - Post the event in **EcoGuard Projects** to invite student Guardians and track volunteer RSVP.
   - Set a realistic collection target (e.g. 250 KG).

4. **Phase 4: Execution & Segregation**:
   - Brief volunteers on safety (never touch unverified chemicals or sharp needles).
   - Segregate on-site to maximize direct recycling rate.

5. **Phase 5: Measure & Celebrate**:
   - Weigh the collected sacks with a luggage scale.
   - Upload Before & After photos to earn +500 EcoPoints for every attendee!`;
    suggestedPrompts = [
      'Create a new project on EcoGuard now',
      'Download volunteer safety checklist PDF',
      'How to coordinate with municipal recycling trucks?'
    ];
  } else if (lower.includes('burn') || lower.includes('burning') || lower.includes('smoke') || lower.includes('illegal')) {
    responseContent = `### 🚨 Protocol for Open Waste Burning Incidents

> ⚠️ Open burning of municipal waste releases toxic dioxins, furans, and hazardous particulate matter (PM2.5), violating National Clean Air Acts.

#### **Immediate Action Steps**:
1. **Ensure Safety**: Maintain a safe upwind distance from the toxic smoke plume.
2. **Document & Scan**:
   - Take a clear photograph with timestamp.
   - Run the photo through **EcoGuard Vision Scanner** to capture GPS coordinates and smoke severity.
3. **Submit an Urgent Report**:
   - Categorize as **Waste Burning** with **HIGH / CRITICAL Severity**.
   - EcoGuard will instantly ping the municipal rapid-response squad and nearby Guardians.
4. **Emergency Escalation**:
   - If the fire is adjacent to residences, fuel tanks, or schools, call the Municipal Fire Emergency helpline immediately.`;
    suggestedPrompts = [
      'Open Report Wizard for Waste Burning',
      'What are the health effects of plastic burning?',
      'Check local Air Quality Index on EcoLive'
    ];
  } else {
    responseContent = `### 🌍 EcoGuard Intelligence Dispatch

Thank you for your query regarding **"${userQuery}"**.

Our platform combines real-time environmental IoT sensor feeds, satellite remote sensing (Copernicus / Sentinel-5P), and decentralized citizen science to solve complex ecological challenges.

**Recommended Actions**:
1. 📍 **Explore EcoLive Map**: View live environmental hotspots, water health indices, and active cleanups near you.
2. 🔬 **Scan with EcoGuard Vision**: Use our AI analyzer to classify waste or environmental damage in real-time.
3. 🎯 **Join Active Missions**: Earn EcoPoints and level up your Guardian profile by participating in daily planetary actions.

Feel free to ask for specific plans, recycling guidelines, or localized environmental data!`;
    suggestedPrompts = [
      'Show my city Eco Score and ranking',
      'How do I earn EcoPoints?',
      'What missions are available today?'
    ];
  }

  return {
    id: `ai-msg-${Date.now()}`,
    sender: 'assistant',
    content: responseContent,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    suggestedPrompts,
  };
}
