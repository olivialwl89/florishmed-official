# V2 implementation and review

Branch: `website-v2-optimization`. Production `main`, DNS, and Cloudflare environment settings are unchanged.

## Implemented

- Eleven-section home page with the supplied positioning, six services, four-step process, city focus, transparent quotation policy, real guides, FAQ, and final inquiry CTA.
- New Services, Cities overview, Shenzhen, Guangzhou, Dongguan, About, FAQ, Privacy Policy, Terms of Service, Medical Disclaimer, and 404 pages.
- Six complete Patient Guide articles at their existing slugs. The duplicate blog route and Spanish template content are removed.
- Shared mobile/desktop navigation, footer, logo, focus states, native details/summary accordions, Inter/Manrope fallback stack, original SVG icons and city illustrations. Existing photo files retained, but not reused without license provenance.
- Per-page titles, descriptions, canonical URLs, Open Graph metadata, basic Organization schema, sitemap and robots.txt. Non-main Cloudflare branch builds emit noindex.
- Existing mail inquiry preserved, with a visible email-draft explanation, required inputs, consent checkbox, explicit unsent status, direct-email fallback, and service/city prefilling. No server, database, new paid dependency, file upload, payment, or test email.
- Old home anchors remain valid. No established route or article slug was renamed, so no additional route redirects are needed. Existing www redirect is unchanged.

## Checks

- Astro production build: 20 HTML pages, no duplicate-route warning.
- `node scripts/verify-site.mjs`: 741 internal links/assets, 19 sitemap routes, six substantive article bodies, three city pages, metadata, image attributes, legacy anchors, policies, form safety, and core AA text pairs.
- Browser: desktop homepage and city-guide layout; 390px mobile homepage, menu navigation, Patient Guide overflow, contact prefill and empty-form validation; FAQ expansion with Enter and visible keyboard focus.
- Final browser pass covers the corrected process-list styles and tinted text colors.

## Decisions for the owner before production release

- The provided brief ends at the city-page emergency-information bullet. All instructions in the supplied file are covered; no unprovided later sections were assumed.
- The repository says Pages in the brief, but actual production uses Workers Static Assets. Existing `wrangler.jsonc` is preserved byte-for-byte.
- Confirm that policy wording matches actual business identity, email handling/retention, and individual service agreements. These pages describe the implementation; they do not certify compliance or invent registration details.
- The website still relies on the visitor to send an email. A direct web submission backend would be a separate implementation choice.
