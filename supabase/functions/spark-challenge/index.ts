import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, json } from "../_shared/cors.ts";
const industries = ["engineering", "medicine", "health", "civil engineering", "finance", "civil service", "education"];
Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  const url = Deno.env.get("SUPABASE_URL"), anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!token || !url || !anonKey) return json({ error: "Sign in before starting a challenge." }, 401);
  const verifier = createClient(url, anonKey, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } });
  const { data, error } = await verifier.auth.getUser(token);
  if (error || !data.user) return json({ error: "Your player session expired. Refresh and try again." }, 401);
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) return json({ error: "AI challenge generation is not configured yet." }, 503);
  let industry = "medicine";
  try { const body = await request.json(); if (typeof body.industry === "string" && industries.includes(body.industry)) industry = body.industry; } catch { /* use the default industry */ }
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: Deno.env.get("OPENAI_MODEL") || "gpt-4.1-mini", max_output_tokens: 220, input: `Create one safe, playful career mini-challenge for primary school children about ${industry}. It should take one minute, need no personal data, and have one clear correct answer. Return only JSON with fields title, question, choices (exactly three short strings), answer_index (0, 1, or 2), and explanation (one short sentence). Do not provide medical advice or dangerous instructions.` }),
  });
  if (!response.ok) return json({ error: "The challenge generator could not respond just now." }, 502);
  const result = await response.json();
  const output = result.output?.flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content || []).find((item: { type?: string }) => item.type === "output_text")?.text;
  try {
    const challenge = JSON.parse(output || "{}");
    if (typeof challenge.title !== "string" || typeof challenge.question !== "string" || !Array.isArray(challenge.choices) || challenge.choices.length !== 3 || !Number.isInteger(challenge.answer_index) || challenge.answer_index < 0 || challenge.answer_index > 2 || typeof challenge.explanation !== "string") throw new Error("bad output");
    return json({ ...challenge, industry, round_id: crypto.randomUUID() });
  } catch { return json({ error: "The challenge came back in an unexpected format. Try again." }, 502); }
});
