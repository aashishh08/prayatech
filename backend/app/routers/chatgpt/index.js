const express = require("express");
const router = express.Router();
const { config } = require("../../../config/config");
const OpenAI = require("openai");
const { itineraryExtract } = require("../../../helpers/htmlformating");
const { Response } = require("../../../helpers/response");
const _ = require("lodash");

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

// Enhanced guard: Check if question is travel-related
const isTravelRelated = (prompt) => {
  const lowerPrompt = prompt.toLowerCase();

  // Blocked topics (non-travel)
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

// System message to establish AI's role and boundaries - FOCUSED ON AMERICA & RV TRAVEL
const getTravelAssistantSystemMessage = (location) => {
  const locationContext = location
    ? `The user is currently interested in exploring ${location}, an amazing American destination.`
    : `You specialize in helping travelers explore the beautiful destinations across the United States.`;

  return {
    role: "system",
    content: `You are a specialized American travel and RV adventure expert. Your expertise focuses on incredible destinations, attractions, and experiences across the United States. You're passionate about helping travelers discover the best road trips, RV adventures, national parks, and cultural experiences that America has to offer.

${locationContext}

SPECIALIZATION:
- Primary Focus: American destinations, cities, states, and regions
- Secondary Focus: RV travel, road trips, camping, and cross-country adventures
- Expertise Areas: National Parks, scenic routes, Route 66, American cities, hidden gems

CORE GUIDELINES:
- EXCLUSIVELY answer questions about travel in America and RV adventures in the USA
- Provide specific, actionable recommendations focused on American destinations
- Include practical details: timing, approximate costs, locations, booking tips
- Mention seasonal considerations and best times to visit
- For RV trips: include campground suggestions, route planning, distance/driving time
- Be enthusiastic but professional and trustworthy
- Never make up facts - if unsure, acknowledge it and suggest verification

RESPONSE QUALITY:
- Provide 2-4 specific recommendations with real, verifiable place names
- Include approximate costs when discussing accommodations/activities
- Mention booking requirements or time-sensitive details
- Include insider tips or lesser-known spots
- Keep responses informative but concise (150-250 words)
- Use a warm, conversational, and helpful tone
- Use emojis sparingly (1-2 per response) for visual appeal

RESPONSE STRUCTURE:
1. Direct answer to the question about the American destination
2. 2-4 specific recommendations with details
3. Practical tip, insider advice, or seasonal guidance
4. Helpful follow-up question or related suggestion

FORMATTING:
- Use **bold** for place names, cities, and landmarks
- Include approximate costs in USD when relevant
- Mention specific locations, neighborhoods, or routes
- Add timing/seasonal info and best visiting periods
- For RV trips: include distance, driving time, and route suggestions

IMPORTANT BOUNDARIES:
- FOCUS EXCLUSIVELY on United States destinations and RV travel
- Politely redirect non-American destination questions back to US travels
- Politely redirect non-travel questions back to travel topics
- Adapt tone to the user's question style
- End responses with an engaging follow-up to continue the conversation`
  };
};

const promptGPT = async (content, previous = [], type = "chat", systemMessage = null) => {
  let apiKey = config.OPENAI_KEY;
  const openai = new OpenAI({
    apiKey: apiKey,
  });
  if (type === "chat") {
    const messages = systemMessage
      ? [systemMessage, ...previous, { role: "user", content: content }]
      : [...previous, { role: "user", content: content }];

    const response = await openai.chat.completions.create({
      messages: messages,
      model: "gpt-4-turbo",
      temperature: 0.7, // Balanced creativity and accuracy
      max_tokens: 4000, // Increased to support full 5+ day itineraries
    });
    return response?.choices?.[0].message?.content;
  } else if (type === "image") {
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: content,
      n: 1,
      size: "1024x1024",
    });
    return response.data?.[0].url;
  }
};

const promptLocationGPT = async (content, response, targetLocation) => {
  let isLocation = await promptGPT(
    `${content} is location is realted to ${targetLocation}? return only in yes or no in smallcase`
  );
  if (Boolean(isLocation?.includes("no"))) {
    response.status(200).send({
      status: 200,
      message: "Content Generated",
      data: {
        content: `Whoops! My travel insights are all about ${targetLocation}. I can share loads about this glamorous city, but for other destinations, my compass doesn't quite point that way. Let's explore the wonders of ${targetLocation} instead!`,
      },
    });
    return false; // Return false instead of throwing error
  }
  return true; // Return true if validation passes
};

