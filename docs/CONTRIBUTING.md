# Contributing to Awesome Nano Banana 3 Prompts

Thank you for helping build the open-source prompt library for **Nano Banana 3**! Every merged prompt automatically updates all **8 localized READMEs** in this repository and syncs to the interactive prompt library at **[banana3.live/prompts](https://banana3.live/prompts)** (powered by Open Design — **100 free generations**, instant online studio, and MCP/API integration for any AI Agent) with **permanent creator attribution and profile backlink**.

---

## Two Ways to Contribute

### Option 1: Zero-Code GitHub Issue Form (Recommended for Designers & Creators)
No JSON editing or Git CLI required:
1. Click **[Submit a Nano Banana 3 Prompt](https://github.com/nexu-io/awesome-nano-banana-3-prompts/issues/new?template=submit-prompt.yml)**.
2. Fill in the title, Nano Banana 3 capability, commercial scene(s), full prompt text, drag & drop your generated preview image, and add your name / `@handle` / profile link.
3. Maintainers review within 24–48 hours and add the `approved` label.
4. **Automated Merge & Sync**: Our GitHub Action automatically downloads & deduplicates the image, appends your prompt to `data/prompts.json`, regenerates all 8 READMEs, and replies on your issue with your live **[banana3.live/prompts](https://banana3.live/prompts)** link.

### Option 2: Pull Request (Fastest for Developers & Batch Submissions)
If you are comfortable editing JSON and running a quick local script:

1. **Fork & Clone**
   ```bash
   git clone https://github.com/<your-username>/awesome-nano-banana-3-prompts.git
   cd awesome-nano-banana-3-prompts
   npm install
   ```

2. **Add Your Prompt to `data/prompts.json`**
   Append a new object following the schema below. Pick the next sequential `id` (e.g., `nb3-114`) and a unique lowercase kebab-case `slug`.

   ```json
   {
     "id": "nb3-114",
     "slug": "precision-mask-watch-dial-swap",
     "featured": false,
     "capability": "precision-mask",
     "scenes": ["ecommerce-product"],
     "tags": ["precision-mask", "luxury", "watch", "4K"],
     "modelBadge": "NB3 · Pixel Lock",
     "aspectRatio": "4:5",
     "resolution": "4K",
     "requiresReferenceImage": true,
     "referenceCount": 1,
     "author": {
       "name": "Your Name",
       "handle": "@your_handle",
       "url": "https://x.com/your_handle"
     },
     "createdAt": "2026-12-06",
     "image": "/images/prompts/your-unique-preview.jpg",
     "variables": [
       {
         "name": "dial_color",
         "labelEn": "Dial Finish & HEX",
         "labelZh": "表盘材质与色号",
         "defaultValue": "sunburst emerald green #0B5D4B"
       }
     ],
     "en": {
       "title": "Precision Mask Luxury Watch Dial Swap",
       "summary": "Swap only the inner watch dial finish while locking bezel reflections, hands, and sapphire glare.",
       "prompt": "Using the uploaded watch studio photo, edit only inside the circular dial mask to {argument name=\"dial_color\" default=\"sunburst emerald green #0B5D4B\"}. Keep the metallic hands, indices, brushed steel bezel, sapphire reflections, and strap 100% pixel-locked.",
       "workflowTip": "Works best on macro studio shots with clear bezel contrast."
     },
     "zh": {
       "title": "精准蒙版奢表表盘换色（锁定指针与蓝宝石反光）",
       "summary": "仅替换表盘底色与太阳纹，指针、刻度、表圈金属拉丝与表镜反光像素级锁定。",
       "prompt": "基于上传的手表棚拍图，仅在表盘圆形蒙版区域内替换为 {argument name=\"dial_color\" default=\"sunburst emerald green #0B5D4B\"}，选区外的金属指针、刻度、拉丝表圈、蓝宝石反光与表带 100% 像素锁定不动。",
       "workflowTip": "建议上传微距棚拍白底图，表圈边缘清晰时蒙版锁定效果最佳。"
     }
   }
   ```

3. **Add Your Unique Preview Image**
   - Place an optimized PNG/JPG/WebP image in `public/images/prompts/<your-slug>.jpg` (recommended under 800 KB, SHA-256 unique across the repository).
   - Reference it in `prompts.json` as `"/images/prompts/<your-slug>.jpg"`.

4. **Validate & Regenerate All 8 READMEs**
   ```bash
   npm run build
   ```
   This runs:
   - `npm run validate` — verifies schema integrity, unique IDs/slugs, unique image SHA-256 hashes, valid capability & scene references, bilingual fields, and `{argument name="..."}` variable matching.
   - `npm run generate` — regenerates `README.md`, `README_zh.md`, `README_zh-TW.md`, `README_ja-JP.md`, `README_ko-KR.md`, `README_es-ES.md`, `README_fr-FR.md`, and `README_de-DE.md`.

5. **Open a Pull Request**
   - Commit both your `data/prompts.json` changes (plus your new image) and the regenerated READMEs.
   - CI automatically runs `typecheck`, `validate`, and `generate`. Once merged, your template syncs directly to **[banana3.live/prompts](https://banana3.live/prompts)**.

---

## Prompt Quality Guidelines

- **Showcase Real Nano Banana 3 Capabilities**: Make sure your prompt genuinely leverages one of the 10 core Nano Banana 3 strengths (`precision-mask`, `local-selection`, `layer-decomposition`, `hex-font-control`, `transparent-cutout`, `editable-svg-scene`, `depth-relighting`, `native-8k-upscale`, `multi-ref-consistency`, or `batch-gcs-pipeline`).
- **Use Dynamic Variables**: Parameterize colors, brands, materials, text copy, or lighting moods with `{argument name="var_name" default="default_value"}` so users can customize them live on **[banana3.live/prompts](https://banana3.live/prompts)** or in Raycast.
- **No Unattributed Scraping**: Only submit original prompts or prompts where the original creator is clearly credited.
- **Commercial Readiness**: Prefer repeatable, production-ready prompts with clear workflow tips over one-off art experiments.

---

## Valid Reference IDs

### Capabilities (`capability`)
- `precision-mask`
- `local-selection`
- `layer-decomposition`
- `hex-font-control`
- `transparent-cutout`
- `editable-svg-scene`
- `depth-relighting`
- `native-8k-upscale`
- `multi-ref-consistency`
- `batch-gcs-pipeline`

### Commercial Scenes (`scenes`)
- `ecommerce-product`
- `brand-poster`
- `explainer-ppt`
- `game-assets`
- `ui-design-canvas`
- `video-keyframe`

---

## License

By contributing to this repository, you agree that your contributions will be licensed under the **Creative Commons Attribution 4.0 International (CC BY 4.0)** license.
