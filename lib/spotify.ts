// Spotify links pasted in the dashboard: open.spotify.com/<type>/<id> (also /intl-xx/ and /embed/ forms,
// with any ?si= tracking), or a spotify:<type>:<id> URI. Returns the canonical "spotify:<type>:<id>" URI.
const TYPES = ["playlist", "album", "track", "artist", "episode", "show"] as const;
const ID = /^[A-Za-z0-9]{22}$/;

export function spotifyUri(url: string | undefined): string | null {
  if (!url) return null;
  const raw = url.trim();
  let type: string | undefined, id: string | undefined;
  const uri = raw.match(/^spotify:([a-z]+):([A-Za-z0-9]+)$/);
  if (uri) [, type, id] = uri;
  else {
    let u: URL;
    try { u = new URL(raw); } catch { return null; }
    if (u.hostname !== "open.spotify.com") return null;
    const parts = u.pathname.split("/").filter((p) => p && !p.startsWith("intl-") && p !== "embed");
    [type, id] = parts;
  }
  return type && id && (TYPES as readonly string[]).includes(type) && ID.test(id) ? `spotify:${type}:${id}` : null;
}

/** The public page for a Spotify URI (for the "Open in Spotify" link). */
export const spotifyPage = (uri: string) => `https://open.spotify.com/${uri.split(":").slice(1).join("/")}`;

/** The embed player URL for a Spotify URI (used if the Spotify iFrame API can't load). */
export const spotifyEmbed = (uri: string) => `https://open.spotify.com/embed/${uri.split(":").slice(1).join("/")}?utm_source=generator`;
