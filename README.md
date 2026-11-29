# oauth-relay

Static pages for a personal social media manager that runs on its owner's own computer:

- `tiktok/`, `instagram/`, `facebook/`: sign-in return pages. TikTok and others only redirect to a fixed https address, so these pages pass the one-time sign-in code on to the app at `http://localhost:3000`. They store nothing and load nothing else.
- `privacy.html`, `terms.html`: the privacy policy and terms the developer portals ask for.

Source of truth: `relay/` in the private `social-media-manager` repository.
