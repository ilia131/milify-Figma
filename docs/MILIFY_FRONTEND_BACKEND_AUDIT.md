# Milify: Figma Route Replacement and Frontend/Backend Audit

Audit date: 2026-11-27
Scope: repository source inspection. No live API credentials or production environment were used. No Django files, models, migrations, or API contracts were changed.

## Summary

- The project contains **47 Figma frame routes** under `/design/[frame]`.
- The current route rewrite system maps selected legacy URLs to those frames in `frontend/features/figma/routes.ts` and `frontend/next.config.ts`.
- Frames are generated from local Figma JSON layers. Their screen copy, product details, counts, prices, listener metrics, order statuses, and similar content are currently embedded design/sample content. These are not backend responses.
- Existing Next.js pages and RTK Query services already implement real integrations for songs, artists, playlists, likes, notifications, profile, subscriptions, beats, producers, and recommendations. Rewriting those routes to static Figma frame data without wiring their controls and values to those services would remove working behavior. That remains a required integration step.
- This pass removed known incorrect route aliases that conflated different workflows (fresh tracks with recently played, liked-song add flow with a playlist, discography album listing with one album detail, beat selling/purchases with artist merch/orders, beat catalog with genres, and subscription trackpacks with moods).
- Backend audit found no model/API/consumer implementation for artist merchandise, scheduled live concerts/streaming, shared two-user listening sessions, or per-song audio quality variants.

## Figma frame routes

All 47 frames are directly viewable at `/design/<slug>`:

`shorts`, `register`, `top-charts`, `library`, `onboarding`, `login`, `otp`, `checkout`, `cart`, `live`, `subscription`, `store`, `shorts-player`, `artist`, `artist-tracks`, `header-notifications`, `explore`, `security-logs`, `now-playing`, `artist-shorts`, `recently-played`, `categories`, `categories-alt`, `moods`, `notifications`, `profile`, `security`, `account-menu`, `stream-quality`, `trends`, `premium`, `popular-artists`, `devices`, `product`, `invoices`, `home`, `album`, `orders`, `artist-about`, `playlist`, `notification-settings`, `fan-club`, `now-playing-mobile-overlay`, `explore-mobile`, `home-mobile`, `now-playing-mobile-lyrics`, `shorts-mobile`.

## Legacy routes currently rewritten

The following source aliases are in `currentPageDesigns`. Pattern routes use path parameters:

| Legacy route | Frame |
| --- | --- |
| `/`, `/home`, `/browse` | `home` |
| `/explore` | `explore` |
| `/browse/music`, `/search/genre/:genrename` | `categories` |
| `/shorts` | `shorts` |
| `/shorts/:uuid` | `shorts-player` |
| `/library` | `library` |
| `/library/playlist/:unique_id` | `playlist` |
| `/trending` | `trends` |
| `/top-charts` | `top-charts` |
| `/recently-played` | `recently-played` |
| `/auth/login` | `login` |
| `/auth/register` | `register` |
| `/auth/otp` | `otp` |
| `/auth/favorite-artist` | `onboarding` |
| `/notifications` | `notifications` |
| `/profile`, `/settings/edit-profile` | `profile` |
| `/settings` | `account-menu` |
| `/settings/change-password` | `security` |
| `/artist/discography/:artistname`, `/artist/:artistname` | `artist` |
| `/artist/discography/:artistname/songs` | `artist-tracks` |
| `/album/:artistname/:album_name`, `/popular-albums/:artist/:albums` | `album` |
| `/track/:unique_id` | `now-playing` |
| `/store` | `store` |
| `/live` | `live` |
| `/subscription` | `subscription` |
| `/cart` | `cart` |
| `/checkout` | `checkout` |

Routes with distinct workflows are intentionally left on their original page: `/search`, `/freshtrack`, `/browse/albums` (beat catalog), `/browse/trackpacks` (subscription plans), liked-song management routes, artist album listing, producer selling, and beat purchases. Their nearest Figma frame is not a behavior-equivalent replacement yet.

## Capability parity matrix

