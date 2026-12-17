# AI Product Video Maker

> **EN:** Script and direct e-commerce product demo, unboxing, and conversion videos | **VI:** Xây dựng kịch bản quay dựng video giới thiệu, đập hộp và demo sản phẩm tăng chuyển đổi
> **Target Users / Đối tượng:** E-commerce Brands, Sellers / Chủ shop, Thương hiệu TMĐT | **Group:** Global Bilingual | **Categories:** `Video & Audio, E-commerce, Marketing`

Script and direct e-commerce product demo, unboxing, and conversion videos. Xây dựng kịch bản quay dựng video giới thiệu, đập hộp và demo sản phẩm tăng chuyển đổi.

---

## When to Use / Khi nào sử dụng

- When creating a 15-45s product demo, unboxing, or conversion ad script for TikTok Shop, Shopee, Reels, or Amazon.
- When needing shot-by-shot visual direction, macro lighting tips, and shoppable on-screen overlay timings.
- When turning a product's feature list into benefit-driven visual proof that overcomes buyer skepticism.
- When planning A/B hook variations for paid social product ads.
- Khi cần viết kịch bản video giới thiệu, đập hộp hoặc review sản phẩm bán hàng trên TikTok Shop, Shopee, Facebook Ads.

## Workflow / Quy trình thực hiện

1. **Apply the 4-Beat Product Video Formula (Áp dụng công thức 4 nhịp bán hàng):**
2. **Translate Features into Visual Proof (Chuyển tính năng thành minh chứng hình ảnh):**
3. **Add Macro Lighting & Smartphone Setup Notes (Ghi chú ánh sáng macro & Thiết lập quay):**
4. **Time Shoppable Overlays & Trust Badges (Đặt nhịp nhãn giỏ hàng & Chữ nổi):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-product-video-maker/SKILL.md](./skills/ai-product-video-maker/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-product-video-maker/references/templates.md](./skills/ai-product-video-maker/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-product-video-maker.git
```

### Antigravity (Plugin)
Copy `ai-product-video-maker/` into your plugins directory / Chép thư mục `ai-product-video-maker/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-product-video-maker\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-product-video-maker/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-product-video-maker/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-product-video-maker/SKILL.md` and bilingual templates in `skills/ai-product-video-maker/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When creating a 15-45s product demo, unboxing, or conversion ad script for TikTok Shop, Shopee, Reels, or Amazon"*
- *"When needing shot-by-shot visual direction, macro lighting tips, and shoppable on-screen overlay timings"*
- *"When turning a product's feature list into benefit-driven visual proof that overcomes buyer skepticism"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
