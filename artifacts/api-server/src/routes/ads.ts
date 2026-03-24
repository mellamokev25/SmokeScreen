import { Router, type IRouter } from "express";
import multer from "multer";
import OpenAI from "openai";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY || "dummy",
});

const AD_ANALYSIS_PROMPT = `You are an expert marketing analyst and advertising intelligence specialist. Analyze this ad screenshot and provide a detailed, structured breakdown.

Respond ONLY with valid JSON in this exact format:
{
  "targetAudience": "Detailed description of who this ad targets — demographics, interests, behaviors, psychographics",
  "advertisingGoal": "What the advertiser is trying to achieve — awareness, conversions, retargeting, etc.",
  "whyShownToViewer": "Why this specific ad was likely shown to the viewer — behavioral signals, interest categories, retargeting pixels, lookalike audiences, or platform algorithm signals",
  "marketingStrategy": "The overall marketing strategy — brand positioning, funnel stage, competitive angle, value proposition approach",
  "marketingTactics": ["tactic 1", "tactic 2", "tactic 3", "tactic 4", "tactic 5"],
  "estimatedAdSpend": "Estimated monthly or campaign budget range (e.g. '$5K–$50K/month'). Base this on ad sophistication, production quality, and likely campaign scale.",
  "honestyRating": {
    "score": 7,
    "assessment": "Explanation of any misleading claims, exaggerated promises, dark patterns, or conversely, honest and transparent messaging"
  },
  "qualityRating": {
    "score": 8,
    "assessment": "Overall quality assessment — creative execution, message clarity, CTA strength, visual design, alignment with target audience"
  },
  "platform": "Detected platform (Google, YouTube, Facebook, Instagram, TikTok, LinkedIn, Twitter/X, or Unknown)",
  "adFormat": "Type of ad (e.g. Display Banner, Video Pre-Roll, Story Ad, Sponsored Post, Search Ad, Native Ad, etc.)",
  "findMoreInfo": [
    {
      "tool": "Meta Ad Library",
      "description": "Search Facebook and Instagram ads by brand name to see all their active ads",
      "url": "https://www.facebook.com/ads/library"
    },
    {
      "tool": "Google Ads Transparency Center",
      "description": "Browse verified Google ads by advertiser to see their full ad portfolio",
      "url": "https://adstransparency.google.com"
    },
    {
      "tool": "TikTok Creative Center",
      "description": "Discover top-performing TikTok ads and trending creative strategies",
      "url": "https://ads.tiktok.com/business/creativecenter"
    },
    {
      "tool": "SimilarWeb",
      "description": "Analyze the advertiser's website traffic and digital marketing strategy",
      "url": "https://www.similarweb.com"
    },
    {
      "tool": "SpyFu",
      "description": "Research competitor keywords and Google Ads history for this brand",
      "url": "https://www.spyfu.com"
    }
  ],
  "summary": "A 2-3 sentence plain-English summary of what this ad is doing and how effective it is likely to be"
}

Be specific, insightful, and educational. Explain the 'why' behind each tactic so readers learn how advertising actually works.`;

router.post("/analyze", upload.single("image"), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: "No image file provided" });
    return;
  }

  const platform = req.body?.platform as string | undefined;
  const imageBase64 = req.file.buffer.toString("base64");
  const mimeType = req.file.mimetype as "image/jpeg" | "image/png" | "image/gif" | "image/webp";

  const platformContext = platform && platform !== "Other"
    ? `The user says this ad was seen on: ${platform}.`
    : "";

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 8192,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `${AD_ANALYSIS_PROMPT}\n\n${platformContext}`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${imageBase64}`,
                detail: "high",
              },
            },
          ],
        },
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      req.log.error("No content in OpenAI response");
      res.status(500).json({ error: "Analysis returned no content" });
      return;
    }

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      req.log.error({ content }, "Could not extract JSON from OpenAI response");
      res.status(500).json({ error: "Could not parse analysis response" });
      return;
    }

    const analysis = JSON.parse(jsonMatch[0]);
    res.json(analysis);
  } catch (err: any) {
    req.log.error({ err }, "OpenAI analysis failed");
    res.status(500).json({ error: "Analysis failed. Please try again." });
  }
});

export default router;
