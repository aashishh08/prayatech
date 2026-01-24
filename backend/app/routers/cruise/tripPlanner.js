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

        // Step 1: Get RV inventory
        const inventory = await getInventory();

        // Step 2: Determine best RV based on trip parameters
        const rvRecommendationPrompt = `Based on these trip details:
- Destination: ${destination}
- Duration: ${days} days
- Trip Type: ${tripType || 'leisure'}
- Number of Travelers: ${travelers || 2}

Available RVs:
${inventory.map((rv, idx) => `${idx + 1}. ${rv.title} - ${rv.price} - ${rv.location} - ${rv.details}`).join('\n')}

Recommend the BEST RV from the list above. Return ONLY a JSON object:
{
  "recommendedRvId": "rv-X",
  "reason": "Brief explanation why this RV is perfect for this trip (50 words)"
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
            const rvResponse = JSON.parse(rvRecommendation.choices[0].message.content);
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
            tripInfo = JSON.parse(titleResponse.choices[0].message.content);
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
