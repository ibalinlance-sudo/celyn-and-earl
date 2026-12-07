"use client";
// Dashboard tabs for the added sections: Welcome & Countdown, Notes & FAQ, Moments & Fun Facts.
import { defaultWedding, type Wedding } from "@/lib/wedding";
import { Area, Card, Grid, ObjectList, PhotoGrid, PhotoPicker, Section, StringList, Text } from "./fields";

type Up = (fn: (d: Wedding) => void) => void;
type P = { c: Wedding; up: Up; connected: boolean };

/** Welcome note + Countdown. */
export function WelcomeEditor({ c, up, connected }: P) {
  const w = { ...defaultWedding.welcome, ...c.welcome };
  const setW = (patch: Partial<typeof w>) => up((d) => { d.welcome = { ...defaultWedding.welcome, ...d.welcome, ...patch }; });
  const cd = { ...defaultWedding.countdown, ...c.countdown };
  const setCd = (patch: Partial<typeof cd>) => up((d) => { d.countdown = { ...defaultWedding.countdown, ...d.countdown, ...patch }; });
  return (
    <Section id="welcome" title="Welcome & Countdown" desc="The welcome letter right after the top of the page, and the countdown card.">
      <Card title="Welcome note">
        <Grid>
          <Text label="Small heading" value={w.eyebrow} onChange={(v) => setW({ eyebrow: v })} />
          <Text label="Title" value={w.title} onChange={(v) => setW({ title: v })} />
        </Grid>
        <StringList label="Paragraphs" multiline items={w.lines} onChange={(v) => setW({ lines: v })} addLabel="Add paragraph" />
        <Text label="Signature" value={w.signoff} onChange={(v) => setW({ signoff: v })} hint="e.g. With love, Earl & Celyn. Leave empty to hide it." />
        <Grid>
          <PhotoPicker label="Main photo (arch)" value={w.image} enabled={connected} maxEdge={1600} prefer="portrait"
            onChange={(v) => setW({ image: v })} hint="A portrait photo works best." />
          <PhotoPicker label="Small tilted photo" value={w.image2 ?? ""} enabled={connected} maxEdge={1200} prefer="portrait"
            onChange={(v) => setW({ image2: v })} hint="Overlaps the corner of the main photo. Leave empty to hide it." />
        </Grid>
      </Card>
      <Card title="Countdown">
        <Grid>
          <Text label="Small heading" value={cd.eyebrow} onChange={(v) => setCd({ eyebrow: v })} />
          <Text label="Title" value={cd.title} onChange={(v) => setCd({ title: v })} />
        </Grid>
        <Area label="Note under the numbers" value={cd.note} onChange={(v) => setCd({ note: v })} hint="Leave empty to hide it. The date and time come from Couple & Date." />
        <PhotoPicker label="Background photo" value={cd.image ?? ""} enabled={connected} maxEdge={1920} prefer="landscape"
          onChange={(v) => setCd({ image: v })} hint="Shown under a deep green shade. Leave empty for plain green." />
      </Card>
    </Section>
  );
}

/** Special Notes & Restrictions + FAQ. */
export function NotesFaqEditor({ c, up, connected }: P) {
  const n = { ...defaultWedding.notes, ...c.notes };
  const setN = (patch: Partial<typeof n>) => up((d) => { d.notes = { ...defaultWedding.notes, ...d.notes, ...patch }; });
  const f = { ...defaultWedding.faq, ...c.faq };
  const setF = (patch: Partial<typeof f>) => up((d) => { d.faq = { ...defaultWedding.faq, ...d.faq, ...patch }; });
  return (
    <Section id="extras" title="Notes & FAQ" desc="Special Notes & Restrictions (after the attire guide) and the Frequently Asked Questions. Each section hides itself when it has no items.">
      <Card title="Special notes & restrictions">
        <Grid>
          <Text label="Small heading" value={n.eyebrow} onChange={(v) => setN({ eyebrow: v })} />
          <Text label="Title" value={n.title} onChange={(v) => setN({ title: v })} />
        </Grid>
        <Grid>
          <PhotoPicker label="Top banner (computer, landscape)" value={n.banner ?? ""} enabled={connected} maxEdge={2000} prefer="landscape"
            onChange={(v) => setN({ banner: v })} hint="Fades into the page under the title, like What to Wear. Leave both empty for no banner." />
          <PhotoPicker label="Top banner (phone, portrait)" value={n.bannerMobile ?? ""} enabled={connected} maxEdge={1400} prefer="portrait"
            onChange={(v) => setN({ bannerMobile: v })} hint="Leave empty to use the landscape one on phones too." />
        </Grid>
        <p className="db-hint">Each card gets an icon from its words (colours, not allowed, seats, attire, time, photos). Notes about what’s not allowed are shown in rose.</p>
        <ObjectList label="Notes" items={n.items} addLabel="Add note" onChange={(v) => setN({ items: v })}
          make={() => ({ title: "", text: "" })} titleOf={(it, i) => it.title || `Note ${i + 1}`} subOf={(it) => it.text.slice(0, 70)}
          fields={[{ key: "title", label: "Title", wide: true }, { key: "text", label: "Text", type: "area", wide: true }]} />
      </Card>
      <Card title="Frequently asked questions">
        <Grid>
          <Text label="Small heading" value={f.eyebrow} onChange={(v) => setF({ eyebrow: v })} />
          <Text label="Title" value={f.title} onChange={(v) => setF({ title: v })} />
        </Grid>
        <ObjectList label="Questions" items={f.items} addLabel="Add question" onChange={(v) => setF({ items: v })}
          make={() => ({ q: "", a: "" })} titleOf={(it, i) => it.q || `Question ${i + 1}`} subOf={(it) => it.a.slice(0, 70)}
          fields={[{ key: "q", label: "Question", wide: true }, { key: "a", label: "Answer", type: "area", wide: true }]} />
        <Text label="Contact named under the questions" value={c.coordinator ?? ""} onChange={(v) => up((d) => { d.coordinator = v; })}
          hint="“Still have a question? Message …”. Leave empty to hide the line." />
      </Card>
    </Section>
  );
}

