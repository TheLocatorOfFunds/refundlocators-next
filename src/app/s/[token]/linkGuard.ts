// One rule for every /s/[token] surface (page, metadata, preview image).
//
// A token that fails TOKEN_RE never reaches the database: the page answers a
// plain 404, and so does the preview image. An expired link shows no name and
// no dollar figure on any surface. Keep page.tsx and opengraph-image.tsx on
// these two helpers so they can never drift apart again (2026-12-03: the image
// route had neither check and served name + amount for refused and expired
// tokens).

// Same alphabet the page has used since b68d91b (2026-08-25): base58-style,
// no 0 / O / I / l, 4 to 12 characters.
export const TOKEN_RE = /^[1-9A-HJ-NP-Za-km-z]{4,12}$/;

export const isTokenShape = (token: string | undefined | null): boolean =>
  typeof token === 'string' && TOKEN_RE.test(token);

// Same test the page uses: expired when expires_at is before now. A missing or
// unreadable expires_at counts as expired (fail closed).
export const isExpired = (expiresAt: string | null | undefined, now: Date = new Date()): boolean => {
  if (!expiresAt) return true;
  const t = new Date(expiresAt).getTime();
  return Number.isNaN(t) || t < now.getTime();
};

// The dollar figure any /s surface may print (title, preview text, image).
// Rule (CEO-Mini 12-03): a homeowner page or its preview shows a figure only
// when it is court-quoted in ATLAS and fresh; otherwise no figure, and "The
// Clerk of Courts is holding $X" never appears on an estimate.
// personalized_links carries only estimated_surplus_low/high (estimates, with
// no court basis or read date), so today this is always null and copyFor()
// falls back to its no-amount wording. When the link row gains an ATLAS
// court-quoted figure + read date, decide it here and only here.
export const publicFigure = (link: unknown): string | null => {
  void link;
  return null;
};