| Capability | Django model/API found | Existing frontend/API found | Figma route | Current status |
| --- | --- | --- | --- | --- |
| Songs and playback | `Songs`, `SongListen`; player/detail/listen/skip endpoints | `artistApislice`, `songApiSlice`, player components | `now-playing`, `album`, `playlist` | Backend and legacy frontend integration exist; Figma controls/content are not bound to returned songs |
| Explore/search | global search, genre browse, recommendations, big artists, fresh/trending endpoints | search, genre, artist and recommendation RTK services/hooks | `explore`, `categories`, `moods` | APIs and partial legacy UI exist; Figma Explore is sample content and not connected |
| Artists/follows | `Artist`, `FollowArtist`, favorites, followers, artist songs/albums, subscriptions | artist/follow/content services and legacy pages | `artist`, `popular-artists`, `artist-about`, `artist-tracks`, `fan-club` | Core artist/follow functions exist in legacy UI; Figma surfaces are not integrated |
| Library/playlists/likes | `Playlist`, `PlaylistTrack`, `LikedSong`, favorites and play history endpoints | playlist/liked/favorites RTK services and pages | `library`, `playlist`, `recently-played` | Real integrations exist in legacy routes; current Figma data is not live |
| Authentication/profile | JWT endpoints, profile and password endpoints | auth/profile RTK services and forms | `login`, `register`, `otp`, `onboarding`, `profile`, `security` | Auth/profile implementations exist in legacy pages; Figma interaction replacement must preserve their mutations and validation |
| Notifications | `UserNotification`, push subscription; CRUD/read endpoints | `notificationsApi` plus notifications page | `notifications`, `header-notifications`, `notification-settings` | Read/mark/delete/push integrations exist in legacy UI; Figma screens are not bound to them |
| Subscriptions/payments | plans, subscriptions, wallet, transactions, artist subscriptions, payments and revenue models | subscription API services and purchase pages | `subscription`, `premium`, `checkout`, `invoices` | Plan/purchase APIs exist; card checkout/invoices shown in Figma need per-action parity review and are not considered integrated |
| Producer beats | `ProducerProfile`, `Beat`, `BeatLicense`, `BeatPurchase`; list/detail/buy/download/stream endpoints | producer RTK service and marketplace pages | `store`, `product`, `orders` | Working beat workflow exists separately; it is not artist merchandise and should remain separate |
| Advertising | advertiser/campaign/ad/impression/click models and endpoints | `adsApiSlice` | no obvious dedicated frame | Backend and partial frontend service; page coverage requires separate admin/product review |
| Analytics/admin/SEO | analytics and SEO models/endpoints; admin endpoints across users/artists/songs/playlists/subscriptions/ads | `frontend/features/admin` and admin RTK services | no admin-dashboard frame among 47 | Admin capability exists in code; no matching frame in this Figma set |

## Special feature findings

### Artist accessories / artist store

No `ArtistAccessory` or equivalent merch/product model was found. `Beat` and `BeatLicense` represent downloadable producer audio products and do not model merchandise stock, product variants, shipping, or artist-owned merch. No artist merchandise endpoints were found. `store`, `product`, and `orders` Figma frames are presentation only for this domain. Do not claim artist merch is functional until a dedicated catalog/order model and permissions/API exist.

### Live concert streaming

No `LiveConcert` model, event schedule/status API, viewer-count service, streaming resource, WebSocket consumer, or WebRTC/video ingest infrastructure was found. The `live` screen is a design frame only. Actual streaming requires an ingest/distribution provider or managed WebRTC/HLS infrastructure, access policy, event lifecycle APIs, and monitoring.

### Two-person listening

`SongListen.session_id` and song interaction session IDs track analytics/recommendation sessions; they do not represent shared sessions between two users. No invitation, shared queue/state, synchronization protocol, WebSocket consumer, or reconnect handling exists. Not implemented.

### Audio quality

`Songs.track` is a single file field. No per-track rendition model, codec/bitrate metadata, signed rendition URL API, or subscription-aware rendition permission was found. `stream-quality` is a settings design only. A selector cannot change source or preserve playback position until the backend supplies renditions and the player supports switching.

### Explore

