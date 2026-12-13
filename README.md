# ReDown website

[Live website](https://redown.online/) · [Support issues](https://github.com/thanks-cohn/redown-website/issues) · [Email support](mailto:support@redown.online)

Public website for the Google Drive and local-saving edition of ReDown. This repository does not contain the extension source.

## Organization

| Location | Purpose |
| --- | --- |
| [index.html](index.html) | Homepage |
| [privacy.html](privacy.html), [terms.html](terms.html) | Public policies |
| [support.html](support.html), [review.html](review.html), [features.html](features.html) | Support, review and features |
| [assets/css/](assets/css/) | Active home, documents and shared styles |
| [assets/js/](assets/js/) | Active navigation script |
| [assets/artwork/](assets/artwork/) | Original Cluddy artwork and ReDown logos; upload here |
| [archive/](archive/) | Previous design assets, not used by current pages |
| redown-icon.png | Stable public app icon URL |
| _headers, _redirects, robots.txt, sitemap.xml, .well-known/ | Hosting, public URL compatibility and verification |

[Upload artwork](https://github.com/thanks-cohn/redown-website/upload/main/assets/artwork). Preserve originals. Select artwork before placing it on the public pages.

## Deployment

Static hosting, main branch, repository root, no build command. Keep the existing HTML URLs, verification files and security headers intact. Legacy asset URLs redirect to their new locations so older cached HTML can still load. Avoid editing archived assets for current design work.

## Google branding

ReDown helps creators save their own work and authorized materials. Its Google Drive edition requests `drive.file`. Keep the public app name, icon, homepage and privacy URL aligned with the OAuth configuration. Contact: support@redown.online. Website publication is not a claim of Google approval.

For sensitive questions, use email rather than a public issue. Never publish access tokens, private documents or unredacted diagnostics.
