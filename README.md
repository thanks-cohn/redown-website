# ReDown public website

Official website: https://redown.online/

Public documentation and support: https://github.com/thanks-cohn/ReDown-Extension

This repository contains the static public website only. The proprietary browser extension is not distributed here or in the public documentation repository. Provide required review packages privately through the official submission process.

## Public pages

- Home: product identity and user-directed purpose
- Features: Google Drive, OneDrive, Dropbox, Cloudflare R2 and Local; the first three share one mainstream feature panel
- Privacy Policy: data handling, permissions, retention, deletion and Limited Use
- Terms: responsible use
- Support: assistance and public documentation repository
- Reviewer information: concise product and consent walkthrough

## Deployment

Cloudflare Pages, main branch, root output, no build command. Keep the Microsoft identity association file and existing security headers intact.

## Release submission checklist (not a claim of approval)

- Confirm public HTTPS homepage and privacy URL, accessible without login.
- Match app name/logo/domain in Google Auth Platform, confirm authorized domains and Search Console ownership, publish a monitored support email and developer contact, confirm actual OAuth client and exact scopes.
- Retain least-privilege Drive access; verify app-authorized files and actual release behavior before submission. Do not broaden the scope for convenience.
- Confirm Microsoft publisher domain, association file and organizational verification eligibility, plus exact delegated permissions and redirect configuration.
- Confirm Chrome Web Store single-purpose description, exact permission justification (including broad HTTP/HTTPS source access, webNavigation, optional native messaging and any page scripts), privacy dashboard disclosures, actual handling/storage/retention and deletion, Limited Use and MV3 package policy. Provide actual reviewed screenshots, extension package, review instructions and real consent/save/revoke demonstration where requested.
- Confirm operational functionality with the installed candidate. Remove unsupported or inaccurate claims. No credentials, private code or customer data in public documentation.

Official requirements: https://support.google.com/cloud/answer/13464321 ; https://developers.google.com/workspace/drive/api/guides/api-specific-auth ; https://developer.chrome.com/docs/webstore/program-policies ; https://developer.chrome.com/docs/webstore/cws-dashboard-privacy ; https://learn.microsoft.com/en-us/entra/identity-platform/publisher-verification-overview .

Website changes do not grant approval. No verified domain, email, publisher badge, actual reviewer recording or submission is asserted by this documentation.

## Deployment consistency
The new homepage had been served with stale CSS in an owner screenshot. Use a new immutable stylesheet/script filename when modifying layout and markup together. Preserve older asset filenames for cached HTML. Explicit SVG width/height bounds protect against unstyled oversized artwork. Verify exact public CSS/HTML revision and real desktop/mobile rendering before acceptance.

## Artwork
Water Lilies (Art Institute of Chicago artwork 16568) and Trompe-l'Oeil Still Life with a Flower Garland and a Curtain (artwork 66042) are marked is_public_domain=true in the museum API. The page uses sized museum IIIF image URLs, with no-referrer and attribution links. Only the museum host is added to img-src; scripts remain self-only. Images are remotely hosted, not self-hosted, and the privacy policy discloses the request. The document tile is a local original illustration. Actual image decoding and live responsive layout require browser verification.

## Cloudflare feature catalog
67 customer-facing capabilities in seven sections, scoped to the Cloudflare tab. Source-reviewed against current development product controls, typed API and Campaign 007 controlled evidence. No source code, internal links or operational implementation details are published. Explicit caveats for public URLs (bucket-level public access, domain association vs anonymous reachability), provider fees, permission gates, development status and unsupported private remote sources. Installed/live acceptance remains open. Other provider tabs unchanged. New versioned stylesheet applies to Features page only.

## Consolidated Features navigation
Three tabs; mainstream shared capabilities appear once with distinct provider authorization notes. Old provider hash links select Mainstream and scroll to the provider. Cloudflare's seven section anchor links retain the Cloudflare tab instead of resetting it. All 67 Cloudflare entries unchanged. Feature stylesheet and script versioned together. Browser and deployment acceptance remain open.

## Direct provider tabs
Five named tabs are visible to customers and reviewers. Google Drive, OneDrive and Dropbox each select the same consolidated mainstream panel, with the clicked provider indicated as active; direct provider hash links remain valid. Cloudflare and Local retain independent panels. Existing #mainstream links resolve to Google Drive; Cloudflare subsection hashes remain in the Cloudflare panel. No duplicated features or change to permissions copy. Static inspection only; browser acceptance open.

## Provider-specific introductions
Google Drive, OneDrive and Dropbox retain direct top tabs and hash links. Each selects its own title and purpose/authorization paragraph above one unchanged shared feature catalog. Without JavaScript, all three introductions and feature sections remain readable. Cloudflare and Local remain unchanged. Versioned Features CSS and navigation script updated together; installed browser rendering and deployment remain to be checked.

## Features visual finish
Scoped graphite editorial finish for Features only; five named tabs, individual provider introductions and identical shared workflows, seven R2 groups and all 67 entries preserved. Versioned stylesheet, bounded typography and responsive 5/3/2-column tab layout; R2 catalog changes to a section-led editorial grid. No new images, dependencies, policy changes or JavaScript changes. Browser rendering and live deployment not verified.

## Straight2Cloud and Click2Local
First Features tab and homepage emphasis. Local operation on fresh setup requires no cloud sign-in. Basic providers prepare/reuse ReDown Folder; first eligible verified destination can establish an untouched screenshot default. Eligible folder-unavailable saves may use same-provider General Cloud. Distinguish browser-assisted saves from supported Cloudflare True Remote transport. Source reviewed; installed end-to-end and deployment acceptance remain open. No extension code or permission changes. All 67 R2 capabilities retained.

## True Remote presentation
A dedicated True Remote tab immediately after Straight2Cloud, plus homepage callout. Explains the direct source-to-R2 transfer and benefits for supported remote web-file saves, without claiming all ReDown operations avoid device use. Explicitly distinguishes screenshots, local uploads, previews and other browser-assisted paths. Existing 67 Cloudflare entries and provider introductions preserved. No extension changes. Versioned CSS and unchanged generic tab controller. Live deployment and rendering remain unverified.

## Top navigation
Straight2Cloud and True Remote are direct first-level header links on all six public pages. Their existing feature panels and all provider content remain unchanged. Versioned CSS adds responsive header handling. Browser and deployment acceptance not verified.

## Site-wide premium finish
Shared additive stylesheet across six public pages, with consistent graphite palette, typography, navigation, readable legal/support pages, restrained brand accents and responsive spacing. Existing page-specific styles, all content, provider tabs, product navigation, artwork and permission disclosures preserved. No published price, payment flow, endorsements, urgency claims or new dependencies. Source-only validation; deployed browser rendering remains unverified.

## Consistent feature landing anchor
All seven feature tabs, direct provider links and product header links on Features align to #feature-start with an 18px gap below the measured sticky header. R2 subsection links align to their own section instead. Tab clicks use pushState, and hash navigation restores the selected panel. True Remote hero now uses the same heading and three-box route layout as Straight2Cloud. Existing provider content unchanged. Source checks only; browser rendering and deployed scroll position not verified.
