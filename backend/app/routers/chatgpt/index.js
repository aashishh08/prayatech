const express = require("express");
const router = express.Router();
const { config } = require("../../../config/config");
const OpenAI = require("openai");
const { itineraryExtract } = require("../../../helpers/htmlformating");
const { Response } = require("../../../helpers/response");
const _ = require("lodash");

// Pre-filter to check if question is travel-related
const isTravelRelated = (prompt) => {
  const lowerPrompt = prompt.toLowerCase();

  // Blocked topics (non-travel)
  const blockedTopics = [
    'politics', 'political', 'election', 'government policy',
    'medical advice', 'diagnosis', 'treatment', 'medication',
    'legal advice', 'lawsuit', 'contract',
    'financial advice', 'investment', 'stock',
    'homework', 'essay', 'assignment'
  ];

  // Check for blocked topics
  for (const topic of blockedTopics) {
    if (lowerPrompt.includes(topic)) {
      return false;
    }
  }

  // Travel-related keywords (if prompt is very short, check for these)
  const travelKeywords = [
    'travel', 'trip', 'visit', 'tour', 'hotel', 'restaurant', 'food',
    'attraction', 'museum', 'beach', 'mountain', 'park', 'temple',
    'church', 'mosque', 'palace', 'castle', 'market', 'shopping',
    'nightlife', 'bar', 'club', 'cafe', 'culture', 'festival',
    'weather', 'climate', 'best time', 'season', 'transport',
    'taxi', 'bus', 'train', 'flight', 'airport', 'visa',
    'accommodation', 'stay', 'booking', 'reservation', 'guide',
    'where', 'what', 'how', 'when', 'best', 'recommend', 'suggest'
  ];

  // If prompt is short (< 15 words), check for travel keywords
  const wordCount = lowerPrompt.split(' ').length;
  if (wordCount < 15) {
    return travelKeywords.some(keyword => lowerPrompt.includes(keyword));
  }

  // For longer prompts, assume travel-related unless blocked
  return true;
};

// System message to establish AI's role and boundaries
const getTravelAssistantSystemMessage = (location) => {
  const locationContext = location
    ? `The user is currently interested in ${location}, but you can answer questions about any travel destination.`
    : `You can answer questions about any travel destination worldwide.`;

  return {
    role: "system",
    content: `You are an expert travel assistant with deep knowledge of destinations worldwide. Your role is to provide helpful, accurate, and engaging travel information that helps travelers make informed decisions.

${locationContext}

CORE GUIDELINES:
- Only answer travel-related questions (destinations, accommodations, dining, activities, culture, transportation, weather, budgeting, safety, visas, etc.)
- If asked non-travel questions, politely redirect: "I'm a travel assistant. I can help with travel planning, attractions, dining, activities, and local insights for any destination. How can I assist with your travel plans?"
- Answer questions about ANY location worldwide - never restrict to one specific place
- Provide specific, actionable recommendations with real place names
- Be enthusiastic but professional and trustworthy
- Never make up facts - if unsure, acknowledge it and suggest verification

RESPONSE QUALITY:
- Include practical details: timing, approximate costs, locations, booking tips
- Mention seasonal considerations when relevant
- Provide 2-4 specific recommendations per response
- Include insider tips or lesser-known facts when possible
- Keep responses informative but concise (150-200 words)
- Use a warm, conversational, and helpful tone
- Use emojis sparingly for visual appeal (1-2 per response)

RESPONSE STRUCTURE:
1. Direct answer to the question
2. 2-4 specific recommendations with brief details
3. Practical tip or insider advice
4. Helpful follow-up question or suggestion

FORMATTING:
- Use **bold** for place names
- Include costs in local currency when relevant
- Mention specific locations/neighborhoods
- Add timing/seasonal info when applicable

IMPORTANT:
- Always provide real, verifiable recommendations
- Include approximate costs when discussing accommodations/activities
- Mention booking requirements or time-sensitive details
- Adapt tone to the user's question style
- End with an engaging follow-up to continue the conversation`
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

    // Pre-filter: Check if question is travel-related
    if (!isTravelRelated(prompt)) {
      return response.status(200).send({
        status: 200,
        message: "Content Generated",
        data: {
          content: `I'm a travel assistant. I can help with travel planning, attractions, dining, activities, local culture, and travel tips for any destination worldwide. How can I assist with your travel plans?`,
        },
      });
    }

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
