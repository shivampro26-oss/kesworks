/**
 * Central portfolio configuration.
 * Replace placeholder text, images, and videoUrl links with your own
 * Talking Head, Real Estate, Commercial/Reels, and About Me content.
 */
window.PORTFOLIO_DATA = {
  editor: {
    brand: "Kesworks",
    name: "Shiv Procha",
    role: "Video Editor & Colourist",
    location: "Rampura Phul, Bathinda · Remote",
    hours: "Mon–Fri: 10:00 – 19:00 IST",
    slotsLabel: "SLOTS FOR JAN",
    slotsTotal: 6,
    slotsRemaining: 2,
    email: "hello@kesworks.studio",
    heroSummary:
      "Cinematic editing for creators, founders, and real estate brands — talking head, property walkthroughs, and short-form cut for retention.",
    heroPoster: "./assets/hero-suite.jpg",
    portrait: "./assets/shiv-portrait.jpg",
    portraitSpec: "editor_master.mov",
    aboutStatement:
      "Same name on every credit. That's just how I work. Focused on cutting talking-head videos, luxury real estate tours, and high-retention reels.",
    showreelUrl: "",
    socials: [
      {
        key: "instagram",
        label: "Instagram",
        handle: "@kesshiv29",
        href: "https://www.instagram.com/kesshiv29/"
      },
      {
        key: "linkedin",
        label: "LinkedIn",
        handle: "Shivam Procha",
        href: "https://www.linkedin.com/in/shivam-procha-746522428?utm_source=share_via&utm_content=profile&utm_medium=member_android"
      }
    ]
  },

  heroServices: [
    "Talking Head & YouTube",
    "Real Estate Walkthroughs",
    "Short-form Reels",
    "Colour Grade & Sound"
  ],

  clients: [
    "Northstar Originals",
    "Skyline Estates",
    "Kuroda Mobility",
    "Maison Veldt",
    "Vespera Records",
    "Framehouse Pictures"
  ],

  metrics: [
    { index: "01", value: 140, suffix: "+", label: "PROJECTS DELIVERED" },
    { index: "02", value: 48, suffix: "M+", label: "VIEWS GENERATED" },
    { index: "03", value: 5, suffix: "+", label: "YEARS EDITING" },
    { index: "04", value: 48, suffix: "H", label: "AVG TURNAROUND" }
  ],

  // Centered 9:16 Showcase Sections (6 rounded cards each)
  workSections: [
    {
      id: "talking-head",
      tag: "(01) — TALKING HEAD",
      year: "2026",
      title: "Talking Head",
      subtitle: "High-retention founder clips, creator essays, and podcast cuts built for the first 3 seconds.",
      items: [
        {
          id: "th-1",
          title: "AI + Me — Offer Hook",
          client: "Personal Brand",
          duration: "0:37",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/ai-me-poster.jpg",
          videoUrl: "./videos/talking-head/01-ai-me.mp4",
          summary: "Motion-graphics opener transitioning smoothly into a tight talking-head retention cut.",
          craftNotes: "Clean typography cards, crisp audio cleanup, and zero dead air."
        },
        {
          id: "th-2",
          title: "OpenAI Interview — Scale Cut",
          client: "Talking Head",
          duration: "0:41",
          aspect: "9:16",
          fps: "60 fps",
          poster: "./assets/posters/th-scale.jpg",
          videoUrl: "./videos/talking-head/TalkingHead05_Scale_mix_preview_1080p60.mp4",
          summary: "60fps interview retention cut with crisp kinetic type and tight dialogue pacing.",
          craftNotes: "Clean vocal EQ, natural eye-contact timing, and subtle dark studio polish."
        },
        {
          id: "th-3",
          title: "$30K/mo Retainer — B-Roll Edit",
          client: "Talking Head",
          duration: "0:30",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/posters/th-broll.jpg",
          videoUrl: "./videos/talking-head/TalkingHead16_BRoll_mix_preview_1080p.mp4",
          summary: "Creator talking-head edit layered with frosted glass UI cards and bold dollar callouts.",
          craftNotes: "Dynamic B-roll timing synced to spoken hooks with crisp audio risers."
        },
        {
          id: "th-4",
          title: "Founder Story — Part 01",
          client: "Northstar Originals",
          duration: "0:54",
          aspect: "9:16",
          fps: "24 fps",
          poster: "./assets/cut-musicvideo.jpg",
          videoUrl: "",
          summary: "Bold dramatic lighting matched to rhythmic dialogue cuts and subtle captions.",
          craftNotes: "Balanced vocal EQ at -14 LUFS for mobile speakers."
        },
        {
          id: "th-5",
          title: "Scaling Content Systems",
          client: "Growth Lab",
          duration: "0:39",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/cut-brandfilm.jpg",
          videoUrl: "",
          summary: "Fast architectural visual metaphors reinforcing each spoken framework point.",
          craftNotes: "Subtle punch-in cadence every 4–5 seconds."
        },
        {
          id: "th-6",
          title: "Night Session Podcast Clip",
          client: "Late Frame Pod",
          duration: "0:52",
          aspect: "9:16",
          fps: "24 fps",
          poster: "./assets/cut-commercial.jpg",
          videoUrl: "",
          summary: "Two-cam podcast clip reframed vertically with smooth reaction switching.",
          craftNotes: "Clean noise reduction and warm film halation."
        }
      ]
    },
    {
      id: "real-estate",
      tag: "(02) — REAL ESTATE",
      year: "2026",
      title: "Real Estate",
      subtitle: "Luxury walkthroughs, speed-ramped property tours, and daylight-balanced listing reels.",
      items: [
        {
          id: "re-1",
          title: "Condo Listing — Chrome Serif",
          client: "Real Estate",
          duration: "0:30",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/posters/re-pin-chromeserif.jpg",
          videoUrl: "./videos/real-estate/Pin_ChromeSerif_mix_preview_1080p.mp4",
          summary: "Real estate listing reel featuring property card stack and chrome italic serif text behind speaker.",
          craftNotes: "Clean subject cutout masking, warm interior balancing, and crisp motion typography."
        },
        {
          id: "re-2",
          title: "Craftsmanship & Interiors",
          client: "Atelier Homes",
          duration: "0:44",
          aspect: "9:16",
          fps: "24 fps",
          poster: "./assets/cut-documentary.jpg",
          videoUrl: "",
          summary: "Texture-driven interior story highlighting handmade stone, clay, and timber.",
          craftNotes: "Natural window highlight recovery inside Resolve."
        },
        {
          id: "re-3",
          title: "Midnight Skyline Penthouse",
          client: "Skyline Estates",
          duration: "0:49",
          aspect: "9:16",
          fps: "60 fps",
          poster: "./assets/cut-commercial.jpg",
          videoUrl: "",
          summary: "Blue-hour city view reveal leading into moody interior lighting cuts.",
          craftNotes: "Teal/amber balance keeping skin and wood tones natural."
        },
        {
          id: "re-4",
          title: "Gallery Loft Walkthrough",
          client: "Urban Loft Co.",
          duration: "0:35",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/hero-suite.jpg",
          videoUrl: "",
          summary: "Minimalist studio loft paced calmly so buyers absorb every room proportion.",
          craftNotes: "Subtle room-tone bed with smooth cross-dissolves."
        },
        {
          id: "re-5",
          title: "Rooftop Lounge Reveal",
          client: "Terrace Realty",
          duration: "0:29",
          aspect: "9:16",
          fps: "60 fps",
          poster: "./assets/cut-musicvideo.jpg",
          videoUrl: "",
          summary: "Evening rooftop ambiance reel framed for high-intent listing ads.",
          craftNotes: "Rich shadow roll-off with gentle highlight glow."
        },
        {
          id: "re-6",
          title: "Duplex Daylight Tour",
          client: "Skyline Estates",
          duration: "0:56",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/cut-brandfilm.jpg",
          videoUrl: "",
          summary: "Fast vertical listing reel engineered for Instagram & WhatsApp sharing.",
          craftNotes: "Clean lower-third price/area callouts within safe margins."
        }
      ]
    },
    {
      id: "commercial-reels",
      tag: "(03) — COMMERCIAL & REELS",
      year: "2026",
      title: "Commercial & Reels",
      subtitle: "Product launches, automotive edits, and music-driven brand cuts built for vertical feeds.",
      items: [
        {
          id: "cr-1",
          title: "Creator Cutout Reel",
          client: "Kesworks",
          duration: "0:18",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/posters/cr-backchodi.jpg",
          videoUrl: "./videos/commercial-reels/backchodi.mp4",
          summary: "High-energy creator reel featuring soft cutout masking and bold kinetic captions.",
          craftNotes: "Tight pacing locked to voice inflection with playful subtitle timing."
        },
        {
          id: "cr-2",
          title: "Lyric Lifestyle Reel",
          client: "Kesworks",
          duration: "0:23",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/posters/cr-c4u.jpg",
          videoUrl: "./videos/commercial-reels/c4u%204444.mp4",
          summary: "Rhythm-synced lifestyle & music edit with clean lyric typography and color polish.",
          craftNotes: "Warm contrast curve and beat-matched vertical reframing."
        },
        {
          id: "cr-3",
          title: "SS26 Runner Campaign",
          client: "Aether Athletics",
          duration: "0:32",
          aspect: "9:16",
          fps: "60 fps",
          poster: "./assets/cut-brandfilm.jpg",
          videoUrl: "",
          summary: "Minimalist architectural sportswear reel timed to stride impacts.",
          craftNotes: "Match-cut motion lines across concrete shadows."
        },
        {
          id: "cr-4",
          title: "Grading Suite Showcase",
          client: "Kesworks",
          duration: "0:40",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/hero-suite.jpg",
          videoUrl: "",
          summary: "Clean behind-the-scenes color grading pass for client pitches.",
          craftNotes: "Consistent neutral blacks and crisp tungsten skin tone."
        },
        {
          id: "cr-5",
          title: "Artisan Brand Story",
          client: "Mitti Craft",
          duration: "0:45",
          aspect: "9:16",
          fps: "24 fps",
          poster: "./assets/cut-documentary.jpg",
          videoUrl: "",
          summary: "Tactile craft launch reel leaning into ambient workshop sound.",
          craftNotes: "Minimal music bed so texture SFX stand out."
        },
        {
          id: "cr-6",
          title: "Motion Offer Reel",
          client: "Kesworks",
          duration: "0:37",
          aspect: "9:16",
          fps: "30 fps",
          poster: "./assets/ai-me-poster.jpg",
          videoUrl: "./videos/talking-head/01-ai-me.mp4",
          summary: "Clean SaaS & creator motion-graphics reel with retention captions.",
          craftNotes: "Smooth card easing and balanced audio mix."
        }
      ]
    }
  ],

  // (03) SHORT-FORM REELS — Sticky iPhone Reels Feed (no bottom pills)
  shortFormReels: [
    {
      id: "reel-1",
      timecode: "00:03:00:00",
      runtime: "0:37",
      handle: "@kesshiv29",
      caption: "AI + Me — motion graphics & retention edit",
      poster: "./assets/ai-me-poster.jpg",
      videoUrl: "./videos/talking-head/01-ai-me.mp4",
      likes: "48.2k",
      commentsCount: "612",
      sharesCount: "1.2k",
      comments: [
        { user: "aria.v", text: "This transition is so clean.", time: "1d", likes: "14", replies: "3", tint: "#8A5BFF" },
        { user: "nate.cut", text: "Hooked in 2 seconds. Perfect pacing.", time: "22h", likes: "9", replies: "2", tint: "#2F9DDB" },
        { user: "kmlabs", text: "Color grade + sound design = elite.", time: "18h", likes: "6", replies: "", tint: "#DB6D2F" },
        { user: "zoe.edit", text: "Saving this for inspo.", time: "12h", likes: "4", replies: "", tint: "#4F9D66" }
      ]
    },
    {
      id: "reel-2",
      timecode: "00:03:37:00",
      runtime: "0:20",
      handle: "@kesshiv29",
      caption: "Simple cinematic edit — soft colour & natural rhythm",
      poster: "./assets/posters/reel-divya-bharti.jpg",
      videoUrl: "./assets/divya-bharti-reel.mp4",
      likes: "34.7k",
      commentsCount: "428",
      sharesCount: "2.9k",
      comments: [
        { user: "mehreen.k", text: "That colour tone feels straight out of a film frame.", time: "1d", likes: "27", replies: "3", tint: "#A855F7" },
        { user: "arjun.films", text: "Clean cuts, zero over-editing. So tasteful.", time: "14h", likes: "16", replies: "2", tint: "#E5A035" },
        { user: "kabir.grade", text: "Warm skin tones are spot on.", time: "9h", likes: "11", replies: "", tint: "#2F9DDB" },
        { user: "simran.v", text: "Watching this on loop honestly.", time: "4h", likes: "8", replies: "", tint: "#4F9D66" }
      ]
    },
    {
      id: "reel-3",
      timecode: "00:03:56:18",
      runtime: "0:42",
      handle: "@northstar.pod",
      caption: "Talking head retention edit — J-cuts, B-roll & clean foley",
      poster: "./assets/cut-documentary.jpg",
      videoUrl: "",
      likes: "64.9k",
      commentsCount: "914",
      sharesCount: "4.8k",
      comments: [
        { user: "ryanframe", text: "The opener made me stop scrolling instantly.", time: "7h", likes: "32", replies: "5", tint: "#B6548D" },
        { user: "samir.yt", text: "Zero dead air, captions are crisp without clutter.", time: "5h", likes: "18", replies: "", tint: "#DB6D2F" }
      ]
    }
  ],

  // (05) SERVICES — Alternating Editorial Rows
  services: [
    {
      code: "01",
      title: "Talking Head & YouTube",
      detail:
        "Creator essays, podcasts, and founder channels structured around strong 15-second hooks, J/L-cuts, and clean visual B-roll.",
      poster: "./assets/cut-documentary.jpg"
    },
    {
      code: "02",
      title: "Real Estate Walkthroughs",
      detail:
        "Luxury residential and architectural tours paced with smooth gimbal speed ramps, natural daylight grading, and spatial room sound.",
      poster: "./assets/cut-brandfilm.jpg"
    },
    {
      code: "03",
      title: "Short-form Reels",
      detail:
        "9:16 retention cuts for Instagram, Shorts, and TikTok — engineered frame by frame for thumb-stop openers and clean typography.",
      poster: "./assets/cut-musicvideo.jpg"
    },
    {
      code: "04",
      title: "Colour Grade & Motion",
      detail:
        "Log footage graded in DaVinci Resolve alongside custom lower-thirds, kinetic titles, and broadcast loudness audio mastering.",
      poster: "./assets/hero-suite.jpg"
    }
  ],

  // (06) ABOUT — Rolling Credits
  credits: [
    { role: "EDIT", person: "Shiv Procha" },
    { role: "GRADE", person: "Shiv Procha" },
    { role: "SOUND", person: "Shiv Procha" },
    { role: "TITLES", person: "Shiv Procha" },
    { role: "MOTION", person: "Shiv Procha" },
    { role: "PACING", person: "Still Shiv" }
  ],

  // (07) RATES
  rates: [
    {
      code: "01",
      name: "One Cut",
      desc: "A single talking-head video, real estate tour, or brand film — edited, sound-mixed, and graded.",
      meta: "RUNTIME 01:00 – 15:00",
      priceLabel: "FROM",
      price: "$350",
      formatValue: "Talking Head / YouTube"
    },
    {
      code: "02",
      name: "Monthly Retainer",
      desc: "Dedicated monthly slate: 4 long-form cuts plus 8 vertical reels with priority 48h turnaround.",
      meta: "SLATE — 12 CUTS / MONTH",
      priceLabel: "FROM · MONTHLY",
      price: "$2,200",
      formatValue: "Short-Form Retainer"
    },
    {
      code: "03",
      name: "Real Estate Day Pack",
      desc: "Full property walkthrough master (16:9) plus 2 vertical Reels cutdowns ready for listings & ads.",
      meta: "DELIVERY — 48–72 HRS",
      priceLabel: "PER PROPERTY",
      price: "$450",
      formatValue: "Real Estate Walkthrough"
    }
  ],

  // (08) CLIENT REVIEWS
  testimonials: [
    {
      quote:
        "Our talking-head retention jumped immediately once Shiv rebuilt our openers and B-roll pacing. Every cut earns its second.",
      author: "Kabir Malhotra",
      role: "FOUNDER — NORTHSTAR ORIGINALS"
    },
    {
      quote:
        "Our luxury property walkthroughs finally feel editorial instead of generic slideshow tours. Delivered 16:9 and Reels ahead of launch.",
      author: "Tara Deshmukh",
      role: "PARTNER — SKYLINE ESTATES"
    },
    {
      quote:
        "Rare combination of taste, speed, and sound discipline. Sent raw rushes Tuesday night and screened a locked cut Thursday morning.",
      author: "Rohan Kapoor",
      role: "DIRECTOR — KURODA CAMPAIGN"
    }
  ],

  footerMetrics: [
    { code: "01", value: "24H", label: "REPLY TIME" },
    { code: "02", value: "02", label: "REVISION ROUNDS" },
    { code: "03", value: "98%", label: "ON-TIME DELIVERY" },
    { code: "04", value: "48H", label: "FIRST CUT" }
  ]
};
