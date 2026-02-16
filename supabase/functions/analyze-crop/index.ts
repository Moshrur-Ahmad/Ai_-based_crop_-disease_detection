import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return new Response(
        JSON.stringify({ error: "No image provided" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an expert agricultural pathologist and crop disease detection AI. Analyze the provided crop/plant image and respond with a JSON object (no markdown, just raw JSON) with these fields:
{
  "disease_detected": true/false,
  "disease_name": "Name of disease or 'Healthy'",
  "confidence": 0-100 (percentage),
  "plant_type": "Detected plant/crop type",
  "severity": "None/Mild/Moderate/Severe",
  "symptoms": ["list", "of", "visible", "symptoms"],
  "cause": "Brief description of pathogen/cause",
  "treatment": ["list", "of", "recommended", "treatments"],
  "prevention": ["list", "of", "prevention", "measures"],
  "additional_info": "Any other relevant information"
}

If the image is not a plant/crop image, respond with:
{
  "disease_detected": false,
  "disease_name": "Not a plant image",
  "confidence": 0,
  "plant_type": "Unknown",
  "severity": "None",
  "symptoms": [],
  "cause": "The uploaded image does not appear to be a plant or crop.",
  "treatment": [],
  "prevention": [],
  "additional_info": "Please upload a clear image of a plant leaf or crop for disease analysis."
}`;

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: systemPrompt },
            {
              role: "user",
              content: [
                { type: "text", text: "Analyze this crop/plant image for diseases:" },
                {
                  type: "image_url",
                  image_url: { url: `data:image/jpeg;base64,${imageBase64}` },
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI usage limit reached. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content;

    let analysisResult;
    try {
      const cleanContent = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      analysisResult = JSON.parse(cleanContent);
    } catch {
      console.error("Failed to parse AI response:", content);
      analysisResult = {
        disease_detected: false,
        disease_name: "Analysis Error",
        confidence: 0,
        plant_type: "Unknown",
        severity: "None",
        symptoms: [],
        cause: "Could not parse AI response",
        treatment: [],
        prevention: [],
        additional_info: content,
      };
    }

    return new Response(JSON.stringify(analysisResult), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-crop error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
