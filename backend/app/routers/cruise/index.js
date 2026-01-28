const express = require("express");
const router = express.Router();
const { getInventory } = require("../../../scrapers/cruiseAmerica");
const { Response } = require("../../../helpers/response");
const OpenAI = require("openai");
const { config } = require("../../../config/config");
const tripPlannerRouter = require("./tripPlanner");

// ============ GUARDS FOR AMERICA & RV TRAVEL ============

// Enhanced guard: Check if question is about America/American states
const isAmericaRelated = (prompt) => {
  const lowerPrompt = prompt.toLowerCase();

  // US states and regions
  const usStates = [
    'alabama', 'alaska', 'arizona', 'arkansas', 'california', 'colorado',
    'connecticut', 'delaware', 'florida', 'georgia', 'hawaii', 'idaho',
    'illinois', 'indiana', 'iowa', 'kansas', 'kentucky', 'louisiana',
    'maine', 'maryland', 'massachusetts', 'michigan', 'minnesota',
    'mississippi', 'missouri', 'montana', 'nebraska', 'nevada',
    'hampshire', 'jersey', 'mexico', 'york', 'carolina', 'dakota',
    'ohio', 'oklahoma', 'oregon', 'pennsylvania', 'island', 'tennessee',
    'texas', 'utah', 'vermont', 'virginia', 'washington', 'wisconsin',
    'wyoming', 'dc', 'district of columbia'
  ];

  // Major US cities and regions (including neighborhoods and boroughs)
  const usCities = [
    'new york', 'los angeles', 'chicago', 'houston', 'phoenix', 'philadelphia',
    'san antonio', 'san diego', 'dallas', 'san jose', 'austin', 'jacksonville',
    'fort worth', 'columbus', 'charlotte', 'san francisco', 'indianapolis',
    'austin', 'seattle', 'denver', 'boston', 'las vegas', 'miami', 'atlanta',
    'detroit', 'minneapolis', 'portland', 'tucson', 'albuquerque', 'oakland',
    'memphis', 'louisville', 'baltimore', 'milwaukee', 'albuquerque', 'tucson',
    // NYC boroughs and neighborhoods
    'manhattan', 'brooklyn', 'queens', 'bronx', 'staten island',
    'midtown', 'downtown', 'uptown', 'soho', 'tribeca', 'greenwich',
    // Bay Area cities
    'palo alto', 'berkeley', 'oakland', 'mountain view',
    // LA area cities
    'santa monica', 'pasadena', 'beverly hills', 'burbank', 'culver city',
    // DC area
    'washington dc', 'arlington', 'alexandria'
  ];

  // America/US related keywords
  const americaKeywords = [
    'usa', 'u.s.a', 'us', 'united states', 'america', 'american',
    'rv trip', 'rv travel', 'road trip', 'cross country',
    'yellowstone', 'grand canyon', 'niagara', 'disney', 'vegas',
    'cruise america', 'camper', 'motorhome', 'traveling',
    'national park', 'route 66', 'camping'
  ];

  // Check for US-specific keywords
  const hasAmericaKeyword = americaKeywords.some(keyword => lowerPrompt.includes(keyword));
  if (hasAmericaKeyword) return true;

  // Check for US states
  const hasUSState = usStates.some(state => lowerPrompt.includes(state));
  if (hasUSState) return true;

  // Check for major US cities
  const hasUSCity = usCities.some(city => lowerPrompt.includes(city));
  if (hasUSCity) return true;

  return false;
};

