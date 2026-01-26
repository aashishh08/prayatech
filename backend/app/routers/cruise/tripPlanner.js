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

        const cleanHTML = (text) => {
            // 1. Try to extract content specifically between ```html ... ``` or ``` ... ```
            // using a non-greedy match to ignore any trailing text like "This excerpt covers..."
            const match = text.match(/```(?:html)?([\s\S]*?)```/i);
            if (match && match[1]) {
                return match[1].trim();
            }
            // 2. Fallback: If no code blocks found, performs a simple strip (legacy behavior)
            return text.replace(/```(html)?\n?|```/g, '').trim();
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

        // Helper: Parse 'Sleeps X' from details string or infer from Title
        const getCapacity = (rv) => {
            // 1. Try regex from details
            const match = rv.details.match(/Sleeps\s+(\d+)/i);
            if (match) return parseInt(match[1], 10);

            // 2. Infer from Common Cruise America Models in Title
            const title = rv.title.toUpperCase();
            if (title.includes('C-30') || title.includes('C30')) return 7; // Large
            if (title.includes('C-25') || title.includes('C25')) return 5; // Standard
            if (title.includes('C-19') || title.includes('C19')) return 3; // Compact
            if (title.includes('T-17') || title.includes('T17')) return 3; // Truck Camper

            // 3. Heuristic for others (like Tiffin 23TM)
            if (title.includes('23TM') || title.includes('23')) return 4;

            return null; // Unknown
        };

        const requestedTravelers = parseInt(travelers || 2, 10);

        // Filter: Keep only RVs with Capacity >= Requested Travelers
        // OLD LOGIC: let validInventory = inventory.filter(rv => getCapacity(rv.details) >= requestedTravelers);
        // NEW LOGIC: Priority is Proximity. We pass all RVs to AI.
        // We still sort by capacity just so larger ones appear first in the list if locations are ambiguous, 
        // but we rely on AI for the "Nearest" check.

        // Step 2: Determine best RV based on Proximity (Priority #1)
        const rvRecommendationPrompt = `Context: A user is planning a trip to ${destination}.
User Needs:
- Travelers: ${requestedTravelers}
- Duration: ${days} days
- Trip Type: ${tripType || 'leisure'}

Available RVs:
${inventory.map((rv, idx) => {
            return `${idx + 1}. [ID: ${rv.id}] ${rv.title} 
   - Location: ${rv.location} 
   - Specs: ${rv.details}
   - Price: ${rv.price}`;
        }).join('\n')}

Task:
1. Identify the RV from the list above that is geographically CLOSEST to "${destination}". 
   - PROXIMITY IS THE #1 PRIORITY.
2. Provide a compelling reason for this choice.

Return ONLY a JSON object:
{
  "recommendedRvId": "ID of the best RV",
  "reason": "Explain the choice focusing on proximity and vehicle features."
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
- Include meal suggestions
- Add travel times and specific RV parking notes

FORMAT (strict HTML):
For each activity/stop, use this EXACT structure:

<div class="day-section">
  <h2>Day X: [Title]</h2>
  
  <div class="activity-card">
    <div class="activity-info">
        <h3>Morning: [Activity Name]</h3>
        <ul>
            <li><strong>Time:</strong> 8:00 AM</li>
            <li><strong>Location:</strong> [Specific Place Name]</li>
            <li><strong>Travel:</strong> [Time] by RV</li>
            <li><strong>Notes:</strong> [Parking/Tips]</li>
        </ul>
        <a href="https://www.google.com/maps/search/?api=1&query=[Specific Place Name]" target="_blank" class="direction-btn">📍 Get Directions</a>
    </div>
    <div class="activity-image-container">
        <!-- Using Bing Image Search Thumbnails for highly relevant, search-based images -->
        <img src="https://tse2.mm.bing.net/th?q=[Specific Place Name]%20[Destination]&w=800&h=600&c=7&rs=1&p=0" alt="[Activity Name]" loading="lazy" />
    </div>
  </div>

  <!-- Repeat "activity-card" structure for Lunch, Afternoon, Dinner, Overnight -->

  <div class="activity-card">
    <div class="activity-info">
        <h3>Overnight: [Campground Name]</h3>
        <ul>
            <li><strong>Location:</strong> [Campground]</li>
            <li><strong>Amenities:</strong> Hookups, WiFi</li>
            <li><strong>Cost:</strong> ~$45/night</li>
        </ul>
        <a href="https://www.google.com/maps/search/?api=1&query=[Campground Name]" target="_blank" class="direction-btn">📍 Get Directions</a>
    </div>
    <div class="activity-image-container">
        <img src="https://tse2.mm.bing.net/th?q=[Campground Name]%20rv%20camping&w=800&h=600&c=7&rs=1&p=0" alt="[Campground Name]" loading="lazy" />
    </div>
  </div>
</div>

Continue for all ${days} days. Ensure the HTML is valid and clean.`;

        const itineraryResponse = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            messages: [{ role: "user", content: itineraryPrompt }],
            temperature: 0.7,
            max_tokens: 4000,
        });

        const itineraryHTML = cleanHTML(itineraryResponse.choices[0].message.content);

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
