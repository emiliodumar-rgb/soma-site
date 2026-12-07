/* ===========================================================
   SOMA: site content. Edit this file to change the site.
   - Add a photo: drop the full-size jpg in /images and an
     800px copy in /images/sm (same filename), then list it below.
   - Add a client: copy one block in CLIENTS and give it a new slug.
   =========================================================== */

window.SOMA = {
  // Domain: somacreativeagency.com (chosen 3 Dec 2026)
  siteUrl: "https://somacreativeagency.com",
  instagramHandle: "soma______studio",
  instagramUrl: "https://www.instagram.com/soma______studio/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61597202309299",
  email: "hello@somacreativeagency.com",
  location: "Melbourne, AU",

  // Booking form: the shared inquiry router (Apps Script "EMILIO DÜMAR - CONTACT FORM",
  // source: Desejo Website/inquiries_apps_script.gs). Emails a readable inquiry to Gmail,
  // labelled "SOMA". Empty = Netlify Forms, then the visitor's email app.
  formEndpoint: "https://script.google.com/macros/s/AKfycbwneZda57copa8LvqxqCrbJ3WWQylRJTDhCzmtP1dHLdz9bg-Sb5_5k3a7uyC8Jymel/exec",

  // How many rows of sliding photos in the homepage header
  heroRows: 2,

  // Scrolling logo strip under the header. Logos live in /images/logos as black-on-transparent
  // PNGs (the site turns them white in dark mode). w/h = the PNG's size; scale = optical tweak.
  BRANDS: [
    { name: "Baker Bleu", logo: "baker-bleu.png", w: 416, h: 220 },
    { name: "Melbourne Fashion Week", logo: "melbourne-fashion-week.png", w: 900, h: 214 },
    { name: "Yo-Chi", logo: "yo-chi.png", w: 565, h: 220, scale: 1.2 },
    { name: "Grey & Bliss", logo: "grey-and-bliss.png", w: 266, h: 220, scale: 0.9 },
    { name: "Naturium", logo: "naturium.png", w: 900, h: 87, scale: 0.92 },
    { name: "Eastbourne Alley", logo: "eastbourne-alley.png", w: 398, h: 220, scale: 0.9 },
    { name: "Kate & Co. PR", logo: "kate-and-co.png", w: 900, h: 207, scale: 1.15 },
    { name: "Lee Ho Fook", logo: "lee-ho-fook.png", w: 97, h: 220 },
    { name: "Made-For", logo: "made-for.png", w: 900, h: 161 },
    { name: "Edlyn", logo: "edlyn.png", w: 345, h: 220, scale: 0.95 },
    { name: "Écho Communication", logo: "echo.png", w: 646, h: 220 },
    { name: "SunnySide", logo: "sunnyside.png", w: 261, h: 220 },
    { name: "Coppersmith", logo: "coppersmith.png", w: 466, h: 62, scale: 1.25 },
    { name: "Bone Roasters", logo: "bone-roasters.png", w: 286, h: 220, scale: 1.15 },
    { name: "Atollon", logo: "atollon.png", w: 555, h: 189 },
    { name: "Studio Still", logo: "studio-still.png", w: 900, h: 195, scale: 1.1 }
  ],

  CLIENTS: [
    {
      slug: "baker-bleu",
      name: "Baker Bleu",
      cover: "bkb-revision-55.jpg",
      images: [
        "bkb-revision-55.jpg", "bkb-film.jpg", "bkb-revision-142.jpg",
        "emiliodumar-bkb-day2-90.jpg", "bkb-film-17.jpg", "bkb-revision-191.jpg",
        "emiliodumar-bkb-day2-2.jpg", "emiliodumar-bkb-day2-166.jpg", "emiliodumar-bkb-day2-134.jpg",
        "bkb-revision-188.jpg", "bkb-film-14.jpg", "emiliodumar-bkb-lunar-new-year-30.jpg",
        "bkb-film-40.jpg", "bkb-revision-226.jpg", "emiliodumar-bkb-valentines-12.jpg",
        "bkb-revision-203.jpg", "emiliodumar-bkb-day2-99.jpg"
      ]
    },
    {
      slug: "yo-chi",
      name: "Yo-Chi",
      cover: "emiliodumar-yochi-20.jpg",
      images: [
        "emiliodumar-yochi-20.jpg", "yochi-peach-3.jpg", "yochi-peach-12.jpg", "yochi-peach-21.jpg",
        "emiliodumar-yochi-36.jpg", "yochi-peach-1.jpg", "yochi-peach-26.jpg", "yochi-peach-30.jpg",
        "yochi-peach-116.jpg", "yochi-peach-24.jpg", "yochi-peach-5.jpg", "yochi-peach-38.jpg", "yochi-peach-34.jpg"
      ]
    },
    {
      slug: "melbourne-fashion-week",
      name: "Melbourne Fashion Week",
      cover: "mfw-24oct-24.jpg",
      images: [
        "mfw-24oct-141.jpg", "mfw-24oct-99.jpg", "mfw-24oct-8.jpg",
        "mfw-24oct-83.jpg", "mfw-24oct-24.jpg", "mfw-24oct-134.jpg",
        "mfw-24oct-105.jpg", "mfw-24oct-6.jpg", "mfw-24oct-52.jpg",
        "mfw-24oct-149.jpg", "mfw-24oct-107.jpg", "mfw-24oct-14.jpg",
        "mfw-24oct-146.jpg", "mfw-24oct-40.jpg", "mfw-24oct-73.jpg",
        "mfw-24oct-95.jpg", "mfw-24oct-20.jpg", "mfw-24oct-153.jpg",
        "mfw-24oct-138.jpg", "mfw-24oct-104.jpg", "mfw-24oct-12.jpg",
        "mfw-24oct-81.jpg", "mfw-24oct-54.jpg", "mfw-24oct-144.jpg",
        "mfw-24oct-113.jpg"
      ]
    },
    {
      slug: "sunnyside",
      name: "Sunnyside",
      cover: "emiliodumar-sunnyside-april-23.jpg",
      images: [
        "emiliodumar-sunnyside-april-23.jpg", "emiliodumar-sunnyside-april-79.jpg",
        "emiliodumar-sunnyside-april-127.jpg"
      ]
    },
    {
      slug: "naturium",
      name: "Naturium",
      cover: "naturium-122.jpg",
      images: [
        "naturium-122.jpg", "naturium-110.jpg", "naturium-51.jpg",
        "naturium-4.jpg", "naturium-66.jpg", "naturium-118.jpg",
        "naturium-75.jpg", "naturium-film-10.jpg", "naturium-55.jpg",
        "naturium-film-20.jpg", "naturium-123.jpg", "naturium-6.jpg",
        "naturium-3.jpg", "naturium-10.jpg", "naturium-128.jpg",
        "naturium-5.jpg", "naturium-24.jpg", "naturium-12.jpg",
        "naturium-41.jpg", "naturium-79.jpg", "naturium-film-7.jpg",
        "naturium-91.jpg", "naturium-47.jpg", "naturium-138.jpg",
        "naturium-146.jpg", "naturium-148.jpg", "naturium-152.jpg"
      ]
    },
    {
      // Coppersmith Hotel, South Melbourne (shot with Studio Still, Sep 2026)
      slug: "coppersmith",
      name: "Coppersmith",
      cover: "coppersmith-23.jpg",
      images: [
        "coppersmith-23.jpg", "coppersmith-29.jpg", "coppersmith-8.jpg",
        "coppersmith-59.jpg", "coppersmith-46.jpg", "coppersmith-25.jpg",
        "coppersmith-2.jpg", "coppersmith-72.jpg", "coppersmith-85.jpg",
        "coppersmith-48.jpg", "coppersmith-43.jpg", "coppersmith-94.jpg",
        "coppersmith-20.jpg", "coppersmith-64.jpg", "coppersmith-51.jpg",
        "coppersmith-104.jpg", "coppersmith-76.jpg", "coppersmith-32.jpg",
        "coppersmith-89.jpg"
      ]
    },
    {
      slug: "edlyn-foods",
      name: "Edlyn Foods",
      cover: "emiliodumar-edlyn-nov-147.jpg",
      images: ["emiliodumar-edlyn-nov-147.jpg"]
    },
    {
      slug: "made-for",
      name: "Made-For",
      cover: "made-for-31.jpg",
      images: [
        "made-for-31.jpg", "made-for-7.jpg", "made-for-22.jpg",
        "made-for-18.jpg", "made-for-12.jpg", "made-for-34.jpg",
        "made-for-4.jpg", "made-for-29.jpg", "made-for-2.jpg",
        "made-for-38.jpg", "made-for-9.jpg", "made-for-32.jpg",
        "made-for-11.jpg", "made-for-27.jpg", "made-for-43.jpg",
        "made-for-20.jpg", "made-for-30.jpg", "made-for-40.jpg",
        "made-for-x1.jpg"
      ]
    },
    {
      slug: "grey-and-bliss",
      name: "Grey & Bliss",
      cover: "grey-and-bliss-14.jpg",
      images: [
        "grey-and-bliss-14.jpg", "grey-and-bliss-5.jpg", "grey-and-bliss-21.jpg",
        "grey-and-bliss-8.jpg", "grey-and-bliss-30.jpg", "grey-and-bliss-25.jpg",
        "grey-and-bliss-3.jpg", "grey-and-bliss-10.jpg", "grey-and-bliss-29.jpg",
        "grey-and-bliss-20.jpg", "grey-and-bliss-24.jpg"
      ]
    },
    {
      slug: "bone-roasters",
      name: "Bone Roasters",
      cover: "emiliodumar-boneroaster-may-198.jpg",
      images: [
        "emiliodumar-boneroaster-may-198.jpg", "emiliodumar-boneroaster-may-93.jpg",
        "emiliodumar-boneroaster-may-129.jpg", "emiliodumar-boneroaster-may-213.jpg",
        "emiliodumar-boneroaster-may-229.jpg"
      ]
    }
  ]
};

