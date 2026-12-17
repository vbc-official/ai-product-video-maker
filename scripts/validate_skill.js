#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
