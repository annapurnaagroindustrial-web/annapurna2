# Design QA — Three Admin-Controlled Customer Themes

## Sources and evidence

- Editorial Harvest source: `C:\Users\octaleads\AppData\Local\Temp\codex-clipboard-d33a60c2-211e-4df6-94a3-d657cbc6bfed.png`
- Machinery Showroom source: `C:\Users\octaleads\.codex\generated_images\019fd333-65cd-7250-ba2c-6fc4feba8cdb\exec-c1dd4b50-8e66-4f3d-808d-54d1e55e079b.png`
- Farmer First Marketplace source: `C:\Users\octaleads\.codex\generated_images\019fd333-65cd-7250-ba2c-6fc4feba8cdb\exec-a6452b8a-8a35-4c96-90bc-0f109189ce9c.png`
- Editorial implementation: `C:\Users\octaleads\Documents\Codex\2026-08-05\an\work\editorial-theme-qa-passed.png`
- Showroom implementation: `C:\Users\octaleads\Documents\Codex\2026-08-05\an\work\showroom-theme-qa-passed.png`
- Marketplace implementation: `C:\Users\octaleads\Documents\Codex\2026-08-05\an\work\marketplace-theme-qa-passed.png`
- Combined side-by-side comparison: `C:\Users\octaleads\Documents\Codex\2026-08-05\an\work\all-themes-comparison-passed.png`
- Mobile evidence: `C:\Users\octaleads\Documents\Codex\2026-08-05\an\work\editorial-harvest-mobile.png`

Desktop comparisons use a 1536 × 1024 CSS viewport and equal-size 768 × 512 normalized captures at 1× CSS density. Mobile verification uses 390 × 844 CSS px.

## Full-view comparison evidence

- Editorial Harvest reproduces the slim green service bar, white navigation header, bright split tractor hero, green/black two-line headline, subsidy/service/warranty proof, paired CTAs, four-item trust strip, compact horizontal category rail, and the next sales section in the first viewport.
- Machinery Showroom reproduces the dark equipment-led hero, oversized white/yellow condensed headline, yellow conversion CTA, overlaid equipment search panel, service strip, compact category cards, and sales-first product hierarchy.
- Farmer First Marketplace reproduces the warm farmer-led hero, serif headline, embedded equipment search, service proof, photographic asymmetric category mosaic, and approachable cream/green palette.

## Focused review

The header, hero, trust strip, category section, and first sales section were compared at readable size. These contain the critical typography, imagery, spacing, color, icon, and interaction surfaces, so an additional crop was unnecessary.

## Required fidelity surfaces

- Fonts and typography: Editorial and Showroom use the configured geometric display face with reference-matched weights and line breaks; Marketplace uses the reference-like Georgia serif display treatment with Outfit for controls and body copy.
- Spacing and layout rhythm: Header heights, hero proportions, category density, card radii, trust dividers, and above-the-fold section sequencing track the three source designs.
- Colors and visual tokens: Each theme uses distinct admin-selected tokens—bright ivory/green Editorial, dark forest/yellow Showroom, and warm cream/green Marketplace.
- Image quality and asset fidelity: Editorial and Marketplace use newly generated, source-matched hero photography. Showroom uses its existing generated machinery asset. Visible above-the-fold images load successfully.
- Copy and content: Theme headlines, helper copy, CTAs, and trust claims match the selected directions. Category names and counts intentionally use the live catalog rather than fictional categories from the concept art.

## Comparison history

1. Initial pass used one shared page structure with color-only theme changes, creating P1 drift from all three generated references.
2. Added the reference-shaped desktop header, theme-specific title treatments, hero proof/search experiences, Showroom search panel, Editorial category rail, and Marketplace photographic mosaic.
3. Editorial hero photography and category density still differed. Replaced the hero with a source-matched tractor asset, tightened the category rail, and exposed the first sales section in the desktop viewport.
4. Marketplace farmer crop and identity differed. Replaced it with a source-matched older farmer, turban, field, and transplanter hero asset.
5. Final browser pass found no horizontal overflow, no visible broken images, and no console errors across all three desktop themes. All 12 live categories remain available. Mobile checks passed at 390 px for all themes.

## Residual P3 polish

- The live logo artwork and real product/category names differ from some fictional labels inside the generated concepts; production brand and catalog truth were preserved intentionally.
- Exact photography varies slightly because the source concepts were generated composites, while the implementation uses separate responsive assets.

final result: passed
