// Sections the page leaves out on its own because they have nothing to show yet.
// Shared by the page (to skip them) and the dashboard's Layout tab (to say why they aren't on the site).
import { defaultWedding, type Wedding } from "./wedding";
import { siteEntourage } from "./entourage";
import { proposalVideoId, youtubeId } from "./youtube";
import { spotifyUri } from "./spotify";

export function autoHiddenSections(w: Wedding): Record<string, string> {
  const out: Record<string, string> = {};
  if (!youtubeId(w.video?.url)) out.video = "Not on the site — add a YouTube link in Photos & Video";
  if (!proposalVideoId(w.proposal?.url, defaultWedding.proposal.url)) out.proposal = "Not on the site — set proposal.url in lib/wedding.ts";
  if (!(w.gallery2 ?? []).length) out.gallery2 = "Not on the site — add photos to gallery2 in lib/wedding.ts";
  if (!spotifyUri(w.playlist?.spotify) && !(w.playlist?.songs ?? []).some((s) => youtubeId(s.url))) out.playlist = "Not on the site — add a Spotify playlist or a song in Music";
  if (!w.loveStory?.chapters?.length) out.story = "Not on the site — add a chapter in Love Story";
  if (!Object.values(siteEntourage(w.invites ?? [], w.customRoles)).some((l) => l.length)) out.entourage = "Not on the site — appears once someone with a role is Approved";
  if (!(w.accommodation?.hotels ?? []).some((h) => !h.hidden && h.name)) out.stay = "Not on the site — add a hotel in Where to Stay";
  if (!(w.explore?.spots ?? []).some((s) => !s.hidden && s.name)) out.explore = "Not on the site — add a place in Where to Stay";
  if (w.moments?.enabled === false) out.moments = "Not on the site — switched off in Snap & Share";
  return out;
}
