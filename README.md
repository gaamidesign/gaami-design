# Gaami Design Studio

## Run locally

Install Node.js 20 or newer. Run `npm install` and then `npm run dev`. Open http://localhost:3000.

## Deploy to a domain

1. Deploy this repository to a Next.js-compatible host, such as Vercel, or use a Node.js host with `npm install`, `npm run build` and `npm run start`.
2. Set `SITE_URL` in the host's build environment to the full public origin, such as `https://your-domain.example`, without a path. Rebuild after changing it. This enables canonical URLs and the sitemap.
3. Add your domain in the hosting dashboard and follow its DNS instructions at your domain registrar. Wait for the host to issue its HTTPS certificate, then check the public URL and preferred domain redirect.
4. Test the enquiry form on the public site. It currently prepares an email draft for the visitor to send through their email app. A server-side submission service is needed for direct delivery from the website.

The dependency-free preview is for local review only. Production builds require Next.js dependencies.

After building, run `npm run check:rendered` to check generated pages and internal links. Run `npm run check:http` to start a temporary production server and check its main routes and contact redirect. Set `TEST_PORT` if port 3217 is in use.

The primary application uses Next.js, TypeScript and CSS. If Next.js cannot be installed, `npm run dev` starts a dependency-free Node preview with the same visual direction and core interactions. The preview is intended for local review. Install dependencies for the Next.js application and run `npm run build` before deployment.

## Content and assets

- `lib/content.ts` contains service descriptions, the spatial design method and FAQs.
- `components/StudioHome.tsx` contains the homepage and shared navigation.
- `app/[...slug]/page.tsx` contains supporting pages.
- `app/globals.css` contains shared styling and responsive layouts.
- `public/images` contains concept illustrations and a vector interpretation of the supplied logo. `generate-concepts.cjs` regenerates the illustrations.
- `server.cjs` and `public/client.js` provide the dependency-free preview.

The concepts are illustrations, not completed Gaami projects. Replace them with approved photographs and add real project records when available. Confirm the service descriptions, G5 workflow, contact details, and privacy wording before publication.

## Enquiries

The form validates fields and prepares a copyable draft locally. It does not send data. Connect an approved submission service and confirm the studio's phone, WhatsApp and email before enabling delivery or direct contact links. Consultation requests currently use the enquiry form.

## Publication

Add original project photographs and descriptions, approved testimonials and verified contact details. An office map should be enabled only after an address is confirmed. Review the privacy policy before collecting enquiries.

## Temporary photography and motion

The homepage uses a four-image cinematic carousel, smooth section reveals, image hover transitions and reduced-motion support. Temporary photos are in `public/photos`. They are visual references and are not presented as completed Gaami projects.

To replace them, place your approved photographs in `public/photos` using the same filenames. The hero selection is in `components/HeroCarousel.tsx`, service image assignments are in `lib/content.ts`, and gallery labels are in `lib/inspiration.ts`. Add genuine project records to `lib/projects.json` to replace portfolio references with real projects.

Photography source links are recorded in `PHOTO-CREDITS.md`. Fonts are locally hosted Cormorant Garamond and Manrope.
