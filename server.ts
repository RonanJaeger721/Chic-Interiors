import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Room Inspiration endpoint using Gemini API
  app.post('/api/ai-inspiration', async (req, res) => {
    try {
      const { roomType, style, colorPalette, windowType, specificNeeds } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback response if API key is not configured in environment
        return res.json({
          success: true,
          conceptTitle: `${style || 'Luxury'} ${roomType || 'Living Room'} Masterpiece`,
          curtainRecommendation: 'Dual Wave Track with Hertex Belgian Linen Sheers in Warm Ivory and 90% Slate Velvet Blockout Backing.',
          wallpaperSuggestion: 'Subtle Embossed Metallic Thread Vinyl Feature Wall with Grasscloth Texture.',
          lightingAdvice: 'Ceiling Recessed LED Strip Lighting casting a soft down-glow over the S-Fold wave ripples.',
          paletteColors: ['#0F2027', '#203A43', '#FAF9F6', '#D4AF37'],
          designerNotes: 'In Zimbabwean high-sun environments, layering lightweight UV-filtered sheers over dense thermal blockouts maintains cool indoor ambiance while providing complete privacy.'
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `You are the lead luxury interior designer at "Chic Interiors", Zimbabwe's premier high-end interior studio.
Provide a bespoke luxury window treatment and room styling recommendation for a client with the following project preferences:
- Room Type: ${roomType || 'Living Room'}
- Desired Interior Style: ${style || 'Scandinavian Luxury'}
- Color Palette Preference: ${colorPalette || 'Warm Neutrals & Slate'}
- Window Type / Height: ${windowType || 'Floor-to-Ceiling Windows'}
- Special Requirements: ${specificNeeds || 'Acoustic comfort, heat insulation, automated motorized tracks'}

Return a JSON object strictly with the following fields:
{
  "conceptTitle": "Catchy short title for the design concept",
  "curtainRecommendation": "Detailed recommendation of fabric type (e.g. Hertex Belgian linen, velvet blockout, wave tracks, motorised systems)",
  "wallpaperSuggestion": "Specific wallpaper texture, mural or pattern recommendation",
  "lightingAdvice": "How to illuminate the window treatments and room features",
  "paletteColors": ["array of 4 hex color codes"],
  "designerNotes": "Professional commentary on light control, temperature management, and architectural harmony for luxury homes in Harare/Zimbabwe"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text;
      if (responseText) {
        const parsedData = JSON.parse(responseText);
        return res.json({ success: true, ...parsedData });
      }

      throw new Error('Empty response from AI model');
    } catch (error: any) {
      console.error('AI Inspiration error:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate interior inspiration'
      });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', brand: 'Chic Interiors' });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chic Interiors server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
