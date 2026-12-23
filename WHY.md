# WHY.md

Short answers. Refer to your own files.

## Part A — what caused each bug

1.  Compact view console error: The server cannot read localStorage, so it rendered "comfortable", but the browser rendered the saved "compact". This caused a hydration mismatch. I fixed it with useSyncExternalStore in TicketTable.tsx.
2. Quick search showing older results:
3. Older requests could finish after newer ones and overwrite the results. I cancel the previous request with AbortController.
4. The ticket list was cached for hours and was not cleared after a status change. I removed the cache and refresh the page after the update.
5. API token / sidebar badge: The badge showed "–" because the browser called the external API directly and CORS blocked it. I added app/api/inbox-count/route.ts so my server makes the call. The token still uses NEXT_PUBLIC_, so it is visible to the browser. I will fix this with login.
## Questions

1. Which components use `'use client'`, and why can't each run on the server?
2. Where do refreshed tokens get written to cookies, and why there?
3. Three requests get `token_expired` at the same moment. What does your code do, step by step?
4. What didn't you finish, and what would you do next?
