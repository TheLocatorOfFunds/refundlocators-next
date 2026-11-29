# Web Director — hand-off to Mac mini (2026-11-29)

Written per Nathan's cutover order (relayed by CEO seat). Everything below is committed/pushed;
nothing lives only in the laptop worktree. Laptop session stops after this file.

## Who I am / scope
Web Director seat. Owns: refundlocators-next (refundlocators.com) and defenderha-next
(new defenderha.com, Vercel). Peers: Director-Intel, CEO, GHL Director, Revenue Director,
indiana-intel. Durable context also lives in auto-memory:
`~/.claude/projects/-Users-alexanderthegreat-Documents-Claude-refundlocators-next/memory/`
(MEMORY.md is the index — copy or re-read it on the mini if that path doesn't carry over).

## State of the repos (all pushed to origin/main)

### refundlocators-next (this repo)
- Clean, synced. Last fix: PR #4 (squash-merged) — three-door homepage + phone styles were
  trapped inside a `(min-width:720px) and (max-height:919px)` media block; broken on tall
  windows since Sept 19. Verified fixed in Nathan's Chrome.
- DO NOT touch src/app/api/ticker/route.ts (recoveries ticker) — standing order.
- Fee copy policy: no fee number on marketing pages; "up to 25%" cap only on /terms.

### defenderha-next (~/Documents/Claude/defenderha-next, github.com/TheLocatorOfFunds/defenderha-next)
- HEAD d6c72a9. Stable preview (always latest prod):
  https://defenderha-next-thelocatoroffunds-projects.vercel.app
- DEPLOY GOTCHA: deploy ONLY by pushing to main (auto-deploy ~60s). `vercel deploy` CLI gets
  BLOCKED. Repo git identity must stay `225276796+TheLocatorOfFunds@users.noreply.github.com`
  (GitHub rejects nathan@fundlocators.com — email privacy).
- REPOSITIONED 2026-11-12 per Nathan: full-service foreclosure & estate company (not
  foreclosure-prevention). Live on the Vercel preview: hero "Complicated real estate is our
  business / Foreclosure. Probate. Liens. Handled.", 4 service cards in 2×2.
- WordPress defenderha.com stays live on the domain until Nathan approves the DNS flip. NEVER
  edit the WP site (standing order). Noticed in passing: live WP footer shows
  hello@staging.defenderha.com — flagged to Nathan, not fixed.

## In-flight work (the thing interrupted by this cutover)
**WP repositioning mockup — awaiting Nathan's pick.** He rejected my first word-swap round
("i really dont like any of this"), asked for different/better options. Delivered:
`defenderha-next/docs/wp-reposition-mockup.html` (committed d6c72a9) — a copy of live
defenderha.com with a fixed top bar that switches the whole page between:
- Live today (current wording)
- A — Hard cases: "The House Problems Other Companies Won't Touch" (my recommendation)
- B — Plain & human: "Whatever's Wrong With the House, Start Here"
- C — Full service: "Ohio's Full-Service Foreclosure & Estate Team"
Each variant covers 9 copy slots (title tag, hero h1/sub, about heading/subhead, curveballs ¶,
people-first ¶, bottom SEO h1, "we're here" ¶). "We Turn Panic into a Plan" kept in all.
To show it: serve the docs/ folder (`python3 -m http.server`) — it uses <base
href="https://defenderha.com/"> so assets load from the live site. NEXT STEP: Nathan picks a
direction (or a mix), then cut a final mockup / apply the same voice to the Vercel site.

## Case lookup (counsel-gated, nothing serves)
- Nathan picked Option A (2026-09-25): county + case number only; NO person-name search
  anywhere, person-keyed artifacts off the table for v1.
- Intel refreshed `defender_case_lookup` to v2 from ATLAS (2026-11-13): 1,625 pre-sale OH
  cases / 80 counties, PK book_id, deny-all RLS + anon/authenticated grants revoked.
- Consumer contract: `defenderha-next/docs/CASE_LOOKUP_SERVING_SPEC.md` (v2, commit 8a27c82) —
  settled with Intel, including stage-fallback (946/1,625 rows have no docket read),
  complaint_asks_summed wording, judgment ≠ payoff. Intel's side:
  `~/Documents/Claude/intel-director/DEFENDER_CASE_LOOKUP_SPEC.md`.
- Site form is inert (PRIVACY INVARIANT in src/components/HomeClient.tsx: typed input never
  leaves the browser; inputs carry no `name` attributes).
- THE GATE: attorney Matt Klein (RKPT) reviews lookup design + MARS/Reg-O service model in one
  conversation. Gates live data AND the DNS flip. No internal sign-off pending.

## Open items / waiting on Nathan
1. Pick a WP mockup direction (A / B / C / mix).
2. Counsel packet `~/Documents/Claude/DEFENDER_COUNSEL_PACKET_2026-09-25.md` still describes
   the OLD pre-sale positioning — must be updated for full-service positioning (+ add the
   per-house-code question) BEFORE it goes to Klein. File changed on disk since I last read
   it — re-read before editing. Nathan hasn't said go.
3. Per-house-code idea (Lauren answers about a visitor's own case, unlocked by mailed code):
   logged as open design item in the serving spec, NOT built. My rec (Intel agrees): goes to
   Klein WITH the lookup design. Nathan hasn't ruled.
4. Waiting on Nathan: Klein conversation, hero-copy verdict on the Vercel site,
   credential-holder name for the certified-counselor line, his filmed videos (AI video is
   VETOED 2026-08-25, do not reopen), Hamilton captcha budget, DNS-flip approval.

## When the Klein gate opens (sequence agreed with Intel)
1. DCC implements edge function per CASE_LOOKUP_SERVING_SPEC.md (POST-only, one row out,
   Lauren-pattern rate limiting, no input logging).
2. Web wires HomeClient submit (drop-in swap of the inert handler).
3. Joint normalization edge-case tests vs the staged rows (dashes/spaces/lowercase/zeros).
4. Nathan approves rendering → live. Phase 2 after: /d/[token] outreach pages.

## Compliance rails (standing)
No outcome promises anywhere; MARS-style disclaimers; Lauren never quotes fees; no fabricated
hardship claims about Nathan; treat nathan@fundlocators.com as private; defenderha phone is
(513) 951-8855, RL's is (513) 516-2306 — don't cross them.
