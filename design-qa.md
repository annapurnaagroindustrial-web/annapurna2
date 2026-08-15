# Location Landing Page Design QA

- Source visual truth: `C:/Users/octaleads/Documents/Codex/2026-08-05/an/location-source-mobile.png`
- Implementation screenshot: `C:/Users/octaleads/Documents/Codex/2026-08-05/an/bhimavaram-landing-mobile.png`
- Viewport: 390 x 844 CSS pixels
- Source pixels: 390 x 844
- Implementation pixels: 390 x 844
- Density normalization: same browser, viewport and device scale
- State: English, mobile, landing-page hero and primary actions visible

## Full-view comparison evidence

The existing service-area page and the Bhimavaram landing page were captured at the same mobile viewport. Both use the established Annapurna header, green-and-gold palette, rounded cards, typography hierarchy and app-style bottom navigation. The new landing page intentionally adds a stronger conversion hero and location-specific CTA.

The browser security policy blocked loading the two captures into one combined comparison canvas. The individual rendered implementation was visually inspected and its responsive structure, content hierarchy, CTA visibility and horizontal overflow were verified.

## Focused region evidence

The testimonial region was separately inspected at the same mobile viewport. Farmer portraits, Telugu copy, rating stars and compact cards render correctly. The browser session had reduced-motion enabled, so the accessibility fallback displayed a horizontally scrollable row rather than motion.

## Findings

- No broken layout, clipped controls, horizontal document overflow or missing primary content was found.
- Strict side-by-side pixel comparison remains unavailable because the browser blocked the combined comparison URL.

## Comparison history

- Initial route check found the dynamic town route redirecting to `/service-areas`.
- The route parameter was corrected and retested.
- Post-fix evidence confirms the Bhimavaram H1, four products, ten looping testimonial cards, location-prefilled WhatsApp links, canonical URL and City service schema.

## Primary interactions tested

- Dynamic town route rendering
- Product links and product-specific WhatsApp URL generation
- Location-aware primary WhatsApp URLs
- Mobile responsive layout
- Testimonial slider reduced-motion fallback

## Console errors checked

- No page-blocking runtime error was observed during the final route verification.

final result: blocked

Blocker: the required combined source-and-implementation comparison input was rejected by browser security policy. Functional and responsive checks passed.
