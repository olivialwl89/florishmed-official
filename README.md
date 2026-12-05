# FlorishMed China website

Static Astro website for independent, non-clinical healthcare navigation in mainland China.

## Development

- `npm ci`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Deployment

The current production host is **Cloudflare Workers Static Assets** (not Pages). The existing build command is `npm run build`, followed by `npx wrangler deploy`. `wrangler.jsonc` publishes `dist/`. No server adapter, database, or paid dependency is required. The static output also works with Cloudflare Pages using `dist` as the output directory.

V2 work is isolated on `website-v2-optimization`. Production is the `main` branch. Do not change DNS or production environment settings for this update. Custom domains and the www redirect are managed in Cloudflare; they are not changed here.

## Content and routes

Shared branding, navigation, footer, FAQ, guide cards, and city cards live in `src/components`. Services, cities, FAQ, and completed Patient Guide articles are data-driven in `src/data`. The duplicate `src/pages/blog.astro` route was removed; `src/pages/blog/index.astro` serves the same public URL. All six existing article slugs are retained. Home anchors `#services`, `#about`, and `#faq` remain valid.

Old unused insurance-template components and invented partner data are removed because they claimed capabilities and partnerships that do not describe this service. No functioning route depends on them.

## Inquiries

The contact form prepares a `mailto:` draft; the visitor must send it from their own mail client. No form submission server or website database is present. The form makes this explicit and offers a direct email fallback. No sensitive records or identity uploads are requested. Service and city links prefill the matching form fields. No messages are sent by automated checks.

## Editorial and asset notes

- Public-facing copy is English. Medical and access information links to primary government sources and was reviewed on 5 December 2026; provider requirements must still be confirmed individually.
- City guides do not imply onsite service coverage or hospital partnerships.
- The supplied transparent brand logo is preserved. Interface icons and schematic city line art are original code-native SVG. Existing photos have no license provenance in the repository and are not newly presented as approved marketing imagery; retained image files are unused by the redesigned routes. No new stock photos or third-party font requests are introduced.
- Policies describe this implementation and the proposed service scope. Before merging for publication, the owner should confirm policy wording matches actual email handling, service agreements, retention, and business details. No legal compliance certification is claimed.
- The preferred font stack is Inter / Manrope with system fallbacks. No external font tracking is added.

## Checks

`node scripts/verify-site.mjs` after building validates page metadata, internal links and fragments, assets, article bodies, required routes, policy links, sitemap entries, and absence of old placeholders. Browser review should cover desktop and mobile navigation, the keyboard-accessible FAQ, contact form validation and prefill, and horizontal overflow. Preview builds set noindex when Cloudflare supplies a non-main branch name.