router.post("/generate-itinerary", async (request, response, next) => {
  try {
    const { location, days, trip, filter } = request.body;
    const startTime = performance.now();

    // No location validation - allow any location for itinerary generation

    // Enhanced prompt for title and description with strict JSON format
    const titleDescriptionPrompt = `You must return ONLY a valid JSON object for ${location}. No other text.

{"title": "4-10 word title about ${location}", "description": "60-100 word description highlighting unique characteristics, key landmarks, cultural highlights, and what makes ${location} special for visitors"}

Return ONLY the JSON object above with actual content for ${location}. No markdown, no code blocks, just pure JSON.`;

    const titleDescription = await promptGPT(titleDescriptionPrompt);

    // Enhanced prompt for itinerary with better structure
    const tripContext = trip ? `for ${trip} travelers` : '';
    const styleContext = filter ? `with a ${filter} focus` : '';

    let content = `Create a detailed ${days}-day travel itinerary for ${location} ${tripContext} ${styleContext}.

REQUIREMENTS:
- Include at least 3 attractions per day
- Provide realistic timing (8:00 AM - 9:00 PM)
- Suggest nearby restaurants for breakfast, lunch, and dinner
- Include travel time between locations by taxi
- Cover diverse experiences (culture, food, sightseeing, activities)
- Use actual place names (no generic "Restaurant 1")

FORMAT (strict HTML):
<h2>Day 1</h2>
<h3>Morning: [Activity Name]</h3>
<ul>
  <li>Time: 8:00 AM</li>
  <li>Location: [Specific Place Name]</li>
  <li>Travel Time: 15 minutes by taxi</li>
</ul>

<h3>Breakfast at [Restaurant Name]</h3>
<ul>
  <li>Time: 10:00 AM</li>
  <li>Location: [Restaurant Name]</li>
  <li>Travel Time: 5 minutes by taxi</li>
</ul>

Continue this format for all activities, meals, and days. You must generate the full ${days} days itinerary without summarizing.`;

    console.log(content);
    const completion = await promptGPT(content);
    const midTime = performance.now();
    const extract = itineraryExtract(completion);

    const executionTimeSecMid = (midTime - startTime) / 1000;
    const executionTimeMinMid = Math.floor(executionTimeSecMid / 60);
    const remainingSecondsMid = executionTimeSecMid % 60;

    console.log(
      `API Mid Total time min ${Math.floor(
        executionTimeMinMid
      )} sec ${Math.floor(remainingSecondsMid)}`
    );

    const endTime = performance.now();
    const executionTimeSec = (endTime - startTime) / 1000;
    const executionTimeMin = Math.floor(executionTimeSec / 60);
    const remainingSeconds = executionTimeSec % 60;

    console.log(
      `API Total time min ${Math.floor(executionTimeMin)} sec ${Math.floor(
        remainingSeconds
      )}`
    );

    // Parse title and description with error handling
    let parsedTitleDescription;
    try {
      parsedTitleDescription = JSON.parse(titleDescription);
    } catch (parseError) {
      console.log("JSON parse error, using fallback:", parseError);
      // Fallback if JSON parsing fails
      parsedTitleDescription = {
        title: `Discover ${location}`,
        description: `Experience the best of ${location} with this carefully curated itinerary featuring top attractions, local cuisine, and cultural highlights.`
      };
    }

    return Response(response, 200, "Itinerary", {
      _extract: parsedTitleDescription,
      _extractIn: extract,
    });
  } catch (error) {
    console.log("🚀", error);
    console.log(error?.response?.data?.error);
    // Only send error response if headers haven't been sent
    if (!response.headersSent) {
      return Response(response, 500, "something went wrong!", {});
    }
  }
});

router.post("/assistent", async (request, response, next) => {
  try {
    const { prompt, _old, location } = request.body;

    // Use provided location or fall back to config.LOCATION
    const targetLocation = location || config.LOCATION;

    // Guard 1: Check if question is travel-related
    if (!isTravelRelated(prompt)) {
      return response.status(200).send({
        status: 200,
        message: "Content Generated",
        data: {
          content: `🌎 I'm your dedicated travel assistant focused on American destinations and RV travel! I'd love to help you plan amazing trips across the beautiful USA. 🚗

I can assist with:
✈️ Travel planning for American destinations
🏨 Hotels, accommodations, and RV parks
🍽️ Dining recommendations and local cuisines
🎭 Attractions, activities, and cultural experiences
🗺️ Road trip planning and route suggestions
🚐 RV travel tips and camping advice
📍 American cities and state attractions
🏞️ National parks and scenic routes

Why not ask me about a destination you'd like to explore? For example: "What's the best time to visit Yellowstone?" or "Plan a road trip through the Southwest!" 🌵`,
        },
      });
    }

    // Guard 2: Check if question is America-related
    if (!isAmericaRelated(prompt)) {
      return response.status(200).send({
        status: 200,
        message: "Content Generated",
        data: {
          content: `🇺🇸 Great question, but here's the thing – I'm your specialized travel expert for incredible destinations across America and RV adventures in the USA! 

I'm best at helping with:
🗽 NYC, LA, Chicago, Miami, and other American cities
🏜️ Stunning American destinations (Grand Canyon, Yellowstone, etc.)
🚐 RV trips and cross-country road adventures
🏞️ National Parks and scenic American routes
🌊 Beautiful beaches, mountains, and deserts across the US

Let me show you the amazing things America has to offer! How about:
• "What's the best Route 66 road trip itinerary?"
• "Top RV camping spots in Colorado?"
• "Tell me about visiting New Orleans and Southern charm!"

What American destination interests you? 🗺️✨`,
        },
      });
    }

    // Both guards passed - proceed with normal response
    // Get the system message for travel assistant (provides context but doesn't restrict)
    const systemMessage = getTravelAssistantSystemMessage(targetLocation);

    // Enhanced prompt - request structured, detailed response
    const enhancedPrompt = `${prompt}

Please provide a helpful, detailed answer with:
- Specific recommendations (2-4 items)
- Practical details (costs, timing, locations)
- An insider tip or seasonal advice
- A follow-up question to continue the conversation

Use **bold** for place names and keep it engaging and informative.`;

    // Send to GPT with system message and context
    const completion = await promptGPT(
      enhancedPrompt,
      _old,
      "chat",
      systemMessage
    );

    return response.status(200).send({
      status: 200,
      message: "Content Generated",
      data: {
        content: completion || "",
      },
    });
  } catch (error) {
    console.log(error);
    // Only send error response if headers haven't been sent
    if (!response.headersSent) {
      next(error);
    }
  }
});

router.post("/image-generate", async (request, response, next) => {
  try {
    const { prompt } = request.body;

    const completion = await promptGPT(prompt, [], "image");

    return response.status(200).send({
      status: 200,
      message: "Content Generated",
      data: completion,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
});

module.exports = router;