// Every unique photo across all clients (used by the hero rows, flicker frames and mosaic)
window.SOMA.ALL = [...new Set(window.SOMA.CLIENTS.flatMap(c => c.images))];

// Photo sizes [width, height] so the page can reserve space before photos load
window.SOMA.SIZES = {
  "coppersmith-23.jpg": [1000, 1500], "coppersmith-29.jpg": [1000, 1500], "coppersmith-8.jpg": [1000, 1500],
  "coppersmith-59.jpg": [1000, 1500], "coppersmith-46.jpg": [1000, 1500], "coppersmith-25.jpg": [1000, 1500],
  "coppersmith-2.jpg": [1000, 1500], "coppersmith-72.jpg": [1000, 1500], "coppersmith-85.jpg": [1000, 1500],
  "coppersmith-48.jpg": [1125, 1500], "coppersmith-43.jpg": [1000, 1500], "coppersmith-94.jpg": [1125, 1500],
  "coppersmith-20.jpg": [1000, 1500], "coppersmith-64.jpg": [1000, 1500], "coppersmith-51.jpg": [1000, 1500],
  "coppersmith-104.jpg": [1000, 1500], "coppersmith-76.jpg": [1125, 1500], "coppersmith-32.jpg": [1000, 1500],
  "coppersmith-89.jpg": [1000, 1500],
  "bkb-film-14.jpg": [1500, 1010],
  "bkb-film-17.jpg": [1010, 1500],
  "bkb-film-40.jpg": [1500, 1010],
  "bkb-film.jpg": [1500, 1010],
  "bkb-revision-142.jpg": [1125, 1500],
  "bkb-revision-188.jpg": [1000, 1500],
  "bkb-revision-191.jpg": [1000, 1500],
  "bkb-revision-203.jpg": [1500, 1000],
  "bkb-revision-226.jpg": [1000, 1500],
  "bkb-revision-55.jpg": [1000, 1500],
  "emiliodumar-bkb-day2-134.jpg": [1000, 1500],
  "emiliodumar-bkb-day2-166.jpg": [1500, 1000],
  "emiliodumar-bkb-day2-2.jpg": [1000, 1500],
  "emiliodumar-bkb-day2-90.jpg": [1000, 1500],
  "emiliodumar-bkb-day2-99.jpg": [1000, 1500],
  "emiliodumar-bkb-lunar-new-year-30.jpg": [1000, 1500],
  "emiliodumar-bkb-valentines-12.jpg": [1500, 1000],
  "emiliodumar-boneroaster-may-129.jpg": [1000, 1500],
  "emiliodumar-boneroaster-may-198.jpg": [1000, 1500],
  "emiliodumar-boneroaster-may-213.jpg": [1000, 1500],
  "emiliodumar-boneroaster-may-229.jpg": [1000, 1500],
  "emiliodumar-boneroaster-may-93.jpg": [1000, 1500],
  "emiliodumar-eba-aug-105.jpg": [1000, 1500],
  "emiliodumar-eba-aug-112.jpg": [1000, 1500],
  "emiliodumar-eba-aug-117.jpg": [1000, 1500],
  "emiliodumar-eba-aug-88.jpg": [1000, 1500],
  "emiliodumar-eba-aug.jpg": [1000, 1500],
  "emiliodumar-eba-pct-photos-191.jpg": [1000, 1500],
  "emiliodumar-eba-pct-photos-203.jpg": [1000, 1500],
  "emiliodumar-eba-pct-photos-218.jpg": [1200, 1500],
  "emiliodumar-eba-pct-photos-225.jpg": [1000, 1500],
  "emiliodumar-eba-pct-photos-32.jpg": [1000, 1500],
  "emiliodumar-eba-pct-photos-36.jpg": [1000, 1500],
  "emiliodumar-eba-pct-photos-55.jpg": [1125, 1500],
  "emiliodumar-edlyn-nov-147.jpg": [1000, 1500],
  "emiliodumar-sunnyside-april-127.jpg": [1000, 1500],
  "emiliodumar-sunnyside-april-23.jpg": [1000, 1500],
  "emiliodumar-sunnyside-april-79.jpg": [1000, 1500],
  "emiliodumar-yochi-20.jpg": [1125, 1500],
  "emiliodumar-yochi-36.jpg": [1500, 1010],
  "yochi-peach-3.jpg": [1010, 1500], "yochi-peach-12.jpg": [1500, 1010], "yochi-peach-21.jpg": [1010, 1500],
  "yochi-peach-1.jpg": [1010, 1500], "yochi-peach-26.jpg": [1010, 1500], "yochi-peach-30.jpg": [1500, 1010],
  "yochi-peach-116.jpg": [1000, 1500], "yochi-peach-24.jpg": [1010, 1500], "yochi-peach-5.jpg": [1500, 1010],
  "yochi-peach-38.jpg": [1500, 1010], "yochi-peach-34.jpg": [1500, 1010],
  "grey-and-bliss-10.jpg": [1000, 1500],
  "grey-and-bliss-14.jpg": [1125, 1500],
  "grey-and-bliss-20.jpg": [1000, 1500],
  "grey-and-bliss-21.jpg": [1000, 1500],
  "grey-and-bliss-24.jpg": [1000, 1500],
  "grey-and-bliss-25.jpg": [1000, 1500],
  "grey-and-bliss-29.jpg": [1000, 1500],
  "grey-and-bliss-3.jpg": [1000, 1500],
  "grey-and-bliss-30.jpg": [1000, 1500],
  "grey-and-bliss-5.jpg": [1000, 1500],
  "grey-and-bliss-8.jpg": [1000, 1500],
  "made-for-11.jpg": [1000, 1500],
  "made-for-12.jpg": [1000, 1500],
  "made-for-18.jpg": [1000, 1500],
  "made-for-2.jpg": [1000, 1500],
  "made-for-20.jpg": [1000, 1500],
  "made-for-22.jpg": [1000, 1500],
  "made-for-27.jpg": [1000, 1500],
  "made-for-29.jpg": [1000, 1500],
  "made-for-30.jpg": [1000, 1500],
  "made-for-31.jpg": [1500, 1000],
  "made-for-32.jpg": [1500, 1000],
  "made-for-34.jpg": [1010, 1500],
  "made-for-38.jpg": [1500, 1010],
  "made-for-4.jpg": [1000, 1500],
  "made-for-40.jpg": [1010, 1500],
  "made-for-43.jpg": [1010, 1500],
  "made-for-7.jpg": [1000, 1500],
  "made-for-9.jpg": [1000, 1500],
  "made-for-x1.jpg": [1500, 1000],
  "mfw-24oct-104.jpg": [994, 1500],
  "mfw-24oct-105.jpg": [994, 1500],
  "mfw-24oct-107.jpg": [1000, 1500],
  "mfw-24oct-113.jpg": [1000, 1500],
  "mfw-24oct-12.jpg": [1000, 1500],
  "mfw-24oct-134.jpg": [1000, 1500],
  "mfw-24oct-138.jpg": [1000, 1500],
  "mfw-24oct-14.jpg": [1000, 1500],
  "mfw-24oct-141.jpg": [994, 1500],
  "mfw-24oct-144.jpg": [994, 1500],
  "mfw-24oct-146.jpg": [994, 1500],
  "mfw-24oct-149.jpg": [994, 1500],
  "mfw-24oct-153.jpg": [994, 1500],
  "mfw-24oct-20.jpg": [1000, 1500],
  "mfw-24oct-24.jpg": [1500, 1000],
  "mfw-24oct-40.jpg": [1000, 1500],
  "mfw-24oct-52.jpg": [1000, 1500],
  "mfw-24oct-54.jpg": [1000, 1500],
  "mfw-24oct-6.jpg": [1000, 1500],
  "mfw-24oct-73.jpg": [1500, 1000],
  "mfw-24oct-8.jpg": [1000, 1500],
  "mfw-24oct-81.jpg": [994, 1500],
  "mfw-24oct-83.jpg": [994, 1500],
  "mfw-24oct-95.jpg": [994, 1500],
  "mfw-24oct-99.jpg": [994, 1500],
  "naturium-10.jpg": [1000, 1500],
  "naturium-110.jpg": [1000, 1500],
  "naturium-118.jpg": [1000, 1500],
  "naturium-12.jpg": [1000, 1500],
  "naturium-122.jpg": [1000, 1500],
  "naturium-123.jpg": [1000, 1500],
  "naturium-128.jpg": [1000, 1500],
  "naturium-138.jpg": [1500, 1000],
  "naturium-146.jpg": [1000, 1500],
  "naturium-148.jpg": [1000, 1500],
  "naturium-152.jpg": [1000, 1500],
  "naturium-24.jpg": [1000, 1500],
  "naturium-3.jpg": [1000, 1500],
  "naturium-4.jpg": [1000, 1500],
  "naturium-41.jpg": [1000, 1500],
  "naturium-47.jpg": [1000, 1500],
  "naturium-5.jpg": [1000, 1500],
  "naturium-51.jpg": [1000, 1500],
  "naturium-55.jpg": [1000, 1500],
  "naturium-6.jpg": [1500, 1000],
  "naturium-66.jpg": [1000, 1500],
  "naturium-75.jpg": [1000, 1500],
  "naturium-79.jpg": [1000, 1500],
  "naturium-91.jpg": [1000, 1500],
  "naturium-film-10.jpg": [994, 1500],
  "naturium-film-20.jpg": [994, 1500],
  "naturium-film-7.jpg": [994, 1500],
};
