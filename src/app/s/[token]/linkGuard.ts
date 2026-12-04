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
