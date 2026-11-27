# Backend API gap analysis

Preliminary source review. Paths are relative to the Django server. API behavior and access rules require runtime verification.

| Screen or feature | Backend evidence | Remaining verification |
|---|---|---|
| Login and registration | JWT create, refresh, and verify routes. Google sign-in and profile completion. Listener router and existing frontend registration mutation. | Run against configured Django and exercise login and registration. |
| SMS verification | No SMS verification route in `users/urls.py`. | Confirm the intended OTP transport and look for any alternate service before proposing endpoints. |
| Shorts | `GET /api/shorts/explore/` and `GET /api/shorts/<uuid>/` are routed. | Validate feed pagination, authorized media URLs and available engagement actions before adding a dedicated route. |
| Recent plays | `/api/recently-played/` is routed and referenced by the frontend song service. | Verify ordering, paging and where to surface the complete history. |
| Player | `/api/player/<uuid>/` and its `listen/` action are routed. | Verify timed lyrics, connected-device control and quality settings separately. |
| Search and music discovery | Global search, genre browse, trending, fresh tracks and album routes exist in `music/urls.py`. | Match each design section to real response fields and ordering. |
| Notifications | Frontend service targets `/api/permissions/notifications/`, mounted under `accounts.urls`. | Check per-user preferences, channel delivery and pagination independently of mark-read interactions. |
| Premium and billing | Plans, current subscription, purchase and artist subscriptions are mounted under `/api/subscriptions/`. | Check whether full payment history and invoice downloads are exposed to listeners. |

Merchandise checkout, shipping, live concerts, session history and artist fan-club workflows still need code and schema review before classifying a new Django model or endpoint.