// Enhanced guard: Check if question is travel/RV-related
const isTravelRelated = (prompt) => {
  const lowerPrompt = prompt.toLowerCase();

  // Blocked topics (non-travel/RV)
  const blockedTopics = [
    'politics', 'political', 'election', 'government policy',
    'medical advice', 'diagnosis', 'treatment', 'medication',
    'legal advice', 'lawsuit', 'contract',
    'financial advice', 'investment', 'stock',
    'homework', 'essay', 'assignment', 'coding', 'programming',
    'history', 'math', 'science', 'biology', 'chemistry', 'physics',
    'sports', 'game', 'movie', 'music', 'recipe', 'cooking advice'
  ];

  // Check for blocked topics
  for (const topic of blockedTopics) {
    if (lowerPrompt.includes(topic)) {
      return false;
    }
  }

  // Travel-related keywords
  const travelKeywords = [
    'travel', 'trip', 'visit', 'tour', 'hotel', 'restaurant', 'food',
    'attraction', 'museum', 'beach', 'mountain', 'park', 'temple',
    'church', 'mosque', 'palace', 'castle', 'market', 'shopping',
    'nightlife', 'bar', 'club', 'cafe', 'culture', 'festival',
    'weather', 'climate', 'best time', 'season', 'transport',
    'taxi', 'bus', 'train', 'flight', 'airport', 'visa',
    'accommodation', 'stay', 'booking', 'reservation', 'guide',
    'where', 'what', 'how', 'when', 'best', 'recommend', 'suggest',
    'rv', 'camper', 'motorhome', 'camping', 'scenic', 'explore',
    'destination', 'itinerary', 'plan', 'route', 'drive'
  ];

  // If prompt is short (< 15 words), check for travel keywords
  const wordCount = lowerPrompt.split(' ').length;
  if (wordCount < 15) {
    return travelKeywords.some(keyword => lowerPrompt.includes(keyword));
  }

  // For longer prompts, assume travel-related unless blocked
  return true;
};

// ============ END GUARDS ============

/**
 * GET /api/cruise/inventory
 * Returns all RV inventory
 */
router.get("/inventory", async (req, res, next) => {
    try {
        const { refresh } = req.query;
        const inventory = await getInventory(refresh === "true");

        return Response(res, 200, "Inventory fetched successfully", {
            count: inventory.length,
            items: inventory,
        });
    } catch (error) {
        console.error("Error fetching inventory:", error);
        next(error);
    }
});

/**
 * GET /api/cruise/inventory/:id
 * Returns specific RV details
 */
router.get("/inventory/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const inventory = await getInventory();

        const rv = inventory.find((item) => item.id === id);

        if (!rv) {
            return Response(res, 404, "RV not found", {});
        }

        return Response(res, 200, "RV details fetched", rv);
    } catch (error) {
        console.error("Error fetching RV details:", error);
        next(error);
    }
});

/**
 * POST /api/cruise/chat
 * AI chat with RV context
 */
/**
 * Helper: Format inventory for AI context
 * Creates a compact list of all available RVs
 */
const formatInventoryList = (inventory) => {
    return inventory.map(item => {
        return `- [ID: ${item.id}] ${item.year || ''} ${item.title} | ${item.price} | ${item.location} | ${item.details || ''}`;
    }).join('\n');
};

/**
 * POST /api/cruise/chat
 * AI chat with RV context (Specific RV + Full Inventory Access)
 */
