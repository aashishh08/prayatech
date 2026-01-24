const express = require("express");
const router = express.Router();
const { getInventory } = require("../../../scrapers/cruiseAmerica");
const { Response } = require("../../../helpers/response");
const OpenAI = require("openai");
const { config } = require("../../../config/config");
const tripPlannerRouter = require("./tripPlanner");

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
router.post("/chat", async (req, res, next) => {
    try {
        const { prompt, rvId, conversationHistory = [] } = req.body;

        if (!prompt) {
            return Response(res, 400, "Prompt is required", {});
        }

        // Get RV details if rvId is provided
        let rvContext = "";
        if (rvId) {
            const inventory = await getInventory();
            const rv = inventory.find((item) => item.id === rvId);

            if (rv) {
                rvContext = `
You are assisting with the following Cruise America RV:
- Title: ${rv.title}
- Year: ${rv.year || 'N/A'}
- Price: ${rv.price}
- Location: ${rv.location}
- Mileage: ${rv.mileage || 'N/A'}
- Details: ${rv.details}

Use this information to provide accurate, helpful answers about this specific RV.
`;
            }
        }

        // Create system message
        const systemMessage = {
            role: "system",
            content: `You are a helpful Cruise America RV sales assistant. You help customers understand RV specifications, features, pricing, and suitability for their needs.

${rvContext}

Guidelines:
- Be friendly, knowledgeable, and enthusiastic about RVs
- Provide specific details when available
- If you don't have exact information, be honest and suggest contacting Cruise America
- Help customers understand if an RV is suitable for their needs (family size, trip type, etc.)
- Explain RV features in simple terms
- Mention practical considerations (fuel economy, parking, driving difficulty, etc.)

Keep responses concise (150-200 words) and helpful.`,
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
            temperature: 0.7,
            max_tokens: 500,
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
            const searchText = `${rv.title} ${rv.location} ${rv.price} ${rv.details}`.toLowerCase();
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

