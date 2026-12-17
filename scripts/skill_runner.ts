import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-product-video-maker",
  "title": "AI Product Video Maker - Script and direct e-commerce product demo, unboxing, and conversion videos | Xây dựng kịch bản quay dựng video giới thiệu, đập hộp và demo sản phẩm tăng chuyển đổi",
  "description": "Script and direct e-commerce product demo, unboxing, and conversion videos. Xây dựng kịch bản quay dựng video giới thiệu, đập hộp và demo sản phẩm tăng chuyển đổi. Target: E-commerce Brands, Sellers / Chủ shop, Thương hiệu TMĐT.",
  "prompts": [
    "When creating a 15-45s product demo, unboxing, or conversion ad script for TikTok Shop, Shopee, Reels, or Amazon",
    "When needing shot-by-shot visual direction, macro lighting tips, and shoppable on-screen overlay timings",
    "When turning a product's feature list into benefit-driven visual proof that overcomes buyer skepticism"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
