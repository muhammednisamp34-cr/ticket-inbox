# WHY.md

Short answers. Refer to your own files.

## Part A — what caused each bug

1.  Compact view console error: The server cannot read localStorage, so it rendered "comfortable", but the browser rendered the saved "compact". This caused a hydration mismatch. I fixed it with useSyncExternalStore in TicketTable.tsx.
2. Quick search showing older results:
3. Older requests could finish after newer ones and overwrite the results. I cancel the previous request with AbortController.
4. Search results were cached by search word and shared between users. I removed the cache and use the logged-in user's token.
5. The token used NEXT_PUBLIC_, so the browser could see it. I removed it and use httpOnly cookies. The badge now goes through a route handler.
## Questions

1. Which components use `'use client'`, and why can't each run on the server?
2. Where do refreshed tokens get written to cookies, and why there?
3. Three requests get `token_expired` at the same moment. What does your code do, step by step?
4. What didn't you finish, and what would you do next?
