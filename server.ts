import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Serves mock descriptions and fallback presets if API Key is not set or placeholder
  const getFallbackStory = (character: string, setting: string, item: string, tone: string, ageGroup: string) => {
    // Elegant fallback preset generator matching the screenshots and standard whimsical combinations
    const charName = character || "Pip the Robot";
    const setLabel = setting || "the Whispering Woods";
    const itemLabel = item || "shiny blue gear";
    const toneLabel = tone || "Magical & Dreamy";

    return {
      title: `${charName} and the Quest for the ${itemLabel}`,
      themeColor: "#006491",
      pages: [
        {
          pageNum: 1,
          text: `Once upon a time, a clever little robot named ${charName} lost his ${itemLabel} in ${setLabel}...`,
          highlightWord: "clever",
          illustrationPrompt: `A cute, round ${character || "robot"} named Pip with a light green belly looking around a warm magical path`,
          sceneType: "woods"
        },
        {
          pageNum: 2,
          text: `He checked behind the glowing mossy stones and peered under the giant mushrooms, hoping for a tiny metallic shimmer.`,
          highlightWord: "shimmer",
          illustrationPrompt: "A cute robot looking under a big polka-dot toadstool mushroom in a forest with sparkling dust",
          sceneType: "woods"
        },
        {
          pageNum: 3,
          text: `Suddenly, a helpful friendly firefly flew down and lit up a hollow oak tree. Whispers of the wind led ${charName} closer.`,
          highlightWord: "helpful",
          illustrationPrompt: "A glowing yellow firefly lighting up a wood hollow for a smiling little green robot",
          sceneType: "woods"
        },
        {
          pageNum: 4,
          text: `Look! Tucked snugly inside the warm bark of the tree trunk was the precious ${itemLabel}, safe and sound!`,
          highlightWord: "snugly",
          illustrationPrompt: "A cute little robot happily picking up a metallic blue gear from a friendly animated tree trunk",
          sceneType: "woods"
        },
        {
          pageNum: 5,
          text: `${charName} clinked and clanked with pure happiness, sliding the ${itemLabel} back into place where it belonged.`,
          highlightWord: "happiness",
          illustrationPrompt: "The happy green robot dancing under the stars, glittering gear shining on his chest",
          sceneType: "woods"
        }
      ],
      quiz: [
        {
          question: `What colour was ${charName}'s lost gear?`,
          options: ["Blue", "Red", "Green", "Yellow"],
          correctAnswer: "Blue"
        },
        {
          question: `Where did ${charName} look for the missing gear?`,
          options: ["Under mushrooms & stones", "Inside a giant volcano", "At the bottom of the ocean"],
          correctAnswer: "Under mushrooms & stones"
        },
        {
          question: "Who helped light up the tree hollow for the robot?",
          options: ["A friendly firefly", "An grumpy badger", "A flying turtle"],
          correctAnswer: "A friendly firefly"
        },
        {
          question: "How did the robot feel when finding the lost gear?",
          options: ["Sad and sleepy", "Pure happiness and dancing", "Very angry and loudly clicking"],
          correctAnswer: "Pure happiness and dancing"
        }
      ]
    };
  };

  // API endpoint to generate story
  app.post("/api/story/generate", async (req, res) => {
    const { character, setting, item, tone, ageGroup, promptOverride } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    // Gracefully fallback if API key is not present or set to placeholder
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("Using fallback story: No GEMINI_API_KEY configured.");
      const fallback = getFallbackStory(character, setting, item, tone, ageGroup);
      return res.json(fallback);
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = 
        `You are a children's bestselling author and learning specialist.
        Create an adorable, creative, and kid-friendly bedtime story on demand.
        The story must be broken into 4 or 5 consecutive pages.
        Keep each page's text short, easy to read, engaging, and whimsical (1 to 3 simple sentences per page).
        Provide a customized color theme, illustration descriptions, sceneType, and the quiz of 3 to 4 multiple-choice questions based strictly on the story.
        Ensure one list word per page is marked as 'highlightWord' for vocabulary builders.
        
        The age group is: ${ageGroup || "Early Reader (3-6 years)"}.
        The tone of the story: ${tone || "Magical & Dreamy"}.
        The main character: ${character || "a robot named Pip"}.
        The story setting: ${setting || "Whispering Woods"}.
        The key item of focus: ${item || "shiny blue gear"}.
        User instructions: ${promptOverride || "None"}.`;

      const prompt = `Write a charming story about the character ${character || "Pip"}, who searches for or interacts with ${item || "blue gear"} in setting '${setting || "Woods"}'.
      Provide output in clean JSON conforming exactly to the response schema. Wait, ensure options in each quiz question have exactly the correct answer matching one of them. For example, the first question must be similar to "What colour was Pip's lost gear?" if Pip was looking for a blue gear, or relevant to the story context.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              themeColor: { type: Type.STRING, description: "Tailwind color class or hex (e.g., #006491, #23695e, #6f5092)" },
              pages: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    pageNum: { type: Type.INTEGER },
                    text: { type: Type.STRING, description: "1-3 simple sentences." },
                    highlightWord: { type: Type.STRING, description: "One vocabulary builder kid-friendly word present in text." },
                    illustrationPrompt: { type: Type.STRING, description: "Visual description of the scene for illustrations." },
                    sceneType: { type: Type.STRING, description: "One word setting type, e.g., woods, space, ocean, castle" }
                  },
                  required: ["pageNum", "text", "highlightWord", "illustrationPrompt", "sceneType"]
                }
              },
              quiz: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    correctAnswer: { type: Type.STRING, description: "Must match one of options exactly" }
                  },
                  required: ["question", "options", "correctAnswer"]
                }
              }
            },
            required: ["title", "pages", "quiz"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini");
      }

      const generatedStory = JSON.parse(responseText.trim());
      res.json(generatedStory);

    } catch (error: any) {
      console.error("Gemini Story Generation Error:", error);
      // Graceful fallback on API errors so user is never blocked
      const fallback = getFallbackStory(character, setting, item, tone, ageGroup);
      res.json({
        ...fallback,
        title: `[Fallback Mode: ${error.message || "Api Error"}] - ` + fallback.title,
      });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "alive", geminiKeyConfigured: !!process.env.GEMINI_API_KEY });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Story Buddy server running on http://0.0.0.0:${PORT} (env: ${process.env.NODE_ENV || "development"})`);
  });
}

startServer();
