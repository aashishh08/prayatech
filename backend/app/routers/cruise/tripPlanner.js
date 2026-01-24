const express = require("express");
const router = express.Router();
const { getInventory } = require("../../../scrapers/cruiseAmerica");
const { Response } = require("../../../helpers/response");
const OpenAI = require("openai");
const { config } = require("../../../config/config");

/**
 * POST /api/cruise/generate-trip
 * Generate RV trip itinerary with vehicle recommendation
 */
router.post("/generate-trip", async (req, res, next) => {
    try {
        const { destination, days, tripType, travelers } = req.body;

        if (!destination || !days) {
            return Response(res, 400, "Destination and days are required", {});
        }

        const openai = new OpenAI({ apiKey: config.OPENAI_KEY });

        const cleanJSON = (text) => {
            return text.replace(/```json\n?|```/g, '').trim();
        };

        // Step 0: Validate Destination (US Only)
        const validationPrompt = `Determine if the destination "${destination}" is a location within the United States of America. 
        
        Return ONLY a JSON object:
        {
            "isUS": boolean,
            "message": "If not US, write a polite refusal message explaining you can only help with trips within American states. If US, leave empty."
        }`;

        const validationResponse = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            messages: [{ role: "user", content: validationPrompt }],
            temperature: 0,
            max_tokens: 150,
        });

        const validationResult = JSON.parse(cleanJSON(validationResponse.choices[0].message.content));

        if (!validationResult.isUS) {
            // Return 200 with refusal flag so frontend handles it gracefully
            return Response(res, 200, validationResult.message, { isRefusal: true });
        }

        // Step 1: Get RV inventory
        const inventory = await getInventory();

        // Helper: Parse 'Sleeps X' from details string
        const getCapacity = (details) => {
            const match = details.match(/Sleeps\s+(\d+)/i);
            return match ? parseInt(match[1], 10) : 0;
        };

        const requestedTravelers = parseInt(travelers || 2, 10);

        // Filter: Keep only RVs with Capacity >= Requested Travelers
        let validInventory = inventory.filter(rv => getCapacity(rv.details) >= requestedTravelers);

        // Fallback: If no RV fits, use the largest available ones from original inventory
        if (validInventory.length === 0) {
            console.log("No RVs found with sufficient capacity. Using full inventory.");
            validInventory = inventory.sort((a, b) => getCapacity(b.details) - getCapacity(a.details));
        }

        // Step 2: Determine best RV based on Proximity and Capacity
        // We pass the filtered list to the AI to do the "Distance" calculation since it's good at geography.
        const rvRecommendationPrompt = `Context: A user is planning a trip to ${destination}.
User Needs:
- Travelers: ${requestedTravelers}
- Duration: ${days} days
- Trip Type: ${tripType || 'leisure'}

Available RVs (Filtered by Capacity):
${validInventory.map((rv, idx) => `${idx + 1}. [ID: ${rv.id}] ${rv.title} 
   - Location: ${rv.location} 
   - Price: ${rv.price} 
   - Specs: ${rv.details}`).join('\n')}

Task:
1. Identify the RV from the list above that is geographically CLOSEST to "${destination}". priority is PROXIMITY.
2. If multiple are close, choose the best value.

Return ONLY a JSON object:
{
  "recommendedRvId": "ID of the best RV",
  "reason": "Explain why this is the best choice (focusing on how close it is to the destination and its amenities)."
}`;

        const rvRecommendation = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            messages: [{ role: "user", content: rvRecommendationPrompt }],
            temperature: 0.7,
            max_tokens: 300,
        });

        let recommendedRV = null;
        let recommendationReason = "";

        try {
            const rvResponse = JSON.parse(cleanJSON(rvRecommendation.choices[0].message.content));
            recommendedRV = inventory.find(rv => rv.id === rvResponse.recommendedRvId);
            recommendationReason = rvResponse.reason;
        } catch (err) {
            // Fallback: recommend first RV
            recommendedRV = inventory[0];
            recommendationReason = "Great all-around choice for your trip!";
        }

        // Step 3: Generate detailed itinerary
        const itineraryPrompt = `Create a detailed ${days}-day RV road trip itinerary for ${destination}.

Trip Details:
- Travelers: ${travelers || 2} ${tripType || 'leisure travelers'}
- Vehicle: ${recommendedRV?.title || 'RV'}
- Duration: ${days} days

REQUIREMENTS:
- Include 3-4 activities per day
- Suggest RV-friendly campgrounds for each night
- Include meal suggestions (breakfast, lunch, dinner)
- Add travel times between locations
- Consider the RV size (${recommendedRV?.details || '25ft'}) for parking and routes

FORMAT (strict HTML):
<h2>Day 1: [Title]</h2>
<h3>Morning: [Activity Name]</h3>
<ul>
  <li>Time: 8:00 AM</li>
  <li>Location: [Specific Place]</li>
  <li>Travel Time: 15 minutes by RV</li>
  <li>Notes: [RV parking info]</li>
</ul>

<h3>Breakfast at [Restaurant Name]</h3>
<ul>
  <li>Time: 10:00 AM</li>
  <li>Location: [Restaurant]</li>
  <li>RV Parking: Available/Street parking</li>
</ul>

<h3>Overnight: [Campground Name]</h3>
<ul>
  <li>Location: [Campground]</li>
  <li>Amenities: Full hookups, WiFi, Showers</li>
  <li>Cost: ~$40-60/night</li>
</ul>

Continue for all ${days} days.`;

        const itineraryResponse = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            messages: [{ role: "user", content: itineraryPrompt }],
            temperature: 0.7,
            max_tokens: 4000,
        });

        const itineraryHTML = itineraryResponse.choices[0].message.content;

        // Step 4: Generate trip title and description
        const titlePrompt = `Create a catchy title and description for a ${days}-day RV trip to ${destination}.

Return ONLY valid JSON:
{
  "title": "4-8 word catchy title",
  "description": "60-100 word description highlighting the adventure, key stops, and RV travel experience"
}`;

        const titleResponse = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            messages: [{ role: "user", content: titlePrompt }],
            temperature: 0.8,
            max_tokens: 300,
        });

        let tripInfo = {
            title: `${days}-Day RV Adventure to ${destination}`,
            description: `Experience the freedom of the open road on this ${days}-day RV journey to ${destination}.`
        };

        try {
            tripInfo = JSON.parse(cleanJSON(titleResponse.choices[0].message.content));
        } catch (err) {
            console.log("Using fallback trip info");
        }

        return Response(res, 200, "Trip itinerary generated", {
            tripInfo,
            itinerary: itineraryHTML,
            recommendedRV: {
                ...recommendedRV,
                recommendationReason,
            },
            tripDetails: {
                destination,
                days,
                tripType,
                travelers,
            },
        });

    } catch (error) {
        console.error("Error generating trip:", error);
        next(error);
    }
});

module.exports = router;
