import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { conversionType, nextStep, relatedResources, socialSharing } = await req.json();
    if (!conversionType) return NextResponse.json({ error: "Conversion type is required." }, { status: 400 });

    const prompt = `You are an expert conversion copywriter. Generate a compelling thank you / confirmation page for:

**Conversion Type:** ${conversionType}
**Next Logical Step to Promote:** ${nextStep || "Browse more content"}
**Related Resources:** ${relatedResources || "Blog, documentation, case studies"}
**Social Sharing:** ${socialSharing === "yes" ? "Include social sharing options" : "No social sharing"}

Generate ALL of the following sections:

### CONFIRMATION MESSAGE
1-2 punch lines: confirm they took action + build confidence

### WHAT TO EXPECT
3-4 bullets: what happens next, timeline expectations

### IMMEDIATE NEXT-STEP CTA
Primary CTA with button copy + surrounding context

### SECONDARY CTAs
2-3 related resource links

### SOCIAL PROOF ELEMENT
A short testimonial or trust badge suggestion

### EMAIL EXPECTATION COPY
If they signed up for email, set expectations for what they'll receive

### POST-SIGNUP CONFIRMATION
If email captured, confirmation message for that too

Generate 2 layout variations: centered minimal vs. split-screen with image placeholder.`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.8 });
    const result = completion.choices[0]?.message?.content || "Failed to generate copy.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
