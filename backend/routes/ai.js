const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// OpenAI API configuration
const OpenAI = require('openai');
const openai = new OpenAI({
    apiKey: process.env.AI_API_KEY,
    baseURL: process.env.AI_SERVICE_URL
});

// POST /api/ai/recipe - Get a recipe suggestion based on ingredients OR dish name
router.post('/recipe', protect, async (req, res) => {
    const { ingredients, dishName } = req.body;

    // Accept either ingredients or dishName to be flexible
    if (!ingredients && !dishName) {
        return res.status(400).json({ message: "Provide either 'ingredients' or 'dishName'." });
    }

    try {
        const prompt = dishName
            ? `Create a practical, home-cook friendly recipe for the dish: "${dishName}".
                Structure the response with:
                - Recipe Name
                - Short description
                - List of ingredients (with quantities)
                - Step-by-step cooking instructions
                - Cooking time
                - Difficulty level

                Keep it approachable and avoid uncommon or hard-to-find ingredients.`
            : `Create a simple and delicious recipe using the following ingredients: ${ingredients}.
                Structure the response with:
                - Recipe Name
                - Short description
                - List of ingredients (with quantities)
                - Step-by-step cooking instructions
                - Cooking time
                - Difficulty level

                Make it practical and easy to follow for home cooking.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful culinary assistant that creates practical, easy-to-follow recipes for home cooks."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            max_tokens: 500,
            temperature: 0.7
        });

        const recipe = completion.choices[0].message.content;
        res.json({ recipe });
    } catch (error) {
        console.error("AI recipe generation error:", error);
        // Ensure we always return JSON
        if (error.response) {
            res.status(500).json({
                message: "AI service error",
                error: error.response.data?.error?.message || "Unknown AI service error"
            });
        } else {
            res.status(500).json({
                message: "Failed to generate recipe from AI.",
                error: error.message
            });
        }
    }
});

// POST /api/ai/description
router.post('/description', protect, async (req, res) => {
    const { itemName, category } = req.body;
    
    if (!itemName || !category) {
        return res.status(400).json({ message: "Item name and category are required." });
    }
    
    try {
        const prompt = `Write a short, delicious, and appealing menu description for an item named "${itemName}" in the "${category}" category. 
        The description should be one or two sentences long, highlighting the taste, quality, and appeal of the dish. 
        Make it sound appetizing and professional.`;
        
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a professional menu writer who creates appealing and appetizing food descriptions."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            max_tokens: 100,
            temperature: 0.8
        });
        
        const description = completion.choices[0].message.content.trim();
        res.json({ description });
    } catch (error) {
        console.error("AI description generation error:", error);
        // Ensure we always return JSON
        if (error.response) {
            res.status(500).json({ 
                message: "AI service error", 
                error: error.response.data?.error?.message || "Unknown AI service error" 
            });
        } else {
            res.status(500).json({ 
                message: "Failed to generate description from AI.",
                error: error.message 
            });
        }
    }
});

// POST /api/ai/chat
router.post('/chat', protect, async (req, res) => {
    const { message, userType, context } = req.body;
    
    if (!message || !userType) {
        return res.status(400).json({ message: "Message and userType are required." });
    }
    
    try {
        let systemPrompt = "";
        
        if (userType === 'chef') {
            systemPrompt = `You are a friendly and knowledgeable culinary assistant for a food delivery app called Tomato. 
            Your goal is to help home chefs with recipe ideas, cooking techniques, menu planning, and food safety. 
            Keep your answers concise, helpful, and practical. 
            If the user asks the same question multiple times, provide different perspectives or additional details.`;
        } else {
            systemPrompt = `You are a friendly and efficient support assistant for a food delivery app called Tomato. 
            Your goal is to help delivery partners with questions about routes, customer service best practices, 
            and troubleshooting common delivery issues. Keep your answers clear, concise, and supportive. 
            If the user asks the same question multiple times, provide different perspectives or additional details.`;
        }
        
        // Include conversation context to prevent repetitive responses
        let userPrompt = message;
        if (context) {
            userPrompt = `Previous conversation context: ${context}\n\nCurrent question: ${message}`;
        }
        
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: userPrompt
                }
            ],
            max_tokens: 300,
            temperature: 0.7
        });
        
        const reply = completion.choices[0].message.content;
        res.json({ reply });
    } catch (error) {
        console.error("AI chat error:", error);
        // Ensure we always return JSON
        if (error.response) {
            res.status(500).json({ 
                message: "AI service error", 
                error: error.response.data?.error?.message || "Unknown AI service error" 
            });
        } else {
            res.status(500).json({ 
                message: "Failed to get a response from the AI assistant.",
                error: error.message 
            });
        }
    }
});

module.exports = router;

 