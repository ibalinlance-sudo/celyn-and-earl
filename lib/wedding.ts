import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The site shows the groom first, as the couple's lettering reads: "Earl & Celyn"
  groom: "Earl",
  bride: "Celyn",
  groomFull: "Earl Joshua T. Maramag",
  brideFull: "Celyn Angelica A. Gammad",
  monogram: ["E", "C"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG, dark shapes (made from nemognogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from images/details/CoupleName.png)
  nameImage: "/monogram/couple-name.webp",
  cardNameImage: "/images/details/CoupleName-green.png", // the names on the card inside the envelope ("" = use the lettering above)
  // Hero text around the names (side captions: one line each, shown on computers)
  heroText: {
    eyebrow: "Together with their families",
    sub: "The wedding of",
    left: ["Two hearts", "One love", "Forever"] as string[],
    right: ["Come witness", "our first", "chapter"] as string[],
  },
  hashtag: "", // the couple's wedding hashtag, if they have one ("" hides it)
  weddingTheme: "Filipiniana", // the wedding theme (shown in the welcome note and the dress code)

  // ISO date with Philippine timezone offset (+08:00): the ceremony starts at 1:00 PM (guests and the entourage assemble at 12:30 PM)
  dateISO: "2027-01-08T13:00:00+08:00",
  dateLabel: "January 8, 2027",
  endISO: "2027-01-08T23:00:00+08:00", // end of the day's celebrations (for search engines' event listing)

  meta: {
    title: "Earl & Celyn · January 8, 2027 · Wedding Invitation",
    description: "Together with their families, Earl Joshua T. Maramag & Celyn Angelica A. Gammad joyfully invite you to celebrate their Filipiniana wedding on Friday, January 8, 2027 — ceremony at 1:00 PM at Our Lady of Piat Basilica, Piat, Cagayan, and reception at 6:00 PM at Maramag's Residence, Bagumbayan, Tuao, Cagayan. Open your invitation and kindly RSVP by December 20, 2026.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200 × 630 JPEG made from og/LinkPreview.png)
    image: "/og/earl-celyn-preview.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Aya%20-%20Earl%20Agustin%20(Official%20Lyric%20Video).mp3", // "Aya" by Earl Agustin

  // Ceremony at the basilica, reception at the groom's family home (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "Our Lady of Piat Basilica",
    address: "Piat, Cagayan",
    time: "1:00 PM",
    image: "ceremony",
    images: ["/images/details/ceremony-1.webp", "/images/details/ceremony-2.webp", "/images/details/ceremony-3.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/5cRtPER46cYofjNj9",
  },
  reception: {
    label: "Reception",
    name: "Maramag's Residence",
    address: "Bagumbayan, Tuao, Cagayan",
    time: "6:00 PM",
    image: "reception",
    images: [] as string[], // no venue photos yet: the Reception photo slot below is shown
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bagumbayan%2C+Tuao%2C+Cagayan",
  },

  // Coordinator guests can reach with questions (FAQ, RSVP)
  coordinator: "Earl / Celyn",

  // Welcome note (right after the hero)
  welcome: {
    eyebrow: "Together with their families",
    title: "Welcome, Dearest Family & Friends",
    lines: [
      "Nearly a decade ago, two first-year students met and began a story neither of them could have written alone. Through sketches and serenades, plates of pancit and long talks, ups and downs, two diplomas and two callings — a doctor and a public servant — we have grown up, side by side.",
      "On Friday, January 8, 2027, just eleven days before our 11th anniversary, we will finally say “I do” before God at Our Lady of Piat Basilica — in a celebration of our Filipino heritage, dressed in Filipiniana.",
      "You have loved us, prayed for us and cheered us on. It would mean the world to us to have you there.",
    ] as string[],
    signoff: "With love, Earl & Celyn",
    image: "/images/portrait/couples%20(6).webp", // main arched photo
    image2: "/images/portrait/couples%20(11).webp", // small tilted photo over its corner ("" = none)
  },

  // Videos. `video` is the prenup teaser; `proposal` is the proposal video. Paste any YouTube link (the section hides itself until then).
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "",
    thumbnail: "/images/landscape/couples%20(4).webp",
    eyebrow: "A little film for you",
    title: "Prenup Teaser",
  },
  // The proposal is a YouTube Short, shown in its own portrait section. thumbnail "" = the Short's own portrait cover.
  proposal: {
    url: "https://youtube.com/shorts/FTtqQgLVI70",
    thumbnail: "",
    eyebrow: "The moment she said yes",
    title: "The Proposal",
    note: "One question, a room full of red balloons, and the happiest tears. Press play and relive the moment our forever began.",
  },

  // Countdown section
  countdown: {
    eyebrow: "Counting down to forever",
    title: "Until We Say “I Do”",
    note: "January 8, 2027 — just eleven days before our 11th anniversary on January 19, 2027.",
    image: "/images/countdown-bg.webp", // background photo under the green ("" = plain green)
  },

  // Love story timeline (after the welcome note). Each chapter: when, title, text and photos (more than one photo = they switch).
  loveStory: {
    eyebrow: "Every great love has a beginning",
    title: "Our Love Story",
    background: "/images/story-bg.webp", // faint photo behind the top of the section ("" = none)
    intro: "Two strangers. One classroom. A single January day in 2016 that quietly changed everything. Nearly eleven years, countless storms and a thousand small miracles later, we are still choosing each other — and now, we are choosing forever.",
    chapters: [
      { when: "January 19, 2016", title: "Two Weeks to Forever", image: "/images/portrait/couples%20(1).webp", images: ["/images/portrait/couples%20(1).webp", "/images/portrait/couples%20(9).webp"],
        text: "We were just first-year students, two strangers whose paths happened to cross. Then came two weeks of courtship — fourteen days that felt like a lifetime and a heartbeat all at once. On January 19, 2016, we said yes to each other, with no idea we had just written the first line of our forever." },
      { when: "College days", title: "Sketches and Serenades", image: "/images/portrait/couples%20(2).webp", images: ["/images/portrait/couples%20(2).webp", "/images/portrait/couples%20(10).webp"],
        text: "Some people fall in love with words. We fell in love through art and song. Every sketch was a confession; every serenade, a promise we were too young to say out loud. And somewhere between the pencil lines and the melodies, two hearts learned to beat in the same rhythm." },
      { when: "Our first date", title: "Pancit and Long Talks", image: "/images/portrait/couples%20(3).webp", images: ["/images/portrait/couples%20(3).webp", "/images/portrait/couples%20(11).webp"],
        text: "No candlelight. No grand restaurant. Just a humble plate of pancit and two nervous hearts across a small table. The food went cold; the conversation never did. Hours vanished like minutes — and we both knew, without saying it, that this was only the beginning." },
      { when: "Through the seasons", title: "The Storms We Weathered", image: "/images/portrait/couples%20(4).webp", images: ["/images/portrait/couples%20(4).webp", "/images/portrait/couples%20(12).webp"],
        text: "Love was never meant to be easy, and ours was tested. There were misunderstandings that stung, silences that ached, and nights when it would have been easier to let go. But every single time, we refused to. We held on tighter, fought for each other instead of against each other — and came out stronger, every time." },
      { when: "Graduation", title: "Hand in Hand Across the Stage", image: "/images/portrait/couples%20(5).webp", images: ["/images/portrait/couples%20(5).webp", "/images/portrait/couples%20(13).webp"],
        text: "Sleepless nights. Endless exams. Moments when the finish line seemed impossibly far away. Through it all, we carried each other. And on the day we both walked across that stage as Medical Technology graduates, we weren’t just holding diplomas — we were holding the proof that together, we could conquer anything." },
      { when: "Answering our callings", title: "Two Callings, One Heart", image: "/images/portrait/couples%20(6).webp", images: ["/images/portrait/couples%20(6).webp", "/images/portrait/couples%20(14).webp"],
        text: "Then life pulled us onto different roads. Earl answered the call to become a doctor; Celyn answered hers at the Department of Health. Long days, demanding work, time stolen from each other — yet the distance only proved what we already knew: our paths may split, but our hearts always find their way home." },
      { when: "Growing together", title: "From Mine and Yours to Ours", image: "/images/portrait/couples%20(7).webp", images: ["/images/portrait/couples%20(7).webp", "/images/portrait/couples%20(15).webp"],
        text: "We started as wide-eyed teenagers and grew into the people we are today — not apart, but side by side. The dreams stopped being “mine” and “yours.” They became ours. And slowly, with every choice we made together, the future we once whispered about began to take shape." },
      { when: "At 27", title: "The Question, The Yes", image: "/images/portrait/couples%20(8).webp", images: ["/images/portrait/couples%20(8).webp", "/images/portrait/couples%20(16).webp"],
        text: "Nearly a decade of laughter, tears, battles and breakthroughs led to one breathtaking question — and one tearful, unforgettable “Yes.” At 27, we promised each other forever. Now, on January 8, 2027, just eleven days before our 11th anniversary, we will stand before God and make that promise for the rest of our lives." },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "3:00 PM", label: "Bisperas", note: "Thursday, January 7, 2027 — the eve-of-the-wedding celebration", icon: "cocktail" },
    { time: "12:30 PM", label: "Church Assembly", place: "Our Lady of Piat Basilica, Piat", note: "Friday, January 8, 2027 — the entourage assembles at the church", icon: "entourage-call" },
    { time: "12:30 PM", label: "Guest Arrival", place: "Our Lady of Piat Basilica, Piat", note: "Kindly be seated before the entourage begins", icon: "arrival" },
    { time: "1:00 PM", label: "Wedding Ceremony", place: "Our Lady of Piat Basilica, Piat", note: "Holy Mass and the exchange of vows", icon: "ceremony" },
    { time: "4:00 PM", label: "Siesta Time", note: "Rest and freshen up before the reception", icon: "none" },
    { time: "6:00 PM", label: "Reception Program", place: "Maramag's Residence, Bagumbayan, Tuao", icon: "program" },
    { time: "8:00 PM", label: "Dinner", place: "Maramag's Residence, Bagumbayan, Tuao", icon: "feast" },
    { time: "10:00 PM", label: "Bisperas Part 2", place: "Maramag's Residence, Bagumbayan, Tuao", note: "The celebration continues!", icon: "dance" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well. These are the places we would happily send our own family to.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [
    ] as Hotel[],
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Cagayan",
    intro: "Staying a little longer? Cagayan is so close to our hearts, and we would love for you to fall for it too. Here are the places we always bring our friends.",
    spots: [
    ] as Spot[],
  },

  // Wedding motif: Filipiniana palette
  motif: [
    { name: "Deep Green", hex: "#2E4A2F" },
    { name: "Sage Green", hex: "#7C9A6B" },
    { name: "Cream", hex: "#F7E8DB" },
    { name: "Peach", hex: "#F6B48E" },
    { name: "Dusty Rose", hex: "#D98A8A" },
    { name: "Lavender", hex: "#A78BC7" },
    { name: "Gold", hex: "#C2914D" },
  ],

  dressCode: {
    subtitle: "Filipiniana", // under the title (the motif's name); "" = none
    guideImage: "/images/details/attire-guide.webp", // attire illustration under the banner; "" = none
    showGuide: true,
    kind: "Filipiniana Attire", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "Our wedding motif: Deep Green, Sage Green, Cream, Peach, Dusty Rose, Lavender and Gold. Guests, kindly avoid black and white.", // "" = none
    showGroups: true, // the Attire Guide dropdowns (the first one starts open)
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "Barong Tagalog in its original color, with black slacks",
        ladies: "Floor-length Filipiniana in its original color",
        gentlemenLabel: "Ninong", ladiesLabel: "Ninang",
        colors: ["#F3E9D4", "#E6D3B1", "#D8C29C", "#1E1E1E"],
        note: "Palette: Piña Ivory, Ecru, Champagne and Black (slacks).",
        image: "/images/details/attire-principal.webp",
        hidden: false,
      },
      {
        title: "Ushers & Reader",
        gentlemen: "Filipiniana top with pants, in the original color",
        ladies: "Alampay with pants, in the original color",
        gentlemenLabel: "Ushers", ladiesLabel: "Reader",
        colors: ["#F3E9D4", "#E6D3B1", "#D8C29C"],
        image: "/images/details/attire-ushers-reader.webp",
        hidden: false,
      },
      {
        title: "Wedding Guests",
        gentlemen: "Long sleeves or polo (any of our colors) with slacks or pants. No maong pants, shorts or slippers, please.",
        ladies: "Filipiniana or Filipiniana-inspired long skirt or long dress (any of our colors). No shorts, pants or mini skirts, please.",
        colors: ["#6B7B3E", "#7C9A6B", "#D98A8A", "#F6B48E", "#F7E8DB"],
        note: "Guest palette: Olive, Sage, Dusty Rose, Peach and Cream. Kindly avoid black and white.",
        image: "/images/details/attire-guests.webp",
        hidden: false,
      },
      {
        title: "Little Guests",
        gentlemen: "Polo with slacks",
        ladies: "Filipiniana-inspired dress",
        gentlemenLabel: "Boys", ladiesLabel: "Girls",
        colors: ["#7C9A6B", "#D98A8A", "#F6B48E", "#F7E8DB"],
        image: "/images/details/attire-children.webp",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // "Special Notes & Restrictions" (after the dress code)
  notes: {
    eyebrow: "Please take note",
    title: "Special Notes & Restrictions",
    banner: "/images/landscape/couples%20(16).webp", // photo at the top that fades into the page ("" = none)
    bannerMobile: "/images/portrait/couples%20(5).webp", // portrait version for phones ("" = use the banner)
    items: [
      { title: "No Black & White", text: "Kindly avoid wearing black and white. Our principal sponsors’ black slacks are the only exception." },
      { title: "Filipiniana, Please", text: "Ladies in Filipiniana or Filipiniana-inspired long skirts or long dresses; gentlemen in long sleeves or a polo with slacks or pants." },
      { title: "Not Allowed", text: "Shorts, mini skirts, tattered or maong jeans, jumpers and slippers." },
      { title: "Reserved Seats", text: "Our seats are limited and reserved for the guests named on your invitation. We kindly ask that you don’t bring additional guests." },
    ] as { title: string; text: string }[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [
    { label: "Wedding Commentator", ask: "our wedding commentator" },
    { label: "Liturgical Sponsors", ask: "our liturgical sponsor" },
  ] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames
  entourageFamilies: "Maramag – Gammad",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row as a couple, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Reynaldo S. Maramag", nickname: "", role: "Father of the Groom", status: "approved" },
    { name: "Dr. Minerva T. Maramag", nickname: "", role: "Mother of the Groom", status: "approved" },
    { name: "Engr. Cesar B. Gammad", nickname: "", role: "Father of the Bride", status: "approved" },
    { name: "Marcelyn A. Gammad", nickname: "", role: "Mother of the Bride", status: "approved" },
    { name: "Engr. Bryan Angelo A. Gammad", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Fatima Mariz A. Gammad", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Cpl. John R. Lorenzo", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Dr. Cheryl Erika C. Gammad", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Patrick John D. Matammu", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Atty. Raamah D. Matammu", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Dr. Jobi Darylle C. Gosiengfiao", nickname: "", role: "Best Man", status: "approved" },
    { name: "Ma. Diane Angelique A. Gammad", nickname: "", role: "Maid of Honor", status: "approved" },
    { name: "Reyclyde Jywel T. Maramag", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Dr. Kissenger Philip C. Abad", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Dr. Chester B. Binbinon", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Dr. Dalton Russell P. Molina", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Dr. Lester Dane L. Moises", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Corvin Rhys A. Casas", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Jhon Carlo T. Achanzar", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Claire Anne G. Taguba", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Kristine Joy M. Orpilla", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Krezavel Y. Cacal", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Dr. Angelica Mae C. Dela Cruz", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Dr. Zarah Shaine R. Igaya", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Dr. Winoah Kate A. Andres", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Dr. Janelyn T. Zingapan", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Precious Ava T. Maramag", nickname: "", role: "Banner Bearer", status: "approved" },
    { name: "Elijah Dmitri A. Gammad", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Nero Xavier L. Baccay", nickname: "", role: "Ring Bearer", status: "approved" },
    { name: "Washington III A. Taguinod", nickname: "", role: "Coin Bearer", status: "approved" },
    { name: "Sapphira Amara B. Relos", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Joanna Rio G. Simon", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Zenaiah Valerie G. Quines", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Ma. Jherieca M. Calvario", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Audrey Zsofia T. Carag", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Claire Anne G. Taguba", nickname: "", role: "Wedding Commentator", status: "approved" },
    { name: "Emil Angelo C. Gammad", nickname: "", role: "Liturgical Sponsor", status: "approved" },
    { name: "Mark Jude E. Matammu", nickname: "", role: "Liturgical Sponsor", status: "approved" },
    { name: "Paul Ivan G. Maramag", nickname: "", role: "Liturgical Sponsor", status: "approved" },
  ] as Invite[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "December 20, 2026",
    // "A note on guests"
    message:
      "We can’t wait to celebrate with you! Please note that we are unable to extend invitations beyond those listed due to limited seating. Thank you for understanding!",
    maxGuests: 2,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Gentle Reminders": a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Gentle Reminders",
    intro: "A few thoughtful notes to help everyone enjoy our celebration.",
    photos: [
      "/images/portrait/couples%20(1).webp", "/images/portrait/couples%20(3).webp",
      "/images/portrait/couples%20(5).webp", "/images/portrait/couples%20(7).webp",
    ] as string[],
    items: [
      { title: "Please Don’t Be Late", text: "Kindly arrive by 12:30 PM so you are seated before the ceremony begins at 1:00 PM." },
      { title: "Picture Taking Is Welcome", text: "We are open for picture taking! Snap away — just please stay out of the aisle and let our photographers do their work during the key moments." },
      { title: "Cooperate With Our Team", text: "Please cooperate with our usherettes, coordinators and the parents of the couple. They are there to keep the day running smoothly." },
      { title: "Dress the Part", text: "Wear Filipiniana or Filipiniana-inspired attire, or long sleeves / polo. No black and white, and no shorts, mini skirts, tattered jeans, jumpers or slippers." },
      { title: "Let the Couple Shine", text: "Kindly avoid stealing the spotlight (bawal umeksena) — today is all about Earl and Celyn." },
      { title: "No Loitering", text: "Please stay within the venue and avoid loitering around the church and the reception area." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  // Gift guide: add a GCash and a GoTyme account (with their QR code pictures) to show the section.
  gifts: {
    intro:
      "With all that we have, we’ve been truly blessed.\nYour presence and prayers are all that we request.\nBut if you desire to give nonetheless,\na monetary gift would help us build our future together.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // the section hides itself until an account is added
  },

  // Wedding playlist: a Spotify playlist (embedded player) and/or a few favourite songs (YouTube links). Playing
  // either pauses the background song; pausing or stopping lets it carry on. The section hides itself until a
  // valid Spotify or YouTube link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    spotify: "https://open.spotify.com/playlist/3tyFK61arxBE4NHAQdvoJB",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Capture & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Prenup gallery part 2 (after the playlist). Part 1 is photos.gallery.
  gallery2: [
    "/images/landscape/couples%20(10).webp", "/images/portrait/couples%20(10).webp", "/images/landscape/couples%20(11).webp",
    "/images/portrait/couples%20(11).webp", "/images/landscape/couples%20(12).webp", "/images/portrait/couples%20(12).webp",
    "/images/landscape/couples%20(13).webp", "/images/portrait/couples%20(13).webp", "/images/landscape/couples%20(14).webp",
    "/images/portrait/couples%20(14).webp", "/images/landscape/couples%20(15).webp", "/images/portrait/couples%20(15).webp",
  ] as string[],

  // Frequently Asked Questions
  faq: {
    eyebrow: "Good to know",
    title: "Frequently Asked Questions",
    items: [
      { q: "When is the RSVP deadline?", a: "Kindly send your reply on or before December 20, 2026, through the RSVP section of this invitation." },
      { q: "What time should I arrive?", a: "Guests are welcome from 12:30 PM at Our Lady of Piat Basilica. The ceremony begins promptly at 1:00 PM." },
      { q: "Where are the ceremony and reception?", a: "The ceremony is at Our Lady of Piat Basilica, Piat, Cagayan. The reception follows at 6:00 PM at Maramag's Residence, Bagumbayan, Tuao, Cagayan." },
      { q: "What should I wear?", a: "Our theme is Filipiniana. Ladies: Filipiniana or Filipiniana-inspired long skirt or long dress. Gentlemen: long sleeves or polo with slacks or pants. Please avoid black and white." },
      { q: "Can I bring a plus one?", a: "Our seats are limited and reserved for the guests named on your invitation. We kindly ask that you don’t bring additional guests." },
      { q: "Can we take photos?", a: "Yes! We are open for picture taking. Just please stay out of the aisle during the ceremony so our photographers can capture the key moments." },
      { q: "What is the Bisperas?", a: "It is our eve-of-the-wedding celebration on Thursday, January 7, 2027 at 3:00 PM — and the party continues with Bisperas Part 2 at 10:00 PM after the reception dinner." },
      { q: "Who can I contact for questions?", a: "Please reach out to Earl or Celyn directly — we will be happy to help." },
    ] as { q: string; a: string }[],
  },

  // "Our Favourite Moments"
  favorites: {
    eyebrow: "The little things",
    title: "Our Favourite Moments",
    items: [
      { title: "Dates (Eating!)", text: "From our very first plate of pancit to every food trip since — our best talks happen over good food.", image: "/images/portrait/couples%20(9).webp" },
      { title: "Movies", text: "Cozy movie nights, snacks in hand, and the usual debate over what to watch next.", image: "/images/portrait/couples%20(10).webp" },
      { title: "Mass", text: "Hearing Mass together keeps us grounded and grateful — the One who holds our story together.", image: "/images/portrait/couples%20(11).webp" },
    ] as { title: string; text: string; image: string }[],
    // two rows of photos that drift sideways (top row to the left, bottom row to the right); [] = none
    marquee: [
      ["/images/landscape/couples%20(3).webp", "/images/portrait/couples%20(1).webp", "/images/landscape/couples%20(6).webp", "/images/portrait/couples%20(5).webp", "/images/landscape/couples%20(14).webp", "/images/portrait/couples%20(12).webp", "/images/landscape/couples%20(12).webp", "/images/portrait/couples%20(13).webp"],
      ["/images/portrait/couples%20(2).webp", "/images/landscape/couples%20(9).webp", "/images/portrait/couples%20(6).webp", "/images/landscape/couples%20(17).webp", "/images/portrait/couples%20(15).webp", "/images/landscape/couples%20(23).webp", "/images/portrait/couples%20(16).webp", "/images/landscape/couples%20(5).webp"],
    ] as string[][],
  },

  // "Fun Facts About Us"
  funFacts: {
    eyebrow: "Get to know us",
    title: "Fun Facts About Us",
    banner: "/images/landscape/couples%20(5).webp", // photo at the top that fades into the page, like What to Wear ("" = none)
    bannerMobile: "/images/portrait/couples%20(8).webp", // portrait version for phones ("" = use the banner)
    image: "/images/funfacts-bg.webp", // faded photo at the bottom of the section ("" = none)
    items: [
      { title: "10 Years and Counting", text: "Ten years together — and we turn 11 on January 19, 2027, just 11 days after the wedding." },
      { title: "Why 01.08.27?", text: "We picked a date just eleven days before our 11th anniversary — one more beautiful milestone in January." },
      { title: "The Right Diagnosis", text: "He is the one who correctly diagnosed her long-term illness." },
      { title: "First Date", text: "Pancit! It was the start of many, many food dates." },
      { title: "Fast Courtship", text: "Just two weeks of courtship — when you know, you know." },
      { title: "Age Is Just a Number", text: "The bride is older than the groom." },
      { title: "Favorite Food", text: "Anything spicy!" },
      { title: "Favorite Pastime", text: "Chismis — the best catching-up sessions." },
      { title: "Most Used Phrase", text: "“Ikaw bahala kung san ka masaya.”" },
      { title: "Most Common Misunderstanding", text: "When the bride says “ok lang” — and the groom knows it is definitely not." },
    ] as { title: string; text: string }[],
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["invitation"] as string[], // the Welcome note takes the place of the "With grateful hearts" card
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow at", // the church is named above it on the card; the reception venue below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "01 · 08 · 27"] as string[],
    bouquet: "/decoration/bottom-left-deco.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/new-seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(1).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(2).webp" },
      envRight: { m: "/images/portrait/couples%20(4).webp" },
      envCenter: { m: "/images/portrait/couples%20(6).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(1).webp",
      "/images/portrait/couples%20(5).webp",
      "/images/portrait/couples%20(7).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(4).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
/** gentlemenLabel / ladiesLabel: headings over the two descriptions ("Gentlemen" / "Ladies" when empty), e.g. Ninong / Ninang. */
export type DressGroup = { title: string; gentlemen: string; ladies: string; gentlemenLabel?: string; ladiesLabel?: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
/** images: extra photos the chapter switches between (image is the first / the one the dashboard edits). */
export type StoryChapter = { when: string; title: string; text: string; image: string; images?: string[]; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
