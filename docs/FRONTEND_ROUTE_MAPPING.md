# Frontend route mapping

The [Figma inventory](FIGMA_PAGE_INVENTORY.md) records all 47 screen frames and candidate existing routes. The mapping below records the changes made so far.

| Existing route | Resulting route | Figma frame | Implementation | API |
|---|---|---|---|---|
| `/auth/login` | `/auth/login` | 1310:14951 | Shared header added. Form and full-page layout pending. | Existing sign-in flow |
| `/auth/register` | `/auth/register` | 1310:12915 | Shared header added. Registration steps and full-page layout pending. | Existing registration and subsequent sign-in |
| `/browse` | `/browse` | 1310:33251, 1313:38472 | Existing route. Redesign pending. | Existing browse integrations |
| `/explore` | `/explore` | 1310:20649, 1313:38019 | Existing route. Redesign pending. | Verify section coverage during implementation |
| No dedicated route identified | Pending | 1310:12349, 1310:18302, 1313:39117 | Desktop and mobile shorts designs. Routing and playback pending. | Explore and detail endpoints present |

The auth header uses flexible horizontal spacing. Rendered responsive verification is pending.