/** Our Favourite Moments + Fun Facts. */
export function MomentsEditor({ c, up, connected }: P) {
  const fv = { ...defaultWedding.favorites, ...c.favorites };
  const setFv = (patch: Partial<typeof fv>) => up((d) => { d.favorites = { ...defaultWedding.favorites, ...d.favorites, ...patch }; });
  const ff = { ...defaultWedding.funFacts, ...c.funFacts };
  const setFf = (patch: Partial<typeof ff>) => up((d) => { d.funFacts = { ...defaultWedding.funFacts, ...d.funFacts, ...patch }; });
  const rows = [fv.marquee?.[0] ?? [], fv.marquee?.[1] ?? []];
  const setRow = (i: number, v: string[]) => setFv({ marquee: rows.map((r, k) => (k === i ? v : r)) });
  return (
    <Section id="moments" title="Moments & Fun Facts" desc="“Our Favourite Moments” (three photo cards between two drifting rows of photos) and “Fun Facts About Us”.">
      <Card title="Our favourite moments">
        <Grid>
          <Text label="Small heading" value={fv.eyebrow} onChange={(v) => setFv({ eyebrow: v })} />
          <Text label="Title" value={fv.title} onChange={(v) => setFv({ title: v })} />
        </Grid>
        <ObjectList label="Moments" items={fv.items} uploadsEnabled={connected} addLabel="Add moment" onChange={(v) => setFv({ items: v })}
          make={() => ({ title: "", text: "", image: "" })} titleOf={(it, i) => it.title || `Moment ${i + 1}`} subOf={(it) => it.text.slice(0, 70)}
          fields={[{ key: "title", label: "Title" }, { key: "image", label: "Photo", type: "photo" }, { key: "text", label: "Text", type: "area", wide: true }]} />
        <PhotoGrid label="Top row (drifts left)" items={rows[0]} enabled={connected} onChange={(v) => setRow(0, v)}
          hint="Photos that slide slowly across above the cards. Remove them all to hide the row." />
        <PhotoGrid label="Bottom row (drifts right)" items={rows[1]} enabled={connected} onChange={(v) => setRow(1, v)}
          hint="Photos that slide the other way below the cards." />
      </Card>
      <Card title="Fun facts">
        <Grid>
          <Text label="Small heading" value={ff.eyebrow} onChange={(v) => setFf({ eyebrow: v })} />
          <Text label="Title" value={ff.title} onChange={(v) => setFf({ title: v })} />
        </Grid>
        <Grid>
          <PhotoPicker label="Top banner (computer, landscape)" value={ff.banner ?? ""} enabled={connected} maxEdge={2000} prefer="landscape"
            onChange={(v) => setFf({ banner: v })} hint="Fades into the page under the title, like What to Wear. Leave both empty for no banner." />
          <PhotoPicker label="Top banner (phone, portrait)" value={ff.bannerMobile ?? ""} enabled={connected} maxEdge={1400} prefer="portrait"
            onChange={(v) => setFf({ bannerMobile: v })} hint="Leave empty to use the landscape one on phones too." />
        </Grid>
        <PhotoPicker label="Bottom photo" value={ff.image ?? ""} enabled={connected} maxEdge={1920} prefer="landscape"
          onChange={(v) => setFf({ image: v })} hint="Fades in at the bottom of the section, behind the last cards. Leave empty to hide it." />
        <ObjectList label="Facts" items={ff.items} addLabel="Add fact" onChange={(v) => setFf({ items: v })}
          make={() => ({ title: "", text: "" })} titleOf={(it, i) => it.title || `Fact ${i + 1}`} subOf={(it) => it.text.slice(0, 70)}
          fields={[{ key: "title", label: "Title", wide: true }, { key: "text", label: "Text", type: "area", wide: true }]} />
      </Card>
    </Section>
  );
}