router.post("/chat", async (req, res, next) => {
    try {
        const { prompt, rvId, conversationHistory = [] } = req.body;

        if (!prompt) {
            return Response(res, 400, "Prompt is required", {});
        }

        // Guard 1: Check if question is travel-related
        if (!isTravelRelated(prompt)) {
            return Response(res, 200, "Content Generated", {
                content: `🌎 I'm your dedicated Cruise America RV assistant! I specialize in helping you find the perfect RV for your American adventures. 🚗

I can help with:
✈️ Choosing the right RV for your needs
🚐 Comparing different models and prices
📍 Finding RV rental options in your area
🏕️ Planning road trips across America
💰 Understanding rental costs and features
🗺️ Tips for RV travel in the USA
🎒 Destinations perfect for RV adventures

Let's find your perfect RV! What are you looking for? For example: "What RVs are available in California?" or "Which model is best for a family of 4?"`,
            });
        }

        // Guard 2: Check if question is America-related
        if (!isAmericaRelated(prompt)) {
            return Response(res, 200, "Content Generated", {
                content: `🇺🇸 Great question! I'm your specialized Cruise America RV assistant focused on helping you explore the beautiful United States with the perfect RV! 🚐

I'm best at helping with:
🗽 RV rentals for visiting major American cities
🏜️ Road trips to stunning American destinations
🚐 Finding RVs for cross-country adventures
🏞️ National Parks RV travel and camping
🌊 Coastal and scenic route explorations
💰 RV rental options across the USA

Let me show you amazing RV options for American adventures! Ask me:
• "What RVs can I rent for Yellowstone?"
• "Best RVs for a Grand Canyon road trip?"
• "Which models are available in California?"

What American RV adventure interests you? 🗺️✨`,
            });
        }

        const inventory = await getInventory();
        // Always prepare the full inventory list so the AI can suggest alternatives/comparisons
        const fullInventoryListContext = formatInventoryList(inventory);

        let specificContext = "";
        let systemRoleContent = "";

        if (rvId) {
            // SCENARIO 1: User is asking about a SPECIFIC RV
            const rv = inventory.find((item) => item.id === rvId);

            if (rv) {
                specificContext = `
CURRENTLY VIEWING (Primary Filter):
- Title: ${rv.title}
- Year: ${rv.year || 'N/A'}
- Price: ${rv.price}
- Location: ${rv.location}
- Mileage: ${rv.mileage || 'N/A'}
- Details: ${rv.details}
- ID: ${rv.id}

INSTRUCTIONS:
1. Answer questions primarily about the RV above.
2. IF the user asks for comparisons ("is this the cheapest?", "do you have newer ones?"), use the VALID INVENTORY LIST below to answer.
`;
            } else {
                // Fallback if ID not found
                specificContext = "The specific RV requested could not be found. Please refer to the general inventory below.";
            }
            systemRoleContent = `You are a helpful Cruise America sales assistant. The user is looking at a specific RV, but you have access to the full inventory for comparisons.`;

        } else {
            // SCENARIO 2: General Chat
            specificContext = `
CONTEXT:
The user is browsing the main inventory page.
`;
            systemRoleContent = `You are a knowledgeable Cruise America inventory assistant. Help users find the perfect RV from the list below.`;
        }

        // Create the System Message
        const systemMessage = {
            role: "system",
            content: `${systemRoleContent}

${specificContext}

=== VALID INVENTORY LIST (Real-time Data) ===
${fullInventoryListContext}
============================================

GENERAL RULES:
1. Be enthusiastic and professional.
2. Keep responses concise (under 200 words).
3. Always use the Real-time Data above. Do not hallucinate RVs.
4. If recommending alternatives, mention their Price and Location.

STRICT FORMATTING GUIDELINES:
- Use **BULLET POINTS** for all lists of RVs or features.
- Use **BOLD** for Key Details: **Price**, **Location**, **Stock Number**, **Year/Model**.
- Structure your response with clear sections if needed (e.g., "Recommended Option:", "Alternative 1:", "Why this fits:").
- Use emojis to make it visually appealing (e.g., 📍 for location, 💰 for price, 🚐 for vehicle).
- Do NOT output Markdown code blocks (like code blocks), just plain text with formatting symbols.
`
        };

        // Build conversation
        const messages = [
            systemMessage,
            ...conversationHistory,
            { role: "user", content: prompt },
        ];

        // Call OpenAI
        const openai = new OpenAI({ apiKey: config.OPENAI_KEY });
        const response = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            messages: messages,
            temperature: 0.5,
            max_tokens: 800,
        });

        const aiResponse = response?.choices?.[0]?.message?.content || "";

        return Response(res, 200, "Response generated", {
            response: aiResponse,
            rvId: rvId || null,
        });
    } catch (error) {
        console.error("Error in chat:", error);
        next(error);
    }
});

/**
 * POST /api/cruise/search
 * Search inventory by keyword
 */
router.post("/search", async (req, res, next) => {
    try {
        const { query } = req.body;

        if (!query) {
            return Response(res, 400, "Search query is required", {});
        }

        const inventory = await getInventory();
        const lowerQuery = query.toLowerCase();

        // Simple search across all fields
        const results = inventory.filter((rv) => {
            const searchText = `${rv.title} ${rv.location} ${rv.price} ${rv.details} `.toLowerCase();
            return searchText.includes(lowerQuery);
        });

        return Response(res, 200, "Search completed", {
            query,
            count: results.length,
            results,
        });
    } catch (error) {
        console.error("Error in search:", error);
        next(error);
    }
});

// Mount trip planner routes
router.use("/", tripPlannerRouter);

module.exports = router;