Existing reusable backend endpoints include global search, genre browse, artist cards, fresh tracks, trending tracks, popular albums, and recommendations (`/api/search/`, `/api/genres/browse/`, `/api/big-card-artists/`, `/api/fresh-tracks/`, `/api/trending/`, `/api/albums/popular/`, `/api/recommendations/for-you/`). Related RTK services exist. Figma Explore currently does not consume these results; connecting the screen while preserving its visual composition is outstanding.

## Files changed in this pass

- `frontend/features/figma/routes.ts`: removed known semantically incorrect aliases so distinct API-driven workflows keep their existing routes.

Previously uncommitted responsive typography work remains in the working tree and is not part of the backend audit: `DesignLayer.tsx`, `DesignViewport.tsx`, `scene.css`, and QA artifacts under `docs/figma-screenshots/qa/`.

## Remaining work / limitations

1. Replace each API-backed legacy page with a Figma-composed React page that consumes its existing RTK hooks and preserves the old mutations, validation, loading/error/empty states, player actions, and permissions.
2. Prioritize Explore data wiring, library/likes/playlists, artist/album/song detail, profile/auth, notifications, and subscriptions before marking their Figma aliases complete.
3. Add merch, concert/streaming, shared-listening, and audio-rendition capabilities only after domain/API/infrastructure design and tests; no backend modifications were made in this frontend pass.
4. No live API integration test was possible from source inspection alone. No backend test or migration was run because backend files were not changed.

## Verification in this pass

- `npm run build`: passed; Next production build completed and its TypeScript phase passed.
- `npm test -- --runInBand`: passed (4 suites, 6 tests). Jest reports a pre-existing duplicate `spotify` package-name collision caused by `.next/standalone/package.json`.
- `npm run lint`: exited successfully with 0 errors and 65 warnings (mostly unused symbols, `<img>` optimization notices, and existing hook-dependency warnings).
- Production route smoke check: all 47 `/design/<slug>` routes and 10 public aliases (`/shorts`, `/shorts/:uuid`, `/top-charts`, `/recently-played`, `/auth/otp`, `/store`, `/live`, `/subscription`, `/cart`, `/checkout`) returned HTTP 200 (57/57). Auth-protected aliases were not testable without a valid session; the existing proxy correctly redirects unauthenticated requests.
- `python manage.py check`: not run successfully; this runtime has no Django package installed (`ModuleNotFoundError: django`). No backend files were modified.

## Architecture required before implementing currently missing domains

These are proposed boundaries, not code that has been added:

- **Artist merch:** `ArtistAccessory` (artist FK, slug, title, description, category, currency/price, publication state), related `AccessoryImage` rows, and an inventory/order model with immutable line-item price snapshots. Public list/detail endpoints should expose only published/in-stock data; artist management endpoints should be scoped to the authenticated artist. This should remain distinct from `Beat` / `BeatLicense`.
- **Concerts:** `LiveConcert` (artist, schedule, status, poster, provider event ID, visibility/entitlement), with event lifecycle validation and audit history. Do not expose provider ingest credentials or a permanent private stream URL to clients. Real playback needs an external ingest/transcoding/CDN provider or managed WebRTC/HLS infrastructure, signed viewer access, and operational monitoring.
- **Shared listening:** `ListeningSession` plus participants and a versioned playback-state record (song, position, paused/playing, sequence number, owner, expiry). Authenticated invite/join/leave endpoints and an authorized WebSocket consumer should broadcast monotonic state updates through a Redis-backed channel layer and handle reconnect snapshots. Existing analytics `session_id` must not be reused as a shared session.
- **Audio renditions:** `SongAudioRendition` (song FK, storage key, codec, bitrate, sample rate, file size, minimum entitlement). A permission-aware endpoint should return only playable renditions or short-lived URLs. The player must seek/preserve the current position and fall back safely if a selected rendition is unavailable.

Before adding these, the Django dependency environment, test database, media storage, Redis/channel layer, and streaming provider need to be available so migrations and permission/integration tests can be run safely.

## Backend app wiring note

`backend/urls.py` currently includes users, artists, music, recently played, song views, recommendations, subscriptions, SEO, ads, music producer, and account permissions. The repository has `analytics` and `ai_agent` apps, but neither is included as an API URLconf there. Their existence as Django apps/models alone does not make them callable APIs.
