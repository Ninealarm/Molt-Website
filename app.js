/* ==========================================================================
   MOLT — Functional Client Engine (v3)
   Native Molt Accounts (Email-Ready) • Live Workbenches • Masonry Discovery
   Art Shorts • 1-on-1 DMs & Art Groups • 3-Stage Escrow Vault
   ========================================================================== */

const STORAGE_KEY = "molt_platform_state_v3";
const USD_RATE = 84;

/* ==================== INITIAL SEED DATA ==================== */
function createSeedState() {
  return {
    currentHandle: "arjun_visuals",
    currency: "INR",
    accounts: [
      {
        handle: "arjun_visuals",
        name: "Arjun Art Studio",
        password: "molt",
        role: "Artist & Collector",
        bio: "Traditional watercolor & anime illustrator. Layering pigments, markers, and dynamic lighting.",
        email: null,
        emailVerified: false,
        authProvider: "molt-native",
        status: "online",
        avatarBg: "linear-gradient(135deg, #ff4d00, #ffb800)",
        followers: ["kaze_ink", "tara_warli", "maya_brand"],
        following: ["kaze_ink", "vaidehi_folk"],
        walletInr: 4850,
        slotsText: "2 of 3 Slots Open",
        tiers: [
          { title: "Sketch & Lineart Bust", desc: "2 free revisions • 300 DPI calibrated scan", priceInr: 900 },
          { title: "Watercolor / Marker Portrait", desc: "Full pigment layering • Digital + optional courier", priceInr: 1800 },
          { title: "Commercial Keyframe / Cover", desc: "Full business rights PDF + source files", priceInr: 4200 }
        ],
        boards: [
          { id: "b1", name: "Dynamic Lighting Refs", artIds: [1, 4] },
          { id: "b2", name: "Indian Folk & Motifs", artIds: [2, 3] }
        ]
      },
      {
        handle: "kaze_ink",
        name: "Kaze Ink Studio",
        password: "molt",
        role: "Artist",
        bio: "Heavy-body acrylics & shonen character key frames. 100% hand-painted.",
        email: null,
        emailVerified: false,
        authProvider: "molt-native",
        status: "online",
        avatarBg: "linear-gradient(135deg, #f97316, #ef4444)",
        followers: ["arjun_visuals", "maya_brand"],
        following: ["arjun_visuals"],
        walletInr: 6200,
        slotsText: "1 of 3 Slots Open",
        tiers: [
          { title: "Acrylic Character Study", desc: "Cold-press paper • 2 free sketch revisions", priceInr: 1800 },
          { title: "Full Action Scene", desc: "High-res scan + optional physical framing", priceInr: 3400 }
        ],
        boards: [{ id: "bk1", name: "Flame & Glow Studies", artIds: [1] }]
      },
      {
        handle: "tara_warli",
        name: "Tara Warli Craft",
        password: "molt",
        role: "Artist",
        bio: "Preserving traditional Sahyadri Warli storytelling on natural terracotta & canvas.",
        email: null,
        emailVerified: false,
        authProvider: "molt-native",
        status: "idle",
        avatarBg: "linear-gradient(135deg, #b45309, #f59e0b)",
        followers: ["arjun_visuals", "vaidehi_folk"],
        following: ["vaidehi_folk"],
        walletInr: 3900,
        slotsText: "2 of 4 Slots Open",
        tiers: [
          { title: "Custom Warli Wall Panel", desc: "Hand-painted acrylic on canvas • Ships nationwide", priceInr: 2400 }
        ],
        boards: [{ id: "bt1", name: "Geometric Borders", artIds: [2] }]
      },
      {
        handle: "vaidehi_folk",
        name: "Vaidehi Mithila Art",
        password: "molt",
        role: "Artist",
        bio: "Kachni nib-pen linework & natural watercolor cake Madhubani compositions.",
        email: null,
        emailVerified: false,
        authProvider: "molt-native",
        status: "online",
        avatarBg: "linear-gradient(135deg, #e11d48, #fbbf24)",
        followers: ["arjun_visuals", "tara_warli"],
        following: ["tara_warli"],
        walletInr: 7100,
        slotsText: "1 of 2 Slots Open",
        tiers: [
          { title: "Mithila Mandala Illustration", desc: "Fine-liner + watercolor cakes • Commercial option", priceInr: 3200 }
        ],
        boards: []
      },
      {
        handle: "zen_markers",
        name: "Zen Marker Works",
        password: "molt",
        role: "Artist",
        bio: "Alcohol markers & crisp ink character illustrations. Open for OC & streamer commissions.",
        email: null,
        emailVerified: false,
        authProvider: "molt-native",
        status: "busy",
        avatarBg: "linear-gradient(135deg, #ec4899, #8b5cf6)",
        followers: ["arjun_visuals"],
        following: ["kaze_ink"],
        walletInr: 2500,
        slotsText: "3 of 3 Slots Open",
        tiers: [
          { title: "Alcohol Marker Half-Body", desc: "200 GSM marker paper • Scanned at 600 DPI", priceInr: 1500 }
        ],
        boards: []
      },
      {
        handle: "maya_brand",
        name: "Maya • Indie Tea Founder",
        password: "molt",
        role: "Client / Business",
        bio: "Looking for authentic human-made packaging art, mascots, and folk motifs for my brand.",
        email: null,
        emailVerified: false,
        authProvider: "molt-native",
        status: "online",
        avatarBg: "linear-gradient(135deg, #10b981, #06b6d4)",
        followers: [],
        following: ["arjun_visuals", "kaze_ink", "vaidehi_folk"],
        walletInr: 12000,
        slotsText: "Hiring Artists",
        tiers: [],
        boards: [{ id: "bm1", name: "Packaging Shortlist", artIds: [2, 3] }]
      }
    ],

    artworks: [
      {
        id: 1,
        title: "Blazing Resolve — Flame Hair Study",
        artistHandle: "kaze_ink",
        approach: "Traditional",
        form: "Anime",
        medium: "Acrylic",
        baseInr: 1800,
        aspectHeight: 330,
        motif: "flame",
        palette: ["#ff4500", "#ff9e00", "#1a0800"],
        supplies: "180ml Acrylic Tubes, 200 GSM Cold Press",
        proofNote: "Angled desk photo verified: pencil construction lines + warm underpainting.",
        customImage: null,
        customProofImage: null,
        likes: ["arjun_visuals", "maya_brand"],
        comments: [
          { id: "c1", author: "arjun_visuals", text: "The warm rim light around the hair tips pops cleanly.", time: "2h ago" }
        ]
      },
      {
        id: 2,
        title: "Sahyadri Harvest Circle — Terracotta",
        artistHandle: "tara_warli",
        approach: "Traditional",
        form: "Warli",
        medium: "Acrylic",
        baseInr: 2400,
        aspectHeight: 235,
        motif: "warli",
        palette: ["#7c2d12", "#f5efe6", "#2a0e05"],
        supplies: "Matte Terracotta Base, Fine Round Brush #0",
        proofNote: "Raw white chalk guide circles photographed before detailing.",
        customImage: null,
        customProofImage: null,
        likes: ["arjun_visuals", "vaidehi_folk", "maya_brand"],
        comments: [
          { id: "c2", author: "maya_brand", text: "Would love this style for our herbal tea tin sleeve!", time: "5h ago" }
        ]
      },
      {
        id: 3,
        title: "Mithila Lotus & Peacock Kachni",
        artistHandle: "vaidehi_folk",
        approach: "Traditional",
        form: "Madhubani",
        medium: "Watercolor",
        baseInr: 3200,
        aspectHeight: 360,
        motif: "madhubani",
        palette: ["#dc2626", "#facc15", "#0f172a"],
        supplies: "48 Solid Watercolor Cakes, Waterproof 0.1 Fineliner",
        proofNote: "Uncolored nib-pen Kachni hatching verified on desk.",
        customImage: null,
        customProofImage: null,
        likes: ["tara_warli", "maya_brand"],
        comments: []
      },
      {
        id: 4,
        title: "Crimson Dusk — Action Keyframe",
        artistHandle: "zen_markers",
        approach: "Traditional",
        form: "Anime",
        medium: "Alcohol Markers",
        baseInr: 1500,
        aspectHeight: 270,
        motif: "anime",
        palette: ["#f43f5e", "#38bdf8", "#1e1b4b"],
        supplies: "48pc Alcohol Markers, White Gel Pen",
        proofNote: "Blue non-photo pencil pose grid + bleed-proof marker pad verified.",
        customImage: null,
        customProofImage: null,
        likes: ["arjun_visuals"],
        comments: []
      },
      {
        id: 5,
        title: "Chiaroscuro Study — Rainlight",
        artistHandle: "arjun_visuals",
        approach: "Traditional",
        form: "Realism",
        medium: "Charcoal",
        baseInr: 2100,
        aspectHeight: 310,
        motif: "charcoal",
        palette: ["#3f3f46", "#d4d4d8", "#09090b"],
        supplies: "Compressed Charcoal, Kneaded Eraser, Toned Paper",
        proofNote: "Willow charcoal shadow block-in photographed in studio lighting.",
        customImage: null,
        customProofImage: null,
        likes: ["kaze_ink"],
        comments: []
      },
      {
        id: 6,
        title: "Golden Sunburst — Watercolor Wash",
        artistHandle: "arjun_visuals",
        approach: "Traditional",
        form: "Anime",
        medium: "Watercolor",
        baseInr: 1650,
        aspectHeight: 250,
        motif: "watercolor",
        palette: ["#ff6b00", "#fde047", "#311005"],
        supplies: "48 Watercolor Cake Palette, Waterbrush & Colored Pencils",
        proofNote: "Pencil line art + wet-on-wet first hair wash verified.",
        customImage: null,
        customProofImage: null,
        likes: ["kaze_ink", "zen_markers"],
        comments: []
      },
      {
        id: 7,
        title: "Obsidian Citadel — Skybridge Concept",
        artistHandle: "kaze_ink",
        approach: "Digital",
        form: "Concept",
        medium: "Digital Brush",
        baseInr: 3800,
        aspectHeight: 225,
        motif: "concept",
        palette: ["#0ea5e9", "#f97316", "#09090b"],
        supplies: "Custom Textured Oil Brush • Raw .PSD Layer Tree Verified",
        proofNote: "3-point perspective wireframe & grayscale value pass verified.",
        customImage: null,
        customProofImage: null,
        likes: ["arjun_visuals"],
        comments: []
      },
      {
        id: 8,
        title: "Botanical Amber — Colored Pencil Study",
        artistHandle: "vaidehi_folk",
        approach: "Traditional",
        form: "Realism",
        medium: "Colored Pencils",
        baseInr: 1950,
        aspectHeight: 295,
        motif: "botanical",
        palette: ["#ea580c", "#84cc16", "#14261c"],
        supplies: "Wax-Core Colored Pencils on Heavyweight Sketchbook",
        proofNote: "Light graphite silhouette + 3-layer burnishing stage verified.",
        customImage: null,
        customProofImage: null,
        likes: ["tara_warli"],
        comments: []
      }
    ],

    workbenches: [
      {
        id: "wb1",
        artistHandle: "arjun_visuals",
        title: "Rengoku Haori & Flame Hair",
        stage: "Hair Wash & Layering",
        percent: 68,
        medium: "Watercolor + Colored Pencils",
        note: "Finished crisp line art and built the yellow-to-vermilion hair gradient on plastic palette. Starting dark cloak folds next.",
        palette: ["#ff4d00", "#fbbf24", "#1c0a02"],
        motif: "flame",
        customImage: null,
        updated: "12m ago"
      },
      {
        id: "wb2",
        artistHandle: "tara_warli",
        title: "Monsoon Village Dance Canvas",
        stage: "White Pigment Detailing",
        percent: 82,
        medium: "Acrylic on Terracotta",
        note: "Outer tribal border complete. Adding rhythmic drum figures around the center tree.",
        palette: ["#7c2d12", "#f5efe6", "#270f05"],
        motif: "warli",
        customImage: null,
        updated: "28m ago"
      },
      {
        id: "wb3",
        artistHandle: "vaidehi_folk",
        title: "Peacock Feather Kachni Pass",
        stage: "Fine-Liner Hatching",
        percent: 45,
        medium: "Watercolor Cakes + 0.1 Nib",
        note: "Doing freehand parallel hatching inside the tail plumes before applying crimson wash.",
        palette: ["#e11d48", "#fbbf24", "#0f172a"],
        motif: "madhubani",
        customImage: null,
        updated: "1h ago"
      },
      {
        id: "wb4",
        artistHandle: "zen_markers",
        title: "Cyber Ronin Promo Sheet",
        stage: "Marker Blending",
        percent: 55,
        medium: "Alcohol Markers",
        note: "Testing magenta-to-cyan bounce lighting on the jacket collar before white gel highlights.",
        palette: ["#ec4899", "#38bdf8", "#1e1b4b"],
        motif: "anime",
        customImage: null,
        updated: "2h ago"
      }
    ],

    shorts: [
      {
        id: "s1",
        title: "Peeling Masking Tape — Sunset Flame Acrylics",
        artistHandle: "kaze_ink",
        artId: 1,
        medium: "Acrylic Paint",
        supplies: "180ml Acrylic Tubes • Flat #6 & Liner #0",
        palette: ["#ff4500", "#ff9e00", "#1a0800"],
        motif: "flame",
        customImage: null,
        stages: [
          "1. Raw Graphite Silhouette & Flow Lines",
          "2. Warm Ochre & Vermilion Base Coat",
          "3. Heavy-Body Highlight Strokes",
          "4. Crisp Tape Peel & Studio Varnish"
        ],
        likes: ["arjun_visuals", "maya_brand"],
        comments: [
          { id: "sc1", author: "zen_markers", text: "That edge crispness after the tape peel is unbeatable.", time: "1h ago" }
        ]
      },
      {
        id: "s2",
        title: "Freehand Kachni Linework — Zero Ruler",
        artistHandle: "vaidehi_folk",
        artId: 3,
        medium: "Watercolor & Ink",
        supplies: "48 Watercolor Cakes • 0.1mm Waterproof Nib",
        palette: ["#dc2626", "#facc15", "#0f172a"],
        motif: "madhubani",
        customImage: null,
        stages: [
          "1. Center Lotus Compass Mark",
          "2. Double-Line Mithila Border",
          "3. Layered Pigment Cake Glaze",
          "4. Final Gold Accents & Signature"
        ],
        likes: ["arjun_visuals", "tara_warli"],
        comments: [
          { id: "sc2", author: "tara_warli", text: "Steadiest hand on Molt!", time: "3h ago" }
        ]
      },
      {
        id: "s3",
        title: "3-Tone Alcohol Marker Shadow Blending",
        artistHandle: "zen_markers",
        artId: 4,
        medium: "Alcohol Markers",
        supplies: "48pc Brush Alcohol Markers • 200 GSM Pad",
        palette: ["#f43f5e", "#38bdf8", "#1e1b4b"],
        motif: "anime",
        customImage: null,
        stages: [
          "1. Dynamic Action Pose Construction",
          "2. Weighted Ink Lineart",
          "3. Wet-on-Wet Midtone to Shadow Blend",
          "4. Rim Light & White Gel Sparks"
        ],
        likes: ["kaze_ink"],
        comments: []
      }
    ],

    escrowContracts: [
      {
        id: "ESC-401",
        title: "Anime Action Bust — Acrylic Scan",
        clientHandle: "arjun_visuals",
        artistHandle: "kaze_ink",
        totalInr: 2700,
        license: "Small Creator (+50%)",
        delivery: "High-Res Color-Calibrated Scan",
        currentStage: 1, // 1=Sketch, 2=Base, 3=Final, 4=Completed
        createdAt: "Today"
      },
      {
        id: "ESC-402",
        title: "Tea Tin Folk Motif — Full Commercial",
        clientHandle: "maya_brand",
        artistHandle: "arjun_visuals",
        totalInr: 4500,
        license: "Full Business (+150%)",
        delivery: "High-Res Scan + Source Layers",
        currentStage: 2,
        createdAt: "Yesterday"
      }
    ],

    threads: [
      {
        id: "th_dm_kaze",
        type: "dm",
        name: null,
        topic: "Commission & Sketch Review",
        members: ["arjun_visuals", "kaze_ink"],
        unreadBy: {},
        messages: [
          {
            id: "m1",
            sender: "kaze_ink",
            text: "Hey! Thanks for locking the escrow vault for the Anime Action Bust. I'm starting the rough pose thumbnails now.",
            time: "10:14 AM",
            reactions: { "🔥": ["arjun_visuals"] },
            replyTo: null,
            escrowId: "ESC-401"
          },
          {
            id: "m2",
            sender: "kaze_ink",
            text: "Uploaded the Stage 1 watermarked sketch preview below. Let me know if you want the shoulder angle steeper before I lock lineart!",
            time: "10:42 AM",
            reactions: {},
            replyTo: null,
            wipPreview: { label: "Stage 1 Sketch — Watermarked", palette: ["#ff4500", "#ff9e00", "#1a0800"] }
          },
          {
            id: "m3",
            sender: "arjun_visuals",
            text: "The silhouette and flame flow look sharp. Going to inspect it once more and release Stage 1 right from this thread.",
            time: "10:45 AM",
            reactions: { "🎨": ["kaze_ink"] },
            replyTo: null
          }
        ]
      },
      {
        id: "th_dm_maya",
        type: "dm",
        name: null,
        topic: "Business Commission",
        members: ["arjun_visuals", "maya_brand"],
        unreadBy: { arjun_visuals: 1 },
        messages: [
          {
            id: "m4",
            sender: "maya_brand",
            text: "Hi Arjun! Loved the Stage 1 sketch for our tea tin motif. Escrow Stage 2 is ready whenever you share the color wash.",
            time: "Yesterday",
            reactions: {},
            replyTo: null,
            escrowId: "ESC-402"
          }
        ]
      },
      {
        id: "th_grp_trad",
        type: "group",
        name: "Traditional Pigment Guild",
        topic: "Watercolor, Acrylic & Paper Critique",
        members: ["arjun_visuals", "kaze_ink", "tara_warli", "vaidehi_folk"],
        unreadBy: { arjun_visuals: 2 },
        messages: [
          {
            id: "mg1",
            sender: "vaidehi_folk",
            text: "Tip for anyone using solid watercolor cakes on 200 GSM paper: pre-wet each cake with two drops of clean water 3 minutes before painting so colors lift cleanly.",
            time: "09:20 AM",
            reactions: { "🙌": ["tara_warli", "arjun_visuals"] },
            replyTo: null
          },
          {
            id: "mg2",
            sender: "tara_warli",
            text: "Drop your current desk WIPs here if you want honest lighting or contrast feedback before final varnish!",
            time: "09:26 AM",
            reactions: { "🔥": ["kaze_ink"] },
            replyTo: null
          }
        ]
      }
    ]
  };
}

/* ==================== STATE MANAGEMENT ==================== */
let state = loadState();
let ui = {
  activeView: "explore",
  filters: { approach: "all", form: "all", medium: "all", search: "" },
  filtersOpen: true,
  shortIndex: 0,
  shortStage: 3,
  chatFilter: "all",
  activeThreadId: state.threads[0]?.id || null,
  replyTarget: null,
  profileSubtab: "portfolio",
  viewingProfileHandle: null,
  detailArtId: null,
  detailProofMode: false,
  boardTargetArtId: null,
  createMode: "art",
  commTargetArtId: null,
  commLicenseMult: 1
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.accounts) && Array.isArray(parsed.artworks)) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Could not load saved Molt state, resetting to seed:", e);
  }
  return createSeedState();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    showToast("Storage limit reached for large images — consider smaller uploads.", null);
  }
}

/* ==================== HELPERS ==================== */
function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getCurrentAccount() {
  return state.accounts.find((a) => a.handle === state.currentHandle) || state.accounts[0];
}

function getAccount(handle) {
  return (
    state.accounts.find((a) => a.handle === handle) || {
      handle,
      name: "@" + handle,
      role: "Artist",
      status: "online",
      avatarBg: "linear-gradient(135deg, #ff4d00, #ffb800)",
      followers: [],
      following: [],
      tiers: [],
      boards: []
    }
  );
}

function formatMoney(inr) {
  if (state.currency === "INR") {
    return `₹${Math.round(inr).toLocaleString("en-IN")}`;
  }
  return `$${Math.max(4, Math.round(inr / USD_RATE))}`;
}

function nowTimeStr() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function avatarHtml(account, size = "sm", showStatus = false) {
  const initial = (account.name || account.handle || "M").trim().charAt(0).toUpperCase();
  const bg = account.avatarBg || "var(--ember-grad)";
  const statusDot = showStatus ? `<span class="status-dot ${account.status || "online"}"></span>` : "";
  return `<div class="avatar-circle ${size}" style="background:${bg}">${esc(initial)}${statusDot}</div>`;
}

// Compress uploaded image files via Canvas so real photos save reliably in localStorage
function compressImageFile(file, maxDim = 760) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => resolve(ev.target.result);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ==================== GENERATIVE STUDIO ART SVGS ==================== */
function renderArtworkMedia(art, isProof = false, customHeight = null) {
  if (isProof && art.customProofImage) {
    return `<img src="${art.customProofImage}" alt="Raw Proof-of-Craft for ${esc(art.title)}" style="${customHeight ? `height:${customHeight}px;` : ""}" />`;
  }
  if (!isProof && art.customImage) {
    return `<img src="${art.customImage}" alt="${esc(art.title)}" style="${customHeight ? `height:${customHeight}px;` : ""}" />`;
  }

  const h = customHeight || art.aspectHeight || 280;
  const [c1, c2, c3] = art.palette || ["#ff4d00", "#ff9e00", "#111218"];
  const uid = `art-${art.id || Math.floor(Math.random() * 9999)}-${isProof ? "p" : "f"}-${Math.floor(Math.random() * 999)}`;

  if (isProof) {
    return `
      <svg viewBox="0 0 400 ${h}" width="100%" height="${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="${h}" fill="#f3efe6" />
        <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="5,5" opacity="0.65">
          <line x1="200" y1="0" x2="200" y2="${h}" />
          <line x1="0" y1="${h / 2}" x2="400" y2="${h / 2}" />
        </g>
        <g fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round">
          <circle cx="200" cy="${h * 0.43}" r="${Math.min(72, h * 0.24)}" stroke-dasharray="7,4" />
          <path d="M120 ${h * 0.82} Q200 ${h * 0.54} 280 ${h * 0.82}" />
          <path d="M155 ${h * 0.36} L245 ${h * 0.36} M168 ${h * 0.48} Q200 ${h * 0.56} 232 ${h * 0.48}" opacity="0.7" />
        </g>
        <rect x="14" y="${h - 36}" width="250" height="24" rx="6" fill="rgba(15,23,42,0.86)" />
        <text x="24" y="${h - 20}" fill="#f8fafc" font-size="11" font-family="monospace">PROOF-OF-CRAFT • RAW SKETCH</text>
      </svg>
    `;
  }

  let motifLayer = "";
  if (art.motif === "warli") {
    motifLayer = `
      <g stroke="${c2}" stroke-width="2.5" fill="none" opacity="0.9">
        <circle cx="200" cy="${h * 0.5}" r="${Math.min(82, h * 0.34)}" stroke-dasharray="4,5" />
        <polygon points="200,${h * 0.34} 182,${h * 0.5} 218,${h * 0.5}" fill="${c2}" />
        <polygon points="200,${h * 0.66} 182,${h * 0.5} 218,${h * 0.5}" fill="${c2}" />
        <circle cx="200" cy="${h * 0.29}" r="7" fill="${c2}" />
        <path d="M150 ${h * 0.5} L170 ${h * 0.42} M250 ${h * 0.5} L230 ${h * 0.42}" />
        <rect x="18" y="18" width="364" height="${h - 36}" rx="8" stroke-dasharray="2,6" opacity="0.55" />
      </g>`;
  } else if (art.motif === "madhubani") {
    motifLayer = `
      <g stroke="${c2}" stroke-width="2" fill="none">
        <circle cx="200" cy="${h * 0.48}" r="78" fill="rgba(250,204,21,0.12)" />
        <circle cx="200" cy="${h * 0.48}" r="50" stroke-dasharray="3,3" />
        <path d="M200 ${h * 0.48 - 88} Q230 ${h * 0.48} 200 ${h * 0.48 + 88} Q170 ${h * 0.48} 200 ${h * 0.48 - 88} Z" fill="rgba(255,255,255,0.14)" />
        <path d="M112 ${h * 0.48} Q200 ${h * 0.48 - 30} 288 ${h * 0.48} Q200 ${h * 0.48 + 30} 112 ${h * 0.48} Z" fill="rgba(255,255,255,0.14)" />
        <circle cx="200" cy="${h * 0.48}" r="16" fill="${c2}" />
      </g>`;
  } else if (art.motif === "flame" || art.motif === "watercolor") {
    motifLayer = `
      <g>
        <path d="M200 ${h * 0.14} C265 ${h * 0.34} 295 ${h * 0.62} 252 ${h * 0.84} C225 ${h * 0.94} 175 ${h * 0.94} 148 ${h * 0.84} C105 ${h * 0.62} 135 ${h * 0.34} 200 ${h * 0.14} Z" fill="rgba(255,255,255,0.16)" />
        <path d="M200 ${h * 0.28} C238 ${h * 0.45} 252 ${h * 0.66} 226 ${h * 0.82} C208 ${h * 0.9} 192 ${h * 0.9} 174 ${h * 0.82} C148 ${h * 0.66} 162 ${h * 0.45} 200 ${h * 0.28} Z" fill="rgba(255,230,150,0.28)" />
        <circle cx="290" cy="${h * 0.26}" r="22" fill="rgba(255,255,255,0.14)" />
      </g>`;
  } else if (art.motif === "charcoal") {
    motifLayer = `
      <g>
        <ellipse cx="200" cy="${h * 0.44}" rx="64" ry="78" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.35)" stroke-width="2" />
        <path d="M138 ${h * 0.44} A64 78 0 0 0 262 ${h * 0.44} L200 ${h * 0.44} Z" fill="rgba(0,0,0,0.38)" />
        <line x1="90" y1="${h * 0.78}" x2="310" y2="${h * 0.78}" stroke="rgba(255,255,255,0.25)" stroke-width="2" />
      </g>`;
  } else {
    motifLayer = `
      <g>
        <polygon points="200,${h * 0.16} 290,${h * 0.74} 110,${h * 0.74}" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.38)" stroke-width="2" />
        <circle cx="200" cy="${h * 0.46}" r="46" fill="rgba(255,255,255,0.16)" />
        <line x1="60" y1="${h * 0.82}" x2="340" y2="${h * 0.28}" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
      </g>`;
  }

  return `
    <svg viewBox="0 0 400 ${h}" width="100%" height="${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="56%" stop-color="${c2}" />
          <stop offset="100%" stop-color="${c3}" />
        </linearGradient>
      </defs>
      <rect width="400" height="${h}" fill="url(#${uid})" />
      ${motifLayer}
    </svg>
  `;
}

/* ==================== TOAST FEEDBACK (PINTEREST UNDO) ==================== */
function showToast(message, undoCallback = null) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast-item";
  el.innerHTML = `<span>${esc(message)}</span>`;
  if (undoCallback) {
    const undoBtn = document.createElement("button");
    undoBtn.className = "toast-undo-btn";
    undoBtn.textContent = "Undo";
    undoBtn.onclick = () => {
      undoCallback();
      el.remove();
    };
    el.appendChild(undoBtn);
  }
  container.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

/* ==================== NAVIGATION & GLOBAL BAR ==================== */
window.switchView = function (viewName) {
  ui.activeView = viewName;
  document.querySelectorAll(".view-panel").forEach((panel) => panel.classList.add("hidden"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".rail-item").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
  });

  if (viewName === "explore") {
    renderWorkbenches();
    renderMasonryFeed();
  } else if (viewName === "shorts") {
    renderShortsView();
  } else if (viewName === "chat") {
    renderChatView();
  } else if (viewName === "escrow") {
    renderEscrowView();
  } else if (viewName === "profile") {
    if (!ui.viewingProfileHandle) ui.viewingProfileHandle = state.currentHandle;
    renderProfileView();
  }
};

window.toggleCurrency = function () {
  state.currency = state.currency === "INR" ? "USD" : "INR";
  saveState();
  syncRailAccount();
  refreshActiveView();
};

function syncRailAccount() {
  const me = getCurrentAccount();
  const avatar = document.getElementById("railUserAvatar");
  avatar.textContent = (me.name || me.handle).charAt(0).toUpperCase();
  avatar.style.background = me.avatarBg || "var(--ember-grad)";
  document.getElementById("railUserName").textContent = me.name;
  document.getElementById("railUserHandle").textContent = `@${me.handle}`;
  document.getElementById("currencyLabel").textContent = state.currency === "INR" ? "₹ INR" : "$ USD";

  // Unread messages count for current account
  const totalUnread = state.threads
    .filter((t) => t.members.includes(me.handle))
    .reduce((sum, t) => sum + (t.unreadBy?.[me.handle] || 0), 0);
  const unreadEl = document.getElementById("navUnreadBadge");
  unreadEl.textContent = totalUnread;
  unreadEl.classList.toggle("hidden", totalUnread === 0);

  // Active escrow contracts involving current account
  const activeEscrows = state.escrowContracts.filter(
    (c) => (c.clientHandle === me.handle || c.artistHandle === me.handle) && c.currentStage <= 3
  ).length;
  const escrowEl = document.getElementById("navEscrowBadge");
  escrowEl.textContent = activeEscrows;
  escrowEl.classList.toggle("hidden", activeEscrows === 0);
}

function refreshActiveView() {
  switchView(ui.activeView);
}

/* ==================== VIEW 1: EXPLORE, WORKBENCHES & MASONRY ==================== */
window.toggleFilterDrawer = function () {
  ui.filtersOpen = !ui.filtersOpen;
  document.getElementById("filterDrawer").classList.toggle("hidden", !ui.filtersOpen);
};

window.clearSearch = function () {
  ui.filters.search = "";
  document.getElementById("globalSearchInput").value = "";
  document.getElementById("clearSearchBtn").classList.add("hidden");
  renderMasonryFeed();
};

function updateFilterCountBadge() {
  let count = 0;
  if (ui.filters.approach !== "all") count++;
  if (ui.filters.form !== "all") count++;
  if (ui.filters.medium !== "all") count++;
  const badge = document.getElementById("activeFilterCount");
  badge.textContent = count;
  badge.classList.toggle("hidden", count === 0);
}

function renderWorkbenches() {
  const strip = document.getElementById("workbenchStrip");
  strip.innerHTML = state.workbenches
    .map((wb) => {
      const artist = getAccount(wb.artistHandle);
      const thumb = wb.customImage
        ? `<img src="${wb.customImage}" alt="${esc(wb.title)}" />`
        : renderArtworkMedia({ id: wb.id, palette: wb.palette, motif: wb.motif, title: wb.title }, false, 70);
      return `
        <article class="wb-card" onclick="openWipModal('${wb.id}')">
          <div class="wb-thumb">${thumb}</div>
          <div class="wb-meta">
            <div class="wb-artist-row">
              <span class="live-pulse"></span>
              <span>@${esc(artist.handle)}</span>
            </div>
            <span class="wb-stage-tag">${esc(wb.stage)} • ${wb.percent}%</span>
            <span class="wb-medium-tag">${esc(wb.medium)} • ${esc(wb.updated)}</span>
            <div class="wb-progress-bar">
              <div class="wb-progress-fill" style="width:${wb.percent}%"></div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

window.openWipModal = function (wbId) {
  const wb = state.workbenches.find((w) => w.id === wbId);
  if (!wb) return;
  const artist = getAccount(wb.artistHandle);
  document.getElementById("wipModalTitle").textContent = wb.title;
  const media = wb.customImage
    ? `<img src="${wb.customImage}" style="width:100%; max-height:300px; object-fit:cover; border-radius:14px;" />`
    : `<div style="border-radius:14px; overflow:hidden;">${renderArtworkMedia({ id: wb.id, palette: wb.palette, motif: wb.motif, title: wb.title }, false, 240)}</div>`;

  document.getElementById("wipModalBody").innerHTML = `
    ${media}
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
      <div style="display:flex; align-items:center; gap:10px; cursor:pointer;" onclick="closeModal('wipModal'); openStudioProfileByHandle('${esc(artist.handle)}')">
        ${avatarHtml(artist, "sm", true)}
        <div>
          <strong>${esc(artist.name)}</strong>
          <div class="section-sub">@${esc(artist.handle)} • ${esc(wb.medium)}</div>
        </div>
      </div>
      <span class="role-badge">${esc(wb.stage)} (${wb.percent}%)</span>
    </div>
    <p style="font-size:13px; color:var(--text-secondary); background:var(--bg-panel); padding:12px; border-radius:12px; border:1px solid var(--hairline);">
      "${esc(wb.note)}"
    </p>
    <div class="wb-progress-bar" style="height:7px;">
      <div class="wb-progress-fill" style="width:${wb.percent}%"></div>
    </div>
    <div style="display:flex; gap:10px; margin-top:4px;">
      <button class="btn-ember" style="flex:1;" onclick="closeModal('wipModal'); startOrOpenDm('${esc(artist.handle)}', 'Saw your live workbench (${esc(wb.title)}) — love the progress!')">
        Message Artist About This WIP
      </button>
      <button class="btn-subtle" onclick="closeModal('wipModal'); openStudioProfileByHandle('${esc(artist.handle)}')">
        Visit Studio
      </button>
    </div>
  `;
  document.getElementById("wipModal").classList.remove("hidden");
};

function isArtSavedByCurrentUser(artId) {
  const me = getCurrentAccount();
  return (me.boards || []).some((b) => b.artIds.includes(artId));
}

function renderMasonryFeed() {
  const feed = document.getElementById("masonryFeed");
  const q = ui.filters.search.trim().toLowerCase();

  const list = state.artworks.filter((art) => {
    const mA = ui.filters.approach === "all" || art.approach === ui.filters.approach;
    const mF = ui.filters.form === "all" || art.form === ui.filters.form;
    const mM = ui.filters.medium === "all" || art.medium === ui.filters.medium;
    const mS =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.form.toLowerCase().includes(q) ||
      art.medium.toLowerCase().includes(q) ||
      art.approach.toLowerCase().includes(q) ||
      art.artistHandle.toLowerCase().includes(q) ||
      (art.supplies || "").toLowerCase().includes(q);
    return mA && mF && mM && mS;
  });

  document.getElementById("feedResultsMeta").textContent =
    list.length === state.artworks.length
      ? `Showing all ${list.length} human-verified artworks`
      : `Filtered: ${list.length} of ${state.artworks.length} artworks`;

  if (list.length === 0) {
    feed.innerHTML = `<div style="padding:36px 0; color:var(--text-muted);">No human artworks match those exact filters. Reset one filter chip to explore more craft.</div>`;
    return;
  }

  feed.innerHTML = list
    .map((art) => {
      const artist = getAccount(art.artistHandle);
      const saved = isArtSavedByCurrentUser(art.id);
      return `
        <article class="pin-card">
          <div class="pin-media-wrap" onclick="openArtDetail(${art.id})">
            ${renderArtworkMedia(art, false)}
            <div class="pin-overlay">
              <div class="pin-top-actions">
                <span class="pin-btn">${esc(art.form)} • ${esc(art.medium)}</span>
                <button class="pin-btn ${saved ? "saved" : "primary"}" onclick="event.stopPropagation(); openBoardModal(${art.id})">
                  ${saved ? "✓ Saved" : "Save"}
                </button>
              </div>
              <div class="pin-bottom-actions">
                <button class="pin-btn" onclick="event.stopPropagation(); openArtDetail(${art.id}, true)">
                  Inspect Sketch
                </button>
                <button class="pin-btn" onclick="event.stopPropagation(); shareArtToChat(${art.id})">
                  Send to Chat
                </button>
              </div>
            </div>
          </div>

          <div class="pin-footer">
            <div class="pin-title" onclick="openArtDetail(${art.id})">${esc(art.title)}</div>
            <div class="pin-artist-mini">
              <div class="pin-artist-left" style="cursor:pointer;" onclick="openStudioProfileByHandle('${esc(artist.handle)}')">
                ${avatarHtml(artist, "xs", false)}
                <span>@${esc(artist.handle)}</span>
              </div>
              <span class="pin-price-chip">From ${formatMoney(art.baseInr)}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==================== ARTWORK LIGHTBOX & COMMENTS ==================== */
window.openArtDetail = function (artId, startInProof = false) {
  ui.detailArtId = artId;
  ui.detailProofMode = startInProof;
  renderArtDetailModal();
  document.getElementById("artDetailModal").classList.remove("hidden");
};

window.toggleArtProof = function (isProof) {
  ui.detailProofMode = isProof;
  renderArtDetailModal();
};

function renderArtDetailModal() {
  const art = state.artworks.find((a) => a.id === ui.detailArtId);
  if (!art) return;
  const artist = getAccount(art.artistHandle);
  const me = getCurrentAccount();
  const isLiked = (art.likes || []).includes(me.handle);
  const isFollowing = (me.following || []).includes(artist.handle);
  const isOwn = artist.handle === me.handle;

  const commentsHtml = (art.comments || []).length
    ? art.comments
        .map((c) => {
          const author = getAccount(c.author);
          return `
            <div class="comment-item">
              ${avatarHtml(author, "xs", false)}
              <div class="comment-body">
                <div><span class="comment-author">@${esc(author.handle)}</span><span class="comment-time">${esc(c.time)}</span></div>
                <div class="comment-text">${esc(c.text)}</div>
              </div>
            </div>`;
        })
        .join("")
    : `<p class="section-sub">No comments yet. Compliment the brushwork or ask about supplies.</p>`;

  document.getElementById("artDetailContent").innerHTML = `
    <div class="art-detail-media">
      ${renderArtworkMedia(art, ui.detailProofMode, 430)}
      <div class="proof-toggle-bar">
        <button class="proof-pill ${!ui.detailProofMode ? "active" : ""}" onclick="toggleArtProof(false)">Final Artwork</button>
        <button class="proof-pill ${ui.detailProofMode ? "active" : ""}" onclick="toggleArtProof(true)">Raw Proof-of-Craft</button>
      </div>
      <p class="section-sub" style="margin-top:8px; text-align:center;">${esc(art.proofNote)}</p>
    </div>

    <div class="art-detail-sidebar">
      <div class="art-detail-head">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px; cursor:pointer;" onclick="closeModal('artDetailModal'); openStudioProfileByHandle('${esc(artist.handle)}')">
            ${avatarHtml(artist, "sm", true)}
            <div>
              <strong>${esc(artist.name)}</strong>
              <div class="section-sub">@${esc(artist.handle)} • ${esc(artist.slotsText || "Open")}</div>
            </div>
          </div>
          ${
            !isOwn
              ? `<button class="${isFollowing ? "btn-subtle" : "btn-ember"} btn-sm" onclick="toggleFollow('${esc(artist.handle)}')">${isFollowing ? "Following" : "Follow"}</button>`
              : `<span class="role-badge">Your Post</span>`
          }
        </div>

        <h3 style="font-size:17px;">${esc(art.title)}</h3>
        <div class="art-tags-row">
          <span class="art-tag">${esc(art.approach)}</span>
          <span class="art-tag">${esc(art.form)}</span>
          <span class="art-tag">${esc(art.medium)}</span>
          <span class="art-tag">Supplies: ${esc(art.supplies || "Traditional Studio")}</span>
        </div>

        <div class="art-detail-actions">
          ${
            !isOwn
              ? `<button class="btn-ember btn-sm" onclick="closeModal('artDetailModal'); openCommissionModal(${art.id})">Commission (${formatMoney(art.baseInr)})</button>
                 <button class="btn-subtle btn-sm" onclick="closeModal('artDetailModal'); startOrOpenDm('${esc(artist.handle)}')">Message</button>`
              : ""
          }
          <button class="btn-subtle btn-sm" onclick="toggleCraftLike(${art.id})">${isLiked ? "♥" : "♡"} ${(art.likes || []).length}</button>
          <button class="btn-subtle btn-sm" onclick="openBoardModal(${art.id})">Save to Board</button>
          <button class="btn-subtle btn-sm" onclick="shareArtToChat(${art.id})">Share in Chat</button>
        </div>
      </div>

      <div class="comments-list">${commentsHtml}</div>

      <form class="inline-comment-form" onsubmit="submitArtComment(event)">
        <input type="text" id="artDetailCommentInput" placeholder="Write a comment..." required />
        <button type="submit" class="btn-ember btn-sm">Post</button>
      </form>
    </div>
  `;
}

window.toggleCraftLike = function (artId) {
  const art = state.artworks.find((a) => a.id === artId);
  const me = getCurrentAccount();
  if (!art) return;
  const idx = art.likes.indexOf(me.handle);
  if (idx >= 0) art.likes.splice(idx, 1);
  else art.likes.push(me.handle);
  saveState();
  renderArtDetailModal();
};

window.submitArtComment = function (e) {
  e.preventDefault();
  const input = document.getElementById("artDetailCommentInput");
  const text = input.value.trim();
  if (!text) return;
  const art = state.artworks.find((a) => a.id === ui.detailArtId);
  art.comments.push({ id: "c" + Date.now(), author: state.currentHandle, text, time: "Just now" });
  saveState();
  renderArtDetailModal();
};

window.toggleFollow = function (targetHandle) {
  const me = getCurrentAccount();
  const target = getAccount(targetHandle);
  if (me.handle === targetHandle) return;
  const idx = me.following.indexOf(targetHandle);
  if (idx >= 0) {
    me.following.splice(idx, 1);
    target.followers = target.followers.filter((h) => h !== me.handle);
    showToast(`Unfollowed @${targetHandle}`);
  } else {
    me.following.push(targetHandle);
    if (!target.followers.includes(me.handle)) target.followers.push(me.handle);
    showToast(`Now following @${targetHandle}`);
  }
  saveState();
  if (!document.getElementById("artDetailModal").classList.contains("hidden")) renderArtDetailModal();
  if (ui.activeView === "profile") renderProfileView();
};

/* ==================== MOODBOARD FOLDERS + UNDO TOAST ==================== */
window.openBoardModal = function (artId) {
  ui.boardTargetArtId = artId;
  renderBoardModalOptions();
  document.getElementById("boardModal").classList.remove("hidden");
};

function renderBoardModalOptions() {
  const me = getCurrentAccount();
  const list = document.getElementById("boardOptionsList");
  const boards = me.boards || [];
  if (boards.length === 0) {
    list.innerHTML = `<p class="section-sub">No moodboards yet. Create your first folder below.</p>`;
    return;
  }
  list.innerHTML = boards
    .map((b) => {
      const hasIt = b.artIds.includes(ui.boardTargetArtId);
      return `
        <div class="board-option-row" onclick="saveArtToBoard('${b.id}')">
          <div>
            <strong>${esc(b.name)}</strong>
            <div class="section-sub">${b.artIds.length} pinned reference(s)</div>
          </div>
          <span class="${hasIt ? "shield-chip" : "btn-subtle btn-sm"}">${hasIt ? "✓ Saved" : "Save"}</span>
        </div>`;
    })
    .join("");
}

window.saveArtToBoard = function (boardId) {
  const me = getCurrentAccount();
  const board = me.boards.find((b) => b.id === boardId);
  if (!board) return;
  const artId = ui.boardTargetArtId;
  const exists = board.artIds.includes(artId);

  if (exists) {
    board.artIds = board.artIds.filter((id) => id !== artId);
    saveState();
    closeModal("boardModal");
    renderMasonryFeed();
    showToast(`Removed from "${board.name}"`, () => {
      board.artIds.push(artId);
      saveState();
      renderMasonryFeed();
    });
  } else {
    board.artIds.push(artId);
    saveState();
    closeModal("boardModal");
    renderMasonryFeed();
    showToast(`Saved to "${board.name}"`, () => {
      board.artIds = board.artIds.filter((id) => id !== artId);
      saveState();
      renderMasonryFeed();
    });
  }
};

window.createNewBoardAndSave = function (e) {
  e.preventDefault();
  const input = document.getElementById("newBoardNameInput");
  const name = input.value.trim();
  if (!name) return;
  const me = getCurrentAccount();
  const newBoard = { id: "b" + Date.now(), name, artIds: [ui.boardTargetArtId] };
  me.boards.push(newBoard);
  input.value = "";
  saveState();
  closeModal("boardModal");
  renderMasonryFeed();
  showToast(`Created board "${name}" & saved reference`, () => {
    me.boards = me.boards.filter((b) => b.id !== newBoard.id);
    saveState();
    renderMasonryFeed();
  });
};

/* ==================== VIEW 2: ART SHORTS ==================== */
function renderShortsView() {
  if (!state.shorts.length) return;
  const s = state.shorts[ui.shortIndex];
  const artist = getAccount(s.artistHandle);
  const me = getCurrentAccount();
  const isLiked = (s.likes || []).includes(me.handle);

  document.getElementById("shortsIndexLabel").textContent = `${ui.shortIndex + 1} / ${state.shorts.length}`;

  const visualHtml = s.customImage
    ? `<img src="${s.customImage}" alt="${esc(s.title)}" />`
    : renderArtworkMedia(
        {
          id: s.id,
          title: s.title,
          motif: s.motif,
          palette:
            ui.shortStage === 0
              ? ["#cbd5e1", "#94a3b8", "#334155"]
              : ui.shortStage === 1
              ? [s.palette[0], "#94a3b8", s.palette[2]]
              : s.palette
        },
        ui.shortStage === 0,
        675
      );

  document.getElementById("shortsPlayer").innerHTML = `
    <div class="short-visual">${visualHtml}</div>
    <div class="short-grad-top">
      <span class="shield-chip">Human Timelapse</span>
      <div class="short-stage-switcher">
        ${s.stages
          .map(
            (_, i) =>
              `<button class="short-stage-pill ${ui.shortStage === i ? "active" : ""}" onclick="setShortStage(${i})">S${i + 1}</button>`
          )
          .join("")}
      </div>
    </div>

    <div class="short-action-rail">
      <button class="short-action-btn ${isLiked ? "liked" : ""}" onclick="toggleShortLike()" title="Appreciate Craft">
        ${isLiked ? "♥" : "♡"}<small>${s.likes.length}</small>
      </button>
      <button class="short-action-btn" onclick="openBoardModal(${s.artId || 1})" title="Save Ref">
        ★<small>Save</small>
      </button>
      <button class="short-action-btn" onclick="shareArtToChat(${s.artId || 1})" title="Share to DM/Group">
        ✉<small>Share</small>
      </button>
      <button class="short-action-btn" onclick="openCommissionModal(${s.artId || 1})" title="Commission This Style">
        ⛨<small>Hire</small>
      </button>
    </div>

    <div class="short-meta-overlay">
      <div class="short-artist-row" style="cursor:pointer;" onclick="openStudioProfileByHandle('${esc(artist.handle)}')">
        ${avatarHtml(artist, "sm", true)}
        <strong>@${esc(artist.handle)}</strong>
      </div>
      <h3 style="font-size:16px;">${esc(s.title)}</h3>
      <span class="short-supplies-pill">${esc(s.stages[ui.shortStage])}</span>
      <div class="section-sub" style="color:#cbd5e1;">Supplies: ${esc(s.supplies)}</div>
    </div>
  `;

  document.getElementById("shortDetailsBody").innerHTML = `
    <strong>${esc(s.title)}</strong>
    <span>Medium: ${esc(s.medium)} • Artist: @${esc(artist.handle)}</span>
    <span style="color:var(--ember-3); font-weight:600;">Active Step: ${esc(s.stages[ui.shortStage])}</span>
    <div style="display:flex; gap:8px; margin-top:4px;">
      <button class="btn-ember btn-sm" onclick="setShortStage((ui.shortStage + 1) % ${s.stages.length})">Next Stage ⏭</button>
      <button class="btn-subtle btn-sm" onclick="startOrOpenDm('${esc(artist.handle)}')">DM Artist</button>
    </div>
  `;

  const commentsEl = document.getElementById("shortCommentsList");
  commentsEl.innerHTML = (s.comments || []).length
    ? s.comments
        .map((c) => {
          const author = getAccount(c.author);
          return `
            <div class="comment-item">
              ${avatarHtml(author, "xs", false)}
              <div class="comment-body">
                <div><span class="comment-author">@${esc(author.handle)}</span><span class="comment-time">${esc(c.time)}</span></div>
                <div class="comment-text">${esc(c.text)}</div>
              </div>
            </div>`;
        })
        .join("")
    : `<p class="section-sub">Be the first to ask about timing, brush control, or pigments.</p>`;
}

window.stepShort = function (delta) {
  ui.shortIndex = (ui.shortIndex + delta + state.shorts.length) % state.shorts.length;
  ui.shortStage = 3;
  renderShortsView();
};

window.setShortStage = function (idx) {
  ui.shortStage = idx;
  renderShortsView();
};

window.toggleShortLike = function () {
  const s = state.shorts[ui.shortIndex];
  const me = getCurrentAccount();
  const idx = s.likes.indexOf(me.handle);
  if (idx >= 0) s.likes.splice(idx, 1);
  else s.likes.push(me.handle);
  saveState();
  renderShortsView();
};

window.submitShortComment = function (e) {
  e.preventDefault();
  const input = document.getElementById("shortCommentInput");
  const text = input.value.trim();
  if (!text) return;
  state.shorts[ui.shortIndex].comments.push({
    id: "sc" + Date.now(),
    author: state.currentHandle,
    text,
    time: "Just now"
  });
  input.value = "";
  saveState();
  renderShortsView();
};

/* ==================== VIEW 3: 3-PANE CHAT (DMs + ART GROUPS) ==================== */
function getMyThreads() {
  return state.threads.filter((t) => t.members.includes(state.currentHandle));
}

function getThreadDisplay(thread) {
  if (thread.type === "group") {
    return {
      title: thread.name,
      subtitle: `${thread.members.length} members • ${thread.topic || "Art Room"}`,
      isGroup: true,
      otherAccount: null
    };
  }
  const otherHandle = thread.members.find((h) => h !== state.currentHandle) || state.currentHandle;
  const other = getAccount(otherHandle);
  return {
    title: other.name,
    subtitle: `@${other.handle} • ${other.status === "online" ? "Online" : other.status === "idle" ? "Idle" : "Busy"}`,
    isGroup: false,
    otherAccount: other
  };
}

function renderChatView() {
  const myThreads = getMyThreads();
  if (!myThreads.some((t) => t.id === ui.activeThreadId)) {
    ui.activeThreadId = myThreads[0]?.id || null;
  }
  renderChatList();
  renderActiveThread();
}

window.setChatFilter = function (type) {
  ui.chatFilter = type;
  document.querySelectorAll(".chat-tab").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-chattype") === type);
  });
  renderChatList();
};

window.renderChatList = function () {
  const q = (document.getElementById("chatSearchInput")?.value || "").trim().toLowerCase();
  const listEl = document.getElementById("chatThreadList");

  const visible = getMyThreads().filter((t) => {
    if (ui.chatFilter !== "all" && t.type !== ui.chatFilter) return false;
    const info = getThreadDisplay(t);
    return !q || info.title.toLowerCase().includes(q) || info.subtitle.toLowerCase().includes(q);
  });

  if (visible.length === 0) {
    listEl.innerHTML = `<p class="section-sub" style="padding:14px;">No conversations found. Click ✎ for a DM or +G to create a Group.</p>`;
    return;
  }

  listEl.innerHTML = visible
    .map((t) => {
      const info = getThreadDisplay(t);
      const lastMsg = t.messages[t.messages.length - 1];
      const unread = t.unreadBy?.[state.currentHandle] || 0;
      const iconHtml = info.isGroup
        ? `<div class="group-squircle">${esc(info.title.slice(0, 2).toUpperCase())}</div>`
        : avatarHtml(info.otherAccount, "sm", true);

      return `
        <div class="thread-item ${t.id === ui.activeThreadId ? "active" : ""}" onclick="selectThread('${t.id}')">
          ${iconHtml}
          <div class="thread-info">
            <div class="thread-top">
              <span class="thread-name">${esc(info.title)}</span>
              <span class="thread-time">${esc(lastMsg?.time || "")}</span>
            </div>
            <div class="thread-preview">${esc(lastMsg ? (lastMsg.sender === state.currentHandle ? "You: " : "") + (lastMsg.text || "Shared attachment") : "Start chatting...")}</div>
          </div>
          ${unread > 0 ? `<span class="thread-unread">${unread}</span>` : ""}
        </div>`;
    })
    .join("");
};

window.selectThread = function (threadId) {
  ui.activeThreadId = threadId;
  ui.replyTarget = null;
  document.getElementById("replyPreviewBar").classList.add("hidden");

  const thread = state.threads.find((t) => t.id === threadId);
  if (thread && thread.unreadBy) {
    thread.unreadBy[state.currentHandle] = 0;
    saveState();
    syncRailAccount();
  }
  renderChatList();
  renderActiveThread();
};

function renderActiveThread() {
  const headerEl = document.getElementById("chatActiveHeader");
  const streamEl = document.getElementById("chatMessageStream");
  const contextEl = document.getElementById("chatContextDrawer");
  const thread = state.threads.find((t) => t.id === ui.activeThreadId);

  if (!thread) {
    headerEl.innerHTML = `<div class="chat-header-info"><h3>Select or Start a Conversation</h3></div>`;
    streamEl.innerHTML = `<p class="section-sub" style="margin:auto;">Start a 1-on-1 DM or create an Art Group to collaborate.</p>`;
    contextEl.innerHTML = "";
    return;
  }

  // Clear unread if currently viewing
  if (thread.unreadBy?.[state.currentHandle] > 0) {
    thread.unreadBy[state.currentHandle] = 0;
    saveState();
    syncRailAccount();
  }

  const info = getThreadDisplay(thread);
  const avatar = info.isGroup
    ? `<div class="group-squircle">${esc(info.title.slice(0, 2).toUpperCase())}</div>`
    : avatarHtml(info.otherAccount, "sm", true);

  headerEl.innerHTML = `
    <div class="chat-header-info">
      ${avatar}
      <div>
        <h3>${esc(info.title)}</h3>
        <span>${esc(info.subtitle)}</span>
      </div>
    </div>
    <div style="display:flex; gap:8px;">
      ${
        !info.isGroup
          ? `<button class="btn-subtle btn-sm" onclick="openStudioProfileByHandle('${esc(info.otherAccount.handle)}')">View Studio</button>`
          : `<span class="role-badge">Art Group</span>`
      }
      <button class="btn-ember btn-sm" onclick="openChatEscrowQuickAction()">⛨ Escrow</button>
    </div>
  `;

  // Render Discord-style grouped message stream
  streamEl.innerHTML = thread.messages
    .map((m, idx) => {
      const prev = thread.messages[idx - 1];
      const isGrouped = prev && prev.sender === m.sender && !m.replyTo && !m.escrowId && !prev.escrowId;
      const senderAcc = getAccount(m.sender);
      const isMine = m.sender === state.currentHandle;

      let attachmentHtml = "";

      // Watermarked WIP attachment
      if (m.wipImage) {
        attachmentHtml += `
          <div class="msg-wip-card">
            <img src="${m.wipImage}" alt="Watermarked WIP" />
            <div class="wip-watermark-overlay">MOLT PROTECTED WIP</div>
          </div>`;
      } else if (m.wipPreview) {
        attachmentHtml += `
          <div class="msg-wip-card">
            ${renderArtworkMedia({ id: m.id, palette: m.wipPreview.palette, motif: "flame", title: m.wipPreview.label }, true, 175)}
            <div class="wip-watermark-overlay">MOLT PROTECTED WIP</div>
          </div>`;
      }

      // Shared Artwork Card
      if (m.sharedArtId) {
        const sharedArt = state.artworks.find((a) => a.id === m.sharedArtId);
        if (sharedArt) {
          attachmentHtml += `
            <div class="msg-art-share" onclick="openArtDetail(${sharedArt.id})">
              <div style="width:52px; height:52px; border-radius:9px; overflow:hidden; flex-shrink:0;">
                ${renderArtworkMedia(sharedArt, false, 52)}
              </div>
              <div style="min-width:0;">
                <strong style="font-size:12px; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(sharedArt.title)}</strong>
                <span class="section-sub">${esc(sharedArt.form)} • ${esc(sharedArt.medium)}</span>
              </div>
            </div>`;
        }
      }

      // Live Inline Escrow Milestone Card
      if (m.escrowId) {
        const c = state.escrowContracts.find((x) => x.id === m.escrowId);
        if (c) {
          const canRelease = c.currentStage <= 3;
          const stageName = ["", "Stage 1: Sketch (30%)", "Stage 2: Base/Lineart (30%)", "Stage 3: Final Unlock (40%)", "Completed & Licensed"][c.currentStage];
          attachmentHtml += `
            <div class="msg-escrow-card">
              <div class="escrow-card-top">
                <strong style="font-size:13px;">⛨ ${esc(c.id)} • ${esc(c.title)}</strong>
                <span class="pin-price-chip">${formatMoney(c.totalInr)}</span>
              </div>
              <span class="section-sub">${esc(c.license)} • ${esc(stageName)}</span>
              <div class="escrow-stage-bars">
                <div class="escrow-stage-seg ${c.currentStage > 1 ? "done" : c.currentStage === 1 ? "current" : ""}"></div>
                <div class="escrow-stage-seg ${c.currentStage > 2 ? "done" : c.currentStage === 2 ? "current" : ""}"></div>
                <div class="escrow-stage-seg ${c.currentStage > 3 ? "done" : c.currentStage === 3 ? "current" : ""}"></div>
              </div>
              ${
                canRelease
                  ? `<button class="btn-ember btn-sm" onclick="releaseEscrowStage('${c.id}')">Approve & Release Stage ${c.currentStage}</button>`
                  : `<span class="shield-chip" style="width:fit-content;">✓ High-Res & License PDF Unlocked</span>`
              }
            </div>`;
        }
      }

      // Reactions
      const reactionsEntries = Object.entries(m.reactions || {}).filter(([, users]) => users.length > 0);
      const reactionsHtml = reactionsEntries.length
        ? `<div class="msg-reactions">${reactionsEntries
            .map(
              ([emoji, users]) =>
                `<button class="reaction-pill ${users.includes(state.currentHandle) ? "active" : ""}" onclick="toggleReaction('${thread.id}','${m.id}','${emoji}')">${emoji} ${users.length}</button>`
            )
            .join("")}</div>`
        : "";

      const replyHtml = m.replyTo
        ? `<div class="msg-reply-ref">Replying to @${esc(m.replyTo.sender)}: "${esc(m.replyTo.text.slice(0, 56))}"</div>`
        : "";

      return `
        <div class="msg-row ${isGrouped ? "grouped" : ""} ${isMine ? "mine" : ""}">
          <div class="msg-avatar-col">${isGrouped ? "" : avatarHtml(senderAcc, "sm", false)}</div>
          <div class="msg-body-col">
            ${
              isGrouped
                ? ""
                : `<div class="msg-header"><span class="msg-sender">${esc(senderAcc.name)}</span><span class="msg-timestamp">${esc(m.time)}</span></div>`
            }
            ${replyHtml}
            ${m.text ? `<div class="msg-text">${esc(m.text)}</div>` : ""}
            ${attachmentHtml}
            ${reactionsHtml}
          </div>
          <div class="msg-actions-hover">
            <button class="msg-action-mini" onclick="toggleReaction('${thread.id}','${m.id}','🔥')" title="React Fire">🔥</button>
            <button class="msg-action-mini" onclick="toggleReaction('${thread.id}','${m.id}','🎨')" title="React Craft">🎨</button>
            <button class="msg-action-mini" onclick="startReply('${m.id}')" title="Reply">↩</button>
          </div>
        </div>`;
    })
    .join("");

  streamEl.scrollTop = streamEl.scrollHeight;

  // Render Right Context Drawer (Pane 3)
  if (info.isGroup) {
    const membersHtml = thread.members
      .map((h) => {
        const acc = getAccount(h);
        return `
          <div class="member-row" style="cursor:pointer;" onclick="openStudioProfileByHandle('${esc(acc.handle)}')">
            ${avatarHtml(acc, "xs", true)}
            <div>
              <strong style="font-size:12px;">${esc(acc.name)}</strong>
              <div class="section-sub">@${esc(acc.handle)} • ${esc(acc.role)}</div>
            </div>
          </div>`;
      })
      .join("");
    contextEl.innerHTML = `
      <div class="context-card">
        <span class="context-section-title">Group Focus</span>
        <strong>${esc(thread.name)}</strong>
        <p class="section-sub">${esc(thread.topic || "Art collaboration & critique")}</p>
      </div>
      <div class="context-card">
        <span class="context-section-title">Members (${thread.members.length})</span>
        ${membersHtml}
      </div>
      <div class="context-card">
        <span class="context-section-title">Quick Tip</span>
        <p class="section-sub">Use the ◫ button in the composer to drop a real watermarked WIP photo for group critique.</p>
      </div>
    `;
  } else {
    const other = info.otherAccount;
    const sharedContracts = state.escrowContracts.filter(
      (c) =>
        (c.clientHandle === state.currentHandle && c.artistHandle === other.handle) ||
        (c.artistHandle === state.currentHandle && c.clientHandle === other.handle)
    );
    const contractsHtml = sharedContracts.length
      ? sharedContracts
          .map(
            (c) => `
            <div style="background:var(--bg-elevated); padding:10px; border-radius:10px; border:1px solid var(--hairline);">
              <strong style="font-size:12px;">${esc(c.id)} • ${esc(c.title)}</strong>
              <div class="section-sub">${formatMoney(c.totalInr)} • Stage ${Math.min(c.currentStage, 3)}/3</div>
              ${
                c.currentStage <= 3
                  ? `<button class="btn-ember btn-sm" style="margin-top:8px; width:100%;" onclick="releaseEscrowStage('${c.id}')">Release Stage ${c.currentStage}</button>`
                  : `<span class="shield-chip" style="display:inline-block; margin-top:6px;">Completed</span>`
              }
            </div>`
          )
          .join("")
      : `<p class="section-sub">No active escrow contract between you and @${esc(other.handle)} yet.</p>`;

    contextEl.innerHTML = `
      <div class="context-card" style="align-items:center; text-align:center;">
        ${avatarHtml(other, "md", true)}
        <div>
          <strong>${esc(other.name)}</strong>
          <div class="section-sub">@${esc(other.handle)}</div>
        </div>
        <span class="role-badge">${esc(other.slotsText || other.role)}</span>
        <p class="section-sub">${esc(other.bio)}</p>
      </div>
      <div class="context-card">
        <span class="context-section-title">Shared Escrow Vault</span>
        ${contractsHtml}
        <button class="btn-subtle btn-sm" onclick="openChatEscrowQuickAction()">+ Start Escrow Contract</button>
      </div>
    `;
  }
}

window.sendChatMessage = function (e) {
  e.preventDefault();
  const input = document.getElementById("chatTextInput");
  const text = input.value.trim();
  const thread = state.threads.find((t) => t.id === ui.activeThreadId);
  if (!text || !thread) return;

  thread.messages.push({
    id: "m" + Date.now(),
    sender: state.currentHandle,
    text,
    time: nowTimeStr(),
    reactions: {},
    replyTo: ui.replyTarget
  });

  // Mark unread for every other member in the DM or Group
  thread.unreadBy = thread.unreadBy || {};
  thread.members.forEach((h) => {
    if (h !== state.currentHandle) {
      thread.unreadBy[h] = (thread.unreadBy[h] || 0) + 1;
    }
  });

  input.value = "";
  ui.replyTarget = null;
  document.getElementById("replyPreviewBar").classList.add("hidden");
  saveState();
  syncRailAccount();
  renderChatList();
  renderActiveThread();
};

window.handleChatImageUpload = async function (e) {
  const file = e.target.files[0];
  const thread = state.threads.find((t) => t.id === ui.activeThreadId);
  if (!file || !thread) return;

  const dataUrl = await compressImageFile(file, 680);
  thread.messages.push({
    id: "m" + Date.now(),
    sender: state.currentHandle,
    text: "Uploaded a watermarked WIP preview for review:",
    time: nowTimeStr(),
    reactions: {},
    replyTo: ui.replyTarget,
    wipImage: dataUrl
  });

  thread.unreadBy = thread.unreadBy || {};
  thread.members.forEach((h) => {
    if (h !== state.currentHandle) thread.unreadBy[h] = (thread.unreadBy[h] || 0) + 1;
  });

  e.target.value = "";
  ui.replyTarget = null;
  document.getElementById("replyPreviewBar").classList.add("hidden");
  saveState();
  renderChatList();
  renderActiveThread();
  showToast("Watermarked WIP image sent to chat!");
};

window.toggleReaction = function (threadId, msgId, emoji) {
  const thread = state.threads.find((t) => t.id === threadId);
  const msg = thread?.messages.find((m) => m.id === msgId);
  if (!msg) return;
  msg.reactions = msg.reactions || {};
  msg.reactions[emoji] = msg.reactions[emoji] || [];
  const idx = msg.reactions[emoji].indexOf(state.currentHandle);
  if (idx >= 0) msg.reactions[emoji].splice(idx, 1);
  else msg.reactions[emoji].push(state.currentHandle);
  saveState();
  renderActiveThread();
};

window.startReply = function (msgId) {
  const thread = state.threads.find((t) => t.id === ui.activeThreadId);
  const msg = thread?.messages.find((m) => m.id === msgId);
  if (!msg) return;
  ui.replyTarget = { sender: msg.sender, text: msg.text || "Attachment" };
  document.getElementById("replyPreviewText").textContent = `Replying to @${msg.sender}: "${ui.replyTarget.text.slice(0, 60)}"`;
  document.getElementById("replyPreviewBar").classList.remove("hidden");
  document.getElementById("chatTextInput").focus();
};

window.cancelReply = function () {
  ui.replyTarget = null;
  document.getElementById("replyPreviewBar").classList.add("hidden");
};

window.openChatEscrowQuickAction = function () {
  const thread = state.threads.find((t) => t.id === ui.activeThreadId);
  if (!thread) return;
  const targetHandle =
    thread.type === "dm"
      ? thread.members.find((h) => h !== state.currentHandle) || state.artworks[0].artistHandle
      : state.artworks[0].artistHandle;
  const matchingArt = state.artworks.find((a) => a.artistHandle === targetHandle) || state.artworks[0];
  openCommissionModal(matchingArt.id);
};

window.shareArtToChat = function (artId) {
  const myThreads = getMyThreads();
  let targetThread = myThreads.find((t) => t.id === ui.activeThreadId) || myThreads[0];
  if (!targetThread) {
    showToast("Create a DM or Group first to share artworks!");
    return;
  }
  const art = state.artworks.find((a) => a.id === artId);
  targetThread.messages.push({
    id: "m" + Date.now(),
    sender: state.currentHandle,
    text: `Check out this human-made piece: "${art.title}"`,
    time: nowTimeStr(),
    reactions: {},
    replyTo: null,
    sharedArtId: artId
  });
  saveState();
  closeModal("artDetailModal");
  ui.activeThreadId = targetThread.id;
  switchView("chat");
  showToast("Shared artwork directly into chat!");
};

window.startOrOpenDm = function (targetHandle, starterText = null) {
  if (targetHandle === state.currentHandle) {
    showToast("Switch Molt accounts to test messaging yourself from another studio!");
    openAuthModal();
    return;
  }
  let thread = state.threads.find(
    (t) => t.type === "dm" && t.members.includes(state.currentHandle) && t.members.includes(targetHandle)
  );
  if (!thread) {
    thread = {
      id: "th_dm_" + Date.now(),
      type: "dm",
      name: null,
      topic: "Direct Studio Chat",
      members: [state.currentHandle, targetHandle],
      unreadBy: {},
      messages: []
    };
    state.threads.unshift(thread);
  }
  if (starterText) {
    thread.messages.push({
      id: "m" + Date.now(),
      sender: state.currentHandle,
      text: starterText,
      time: nowTimeStr(),
      reactions: {},
      replyTo: null
    });
    thread.unreadBy = thread.unreadBy || {};
    thread.unreadBy[targetHandle] = (thread.unreadBy[targetHandle] || 0) + 1;
  }
  saveState();
  ui.activeThreadId = thread.id;
  switchView("chat");
};

/* ==================== NEW DM / CREATE ART GROUP MODAL ==================== */
window.openNewChatModal = function (mode = "dm") {
  setNewChatTab(mode);
  const others = state.accounts.filter((a) => a.handle !== state.currentHandle);

  document.getElementById("dmPeoplePicker").innerHTML = others
    .map(
      (acc) => `
      <div class="person-pick-row" onclick="closeModal('newChatModal'); startOrOpenDm('${esc(acc.handle)}')">
        <div style="display:flex; align-items:center; gap:10px;">
          ${avatarHtml(acc, "sm", true)}
          <div>
            <strong>${esc(acc.name)}</strong>
            <div class="section-sub">@${esc(acc.handle)} • ${esc(acc.role)}</div>
          </div>
        </div>
        <span class="btn-subtle btn-sm">Message</span>
      </div>`
    )
    .join("");

  document.getElementById("groupMemberPicker").innerHTML = others
    .map(
      (acc) => `
      <label class="member-check-row">
        <div style="display:flex; align-items:center; gap:10px;">
          ${avatarHtml(acc, "xs", true)}
          <div>
            <strong style="font-size:13px;">${esc(acc.name)}</strong>
            <span class="section-sub" style="margin-left:6px;">@${esc(acc.handle)}</span>
          </div>
        </div>
        <input type="checkbox" name="groupMembers" value="${esc(acc.handle)}" />
      </label>`
    )
    .join("");

  document.getElementById("newChatModal").classList.remove("hidden");
};

window.setNewChatTab = function (mode) {
  document.querySelectorAll("[data-newchat]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-newchat") === mode);
  });
  document.getElementById("newChatPanel-dm").classList.toggle("hidden", mode !== "dm");
  document.getElementById("newChatPanel-group").classList.toggle("hidden", mode !== "group");
};

window.handleCreateGroup = function (e) {
  e.preventDefault();
  const name = document.getElementById("newGroupName").value.trim();
  const topic = document.getElementById("newGroupTopic").value;
  const checked = [...document.querySelectorAll('input[name="groupMembers"]:checked')].map((i) => i.value);
  if (!name || checked.length === 0) {
    showToast("Please name your group and pick at least 1 member.");
    return;
  }

  const members = [state.currentHandle, ...checked];
  const newGroup = {
    id: "th_grp_" + Date.now(),
    type: "group",
    name,
    topic,
    members,
    unreadBy: Object.fromEntries(checked.map((h) => [h, 1])),
    messages: [
      {
        id: "m" + Date.now(),
        sender: state.currentHandle,
        text: `Created art group "${name}" (${topic}). Welcome everyone!`,
        time: nowTimeStr(),
        reactions: {},
        replyTo: null
      }
    ]
  };

  state.threads.unshift(newGroup);
  document.getElementById("newGroupName").value = "";
  saveState();
  closeModal("newChatModal");
  ui.activeThreadId = newGroup.id;
  switchView("chat");
  showToast(`Art Group "${name}" created!`);
};

/* ==================== VIEW 4: ESCROW VAULT & COMMISSION MODAL ==================== */
function renderEscrowView() {
  const me = getCurrentAccount();
  const myContracts = state.escrowContracts.filter(
    (c) => c.clientHandle === me.handle || c.artistHandle === me.handle
  );

  let lockedTotal = 0;
  myContracts.forEach((c) => {
    const ratio = c.currentStage === 1 ? 1 : c.currentStage === 2 ? 0.7 : c.currentStage === 3 ? 0.4 : 0;
    lockedTotal += c.totalInr * ratio;
  });

  document.getElementById("vaultLockedDisplay").textContent = formatMoney(lockedTotal);
  document.getElementById("studioBalanceDisplay").textContent = formatMoney(me.walletInr || 0);

  const listEl = document.getElementById("escrowContractsList");
  if (myContracts.length === 0) {
    listEl.innerHTML = `<p class="section-sub">No active escrow contracts on @${esc(me.handle)} yet. Commission any artwork to lock funds safely.</p>`;
    return;
  }

  listEl.innerHTML = myContracts
    .map((c) => {
      const s1 = c.totalInr * 0.3;
      const s2 = c.totalInr * 0.3;
      const s3 = c.totalInr * 0.4;
      const partner = c.clientHandle === me.handle ? c.artistHandle : c.clientHandle;
      const roleNote = c.clientHandle === me.handle ? `Artist: @${c.artistHandle}` : `Client: @${c.clientHandle}`;

      return `
        <article class="contract-card">
          <div class="contract-head">
            <div>
              <span class="shield-chip">${esc(c.id)} • ${esc(c.license)}</span>
              <h3 style="margin-top:6px;">${esc(c.title)}</h3>
              <span class="section-sub">${esc(roleNote)} • ${esc(c.delivery)}</span>
            </div>
            <strong style="font-size:18px; color:var(--ember-3);">${formatMoney(c.totalInr)}</strong>
          </div>

          <div class="contract-stages-grid">
            <div class="contract-stage-box ${c.currentStage > 1 ? "released" : c.currentStage === 1 ? "active" : ""}">
              <span>Stage 1 (30%)</span>
              <strong>Sketch Approval</strong>
              <span>${formatMoney(s1)} • ${c.currentStage > 1 ? "Released ✓" : c.currentStage === 1 ? "Locked" : "Pending"}</span>
            </div>
            <div class="contract-stage-box ${c.currentStage > 2 ? "released" : c.currentStage === 2 ? "active" : ""}">
              <span>Stage 2 (30%)</span>
              <strong>Lineart / Base Paint</strong>
              <span>${formatMoney(s2)} • ${c.currentStage > 2 ? "Released ✓" : c.currentStage === 2 ? "Locked" : "Pending"}</span>
            </div>
            <div class="contract-stage-box ${c.currentStage > 3 ? "released" : c.currentStage === 3 ? "active" : ""}">
              <span>Stage 3 (40%)</span>
              <strong>Final + License PDF</strong>
              <span>${formatMoney(s3)} • ${c.currentStage > 3 ? "Released ✓" : c.currentStage === 3 ? "Locked" : "Pending"}</span>
            </div>
          </div>

          <div class="contract-actions">
            <button class="btn-subtle btn-sm" onclick="startOrOpenDm('${esc(partner)}')">Open DM Thread</button>
            ${
              c.currentStage <= 3
                ? `<button class="btn-ember btn-sm" onclick="releaseEscrowStage('${c.id}')">Approve & Release Stage ${c.currentStage}</button>`
                : `<span class="shield-chip">✓ All Funds Released & High-Res Unlocked</span>`
            }
          </div>
        </article>`;
    })
    .join("");
}

window.releaseEscrowStage = function (contractId) {
  const c = state.escrowContracts.find((item) => item.id === contractId);
  if (!c || c.currentStage > 3) return;
  const pct = c.currentStage === 3 ? 0.4 : 0.3;
  const payout = Math.round(c.totalInr * pct);
  const artist = getAccount(c.artistHandle);
  artist.walletInr = (artist.walletInr || 0) + payout;
  const releasedStage = c.currentStage;
  c.currentStage++;

  // Also log system update in DM between client & artist if one exists
  const dm = state.threads.find(
    (t) => t.type === "dm" && t.members.includes(c.clientHandle) && t.members.includes(c.artistHandle)
  );
  if (dm) {
    dm.messages.push({
      id: "m" + Date.now(),
      sender: state.currentHandle,
      text: `⛨ Released Escrow Stage ${releasedStage} (${formatMoney(payout)}) to @${c.artistHandle} for ${c.id}.${c.currentStage > 3 ? " Final High-Res file & License PDF unlocked!" : ""}`,
      time: nowTimeStr(),
      reactions: {},
      replyTo: null
    });
  }

  saveState();
  syncRailAccount();
  if (ui.activeView === "escrow") renderEscrowView();
  if (ui.activeView === "chat") renderActiveThread();
  showToast(`Stage ${releasedStage} (${formatMoney(payout)}) safely released to @${c.artistHandle}!`);
};

window.withdrawStudioBalance = function () {
  const me = getCurrentAccount();
  if (!me.walletInr || me.walletInr <= 0) {
    showToast("No withdrawable balance available yet.");
    return;
  }
  const amount = formatMoney(me.walletInr);
  me.walletInr = 0;
  saveState();
  renderEscrowView();
  showToast(`Transferred ${amount} to linked UPI/Bank under private handle @${me.handle}!`);
};

window.openCommissionModal = function (artId) {
  const art = state.artworks.find((a) => a.id === artId);
  if (!art) return;
  ui.commTargetArtId = artId;
  ui.commLicenseMult = 1;
  const artist = getAccount(art.artistHandle);
  document.getElementById("commModalArtist").textContent = `Commission ${artist.name} (@${artist.handle})`;
  document.getElementById("commModalMeta").textContent = `${art.approach} • ${art.form} • Medium: ${art.medium}`;
  document.getElementById("commDelivery").value = "digital";
  document.getElementById("commBriefText").value = "";
  document.querySelectorAll(".license-tile").forEach((t) => {
    t.classList.toggle("active", t.getAttribute("data-mult") === "1");
  });
  recalcEscrowModal();
  document.getElementById("commissionModal").classList.remove("hidden");
};

window.selectLicense = function (mult) {
  ui.commLicenseMult = mult;
  document.querySelectorAll(".license-tile").forEach((t) => {
    t.classList.toggle("active", parseFloat(t.getAttribute("data-mult")) === mult);
  });
  recalcEscrowModal();
};

window.recalcEscrowModal = function () {
  const art = state.artworks.find((a) => a.id === ui.commTargetArtId);
  if (!art) return;
  const shipping = document.getElementById("commDelivery").value === "physical" ? 450 : 0;
  const total = art.baseInr * ui.commLicenseMult + shipping;
  document.getElementById("commTotalDisplay").textContent = formatMoney(total);
  document.getElementById("commS1").textContent = formatMoney(total * 0.3);
  document.getElementById("commS2").textContent = formatMoney(total * 0.3);
  document.getElementById("commS3").textContent = formatMoney(total * 0.4);
};

window.confirmEscrowContract = function () {
  const art = state.artworks.find((a) => a.id === ui.commTargetArtId);
  if (!art) return;
  const shipping = document.getElementById("commDelivery").value === "physical" ? 450 : 0;
  const total = Math.round(art.baseInr * ui.commLicenseMult + shipping);
  const category = document.getElementById("commCategory").value;
  const brief = document.getElementById("commBriefText").value.trim() || `Commissioning ${category} in ${art.medium} style.`;
  const license =
    ui.commLicenseMult === 1 ? "Personal Use" : ui.commLicenseMult === 1.5 ? "Small Creator (+50%)" : "Full Business (+150%)";
  const delivery =
    document.getElementById("commDelivery").value === "physical" ? "Physical Courier Shipping" : "High-Res Color-Calibrated Scan";

  const contractId = "ESC-" + Math.floor(500 + Math.random() * 499);
  state.escrowContracts.unshift({
    id: contractId,
    title: `${category} (${art.medium})`,
    clientHandle: state.currentHandle,
    artistHandle: art.artistHandle,
    totalInr: total,
    license,
    delivery,
    currentStage: 1,
    createdAt: "Just now"
  });

  // Ensure DM exists and drop live Escrow Card straight into chat
  let dm = state.threads.find(
    (t) => t.type === "dm" && t.members.includes(state.currentHandle) && t.members.includes(art.artistHandle)
  );
  if (!dm) {
    dm = {
      id: "th_dm_" + Date.now(),
      type: "dm",
      name: null,
      topic: "Commission Chat",
      members: [state.currentHandle, art.artistHandle],
      unreadBy: {},
      messages: []
    };
    state.threads.unshift(dm);
  }
  dm.messages.push({
    id: "m" + Date.now(),
    sender: state.currentHandle,
    text: brief,
    time: nowTimeStr(),
    reactions: {},
    replyTo: null,
    escrowId: contractId
  });
  dm.unreadBy = dm.unreadBy || {};
  if (art.artistHandle !== state.currentHandle) {
    dm.unreadBy[art.artistHandle] = (dm.unreadBy[art.artistHandle] || 0) + 1;
  }

  saveState();
  syncRailAccount();
  closeModal("commissionModal");
  ui.activeThreadId = dm.id;
  switchView("chat");
  showToast(`Locked ${formatMoney(total)} in Escrow (${contractId}) & opened artist DM!`);
};

/* ==================== VIEW 5: STUDIO PROFILE ==================== */
window.openStudioProfileByHandle = function (handle) {
  ui.viewingProfileHandle = handle;
  ui.profileSubtab = "portfolio";
  switchView("profile");
};

window.switchProfileSubtab = function (tab) {
  ui.profileSubtab = tab;
  document.querySelectorAll(".subtab").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-proftab") === tab);
  });
  renderProfileSubtabContent();
};

function renderProfileView() {
  const acc = getAccount(ui.viewingProfileHandle || state.currentHandle);
  const me = getCurrentAccount();
  const isMe = acc.handle === me.handle;
  const isFollowing = (me.following || []).includes(acc.handle);
  const myPostsCount = state.artworks.filter((a) => a.artistHandle === acc.handle).length;

  document.getElementById("profileHeaderCard").innerHTML = `
    ${avatarHtml(acc, "lg", true)}
    <div class="profile-main-meta">
      <div class="profile-name-line">
        <h2>${esc(acc.name)}</h2>
        <span class="role-badge">${esc(acc.role)}</span>
        <span class="shield-chip">No-AI Verified</span>
      </div>
      <span class="section-sub">@${esc(acc.handle)} • ${esc(acc.slotsText || "Molt Member")} • ${acc.email ? esc(acc.email) : "Email not linked yet"}</span>
      <p style="font-size:13px; color:var(--text-secondary); max-width:620px;">${esc(acc.bio)}</p>
      <div class="profile-stats-row">
        <span class="profile-stat"><strong>${(acc.followers || []).length}</strong> Followers</span>
        <span class="profile-stat"><strong>${(acc.following || []).length}</strong> Following</span>
        <span class="profile-stat"><strong>${myPostsCount}</strong> Artworks</span>
        <span class="profile-stat"><strong>${(acc.boards || []).length}</strong> Boards</span>
      </div>
    </div>
    <div class="profile-hero-actions">
      ${
        isMe
          ? `<button class="btn-ember" onclick="openCreateModal('art')">+ Publish Art</button>
             <button class="btn-subtle" onclick="openAuthModal()">Switch / Manage Account</button>`
          : `<button class="${isFollowing ? "btn-subtle" : "btn-ember"}" onclick="toggleFollow('${esc(acc.handle)}')">${isFollowing ? "Following" : "Follow"}</button>
             <button class="btn-subtle" onclick="startOrOpenDm('${esc(acc.handle)}')">Message</button>
             <button class="btn-subtle" onclick="openStudioProfileByHandle('${esc(me.handle)}')">Back to My Studio</button>`
      }
    </div>
  `;

  document.querySelectorAll(".subtab").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-proftab") === ui.profileSubtab);
  });
  renderProfileSubtabContent();
}

function renderProfileSubtabContent() {
  const acc = getAccount(ui.viewingProfileHandle || state.currentHandle);
  const area = document.getElementById("profileSubtabContent");

  if (ui.profileSubtab === "portfolio") {
    const posts = state.artworks.filter((a) => a.artistHandle === acc.handle);
    if (!posts.length) {
      area.innerHTML = `<p class="section-sub">No artworks posted on @${esc(acc.handle)} yet. Click "+ Publish Art" to share your craft.</p>`;
      return;
    }
    area.innerHTML = `<div class="masonry-feed">${posts
      .map(
        (art) => `
        <article class="pin-card" onclick="openArtDetail(${art.id})">
          <div class="pin-media-wrap">${renderArtworkMedia(art, false, 230)}</div>
          <div class="pin-footer">
            <div class="pin-title">${esc(art.title)}</div>
            <div class="pin-artist-mini">
              <span>${esc(art.form)} • ${esc(art.medium)}</span>
              <span class="pin-price-chip">${formatMoney(art.baseInr)}</span>
            </div>
          </div>
        </article>`
      )
      .join("")}</div>`;
  } else if (ui.profileSubtab === "boards") {
    const boards = acc.boards || [];
    if (!boards.length) {
      area.innerHTML = `<p class="section-sub">No saved moodboard folders yet. Hover any artwork in Explore and click Save.</p>`;
      return;
    }
    area.innerHTML = `<div class="boards-grid">${boards
      .map((b) => {
        const thumbs = b.artIds
          .slice(0, 3)
          .map((id) => state.artworks.find((a) => a.id === id))
          .filter(Boolean);
        return `
          <div class="board-folder-card">
            <div class="board-collage">
              ${thumbs.map((a) => renderArtworkMedia(a, false, 92)).join("") || `<div style="grid-column:1/-1; display:flex; align-items:center; justify-content:center; color:var(--text-muted); font-size:12px;">Empty Board</div>`}
            </div>
            <strong>${esc(b.name)}</strong>
            <span class="section-sub">${b.artIds.length} saved reference(s)</span>
          </div>`;
      })
      .join("")}</div>`;
  } else {
    const tiers = acc.tiers || [];
    if (!tiers.length) {
      area.innerHTML = `<p class="section-sub">This account has not listed commission pricing tiers yet.</p>`;
      return;
    }
    area.innerHTML = `<div class="tiers-grid">${tiers
      .map(
        (t) => `
        <div class="tier-card">
          <strong>${esc(t.title)}</strong>
          <p class="section-sub">${esc(t.desc)}</p>
          <span class="tier-price-tag">${formatMoney(t.priceInr)}</span>
          <span class="shield-chip" style="width:fit-content;">30/30/40 Escrow Eligible</span>
        </div>`
      )
      .join("")}</div>`;
  }
}

/* ==================== NATIVE MOLT ACCOUNT AUTH & SWITCHER ==================== */
window.openAuthModal = function () {
  setAuthTab("switch");
  renderAccountSwitcher();
  document.getElementById("authModal").classList.remove("hidden");
};

window.setAuthTab = function (mode) {
  document.querySelectorAll("[data-authmode]").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-authmode") === mode);
  });
  ["switch", "signup", "login"].forEach((m) => {
    document.getElementById(`authPanel-${m}`).classList.toggle("hidden", m !== mode);
  });
  document.getElementById("loginErrorMsg").classList.add("hidden");
};

function renderAccountSwitcher() {
  const list = document.getElementById("accountSwitcherList");
  list.innerHTML =
    state.accounts
      .map((acc) => {
        const isCurrent = acc.handle === state.currentHandle;
        const unread = state.threads
          .filter((t) => t.members.includes(acc.handle))
          .reduce((sum, t) => sum + (t.unreadBy?.[acc.handle] || 0), 0);
        return `
          <div class="account-switch-row ${isCurrent ? "current" : ""}" onclick="switchAccount('${esc(acc.handle)}')">
            <div style="display:flex; align-items:center; gap:10px;">
              ${avatarHtml(acc, "sm", true)}
              <div>
                <strong>${esc(acc.name)}</strong>
                <div class="section-sub">@${esc(acc.handle)} • ${esc(acc.role)}</div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              ${unread > 0 ? `<span class="thread-unread">${unread}</span>` : ""}
              <span class="${isCurrent ? "shield-chip" : "btn-subtle btn-sm"}">${isCurrent ? "Active" : "Switch"}</span>
            </div>
          </div>`;
      })
      .join("") +
    `<div style="margin-top:10px; text-align:right;">
       <button class="btn-text-accent" onclick="resetDemoState()">Reset Demo Data</button>
     </div>`;
}

window.switchAccount = function (handle) {
  state.currentHandle = handle;
  ui.viewingProfileHandle = handle;
  saveState();
  syncRailAccount();
  closeModal("authModal");
  refreshActiveView();
  showToast(`Switched to Molt Account @${handle}`);
};

window.handleMoltSignUp = function (e) {
  e.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const rawHandle = document.getElementById("signupHandle").value.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
  const role = document.getElementById("signupRole").value;
  const password = document.getElementById("signupPassword").value;
  const bio = document.getElementById("signupBio").value.trim() || "Human creator on Molt.";
  const email = document.getElementById("signupEmail").value.trim() || null;

  if (!rawHandle) {
    showToast("Handle must contain letters or numbers.");
    return;
  }
  if (state.accounts.some((a) => a.handle === rawHandle)) {
    showToast(`@${rawHandle} is already taken. Try another handle.`);
    return;
  }

  const gradients = [
    "linear-gradient(135deg, #ff4d00, #ffb800)",
    "linear-gradient(135deg, #ec4899, #f97316)",
    "linear-gradient(135deg, #10b981, #3b82f6)",
    "linear-gradient(135deg, #8b5cf6, #ec4899)"
  ];

  state.accounts.unshift({
    handle: rawHandle,
    name,
    password,
    role,
    bio,
    email,
    emailVerified: false,
    authProvider: "molt-native",
    status: "online",
    avatarBg: gradients[state.accounts.length % gradients.length],
    followers: [],
    following: [],
    walletInr: 0,
    slotsText: role.includes("Artist") ? "3 of 3 Slots Open" : "Commissioning",
    tiers: role.includes("Artist")
      ? [{ title: "Custom Studio Piece", desc: "Escrow protected • 2 free revisions", priceInr: 1500 }]
      : [],
    boards: [{ id: "b" + Date.now(), name: "Inspiration Vault", artIds: [] }]
  });

  state.currentHandle = rawHandle;
  ui.viewingProfileHandle = rawHandle;
  e.target.reset();
  saveState();
  syncRailAccount();
  closeModal("authModal");
  switchView("profile");
  showToast(`Welcome to Molt, @${rawHandle}!`);
};

window.handleMoltLogin = function (e) {
  e.preventDefault();
  const handle = document.getElementById("loginHandle").value.trim().toLowerCase().replace(/^@/, "");
  const password = document.getElementById("loginPassword").value;
  const errEl = document.getElementById("loginErrorMsg");

  const found = state.accounts.find((a) => a.handle === handle && a.password === password);
  if (!found) {
    errEl.textContent = "Invalid @handle or password. (Demo accounts use password: molt)";
    errEl.classList.remove("hidden");
    return;
  }

  state.currentHandle = found.handle;
  ui.viewingProfileHandle = found.handle;
  e.target.reset();
  saveState();
  syncRailAccount();
  closeModal("authModal");
  refreshActiveView();
  showToast(`Logged in as @${found.handle}`);
};

window.resetDemoState = function () {
  localStorage.removeItem(STORAGE_KEY);
  state = createSeedState();
  ui.activeThreadId = state.threads[0]?.id || null;
  ui.viewingProfileHandle = state.currentHandle;
  saveState();
  syncRailAccount();
  closeModal("authModal");
  switchView("explore");
  showToast("Molt demo workspace reset.");
};

/* ==================== CREATE ARTWORK / WORKBENCH WIP / SHORT ==================== */
window.openCreateModal = function (mode = "art") {
  setCreateTab(mode);
  document.getElementById("createModal").classList.remove("hidden");
};

window.setCreateTab = function (mode) {
  ui.createMode = mode;
  document.querySelectorAll("[data-createmode]").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-createmode") === mode);
  });
  const extraLabel = document.getElementById("createExtraLabel");
  const extraInput = document.getElementById("createPriceOrStage");
  const proofField = document.getElementById("createProofField");

  if (mode === "wip") {
    extraLabel.textContent = "Completion Percentage (10 - 95%)";
    extraInput.value = 60;
    extraInput.min = 10;
    extraInput.max = 95;
    proofField.classList.add("hidden");
  } else {
    extraLabel.textContent = "Starting Commission Price (₹ INR)";
    extraInput.value = 1600;
    extraInput.min = 100;
    extraInput.removeAttribute("max");
    proofField.classList.remove("hidden");
  }
};

window.handleCreateSubmit = async function (e) {
  e.preventDefault();
  const title = document.getElementById("createTitle").value.trim();
  const approach = document.getElementById("createApproach").value;
  const form = document.getElementById("createFormType").value;
  const medium = document.getElementById("createMedium").value;
  const supplies = document.getElementById("createSupplies").value.trim() || `${medium} Studio Setup`;
  const numVal = parseInt(document.getElementById("createPriceOrStage").value, 10) || 1600;

  const mainFile = document.getElementById("createMainFile").files[0];
  const proofFile = document.getElementById("createProofFile").files[0];
  const mainImg = await compressImageFile(mainFile, 740);
  const proofImg = await compressImageFile(proofFile, 740);

  const palettes = [
    ["#ff4d00", "#ffb800", "#1c0a02"],
    ["#e11d48", "#fb923c", "#18181b"],
    ["#0ea5e9", "#6366f1", "#09090b"],
    ["#10b981", "#f59e0b", "#0f172a"]
  ];
  const palette = palettes[Math.floor(Math.random() * palettes.length)];

  if (ui.createMode === "wip") {
    state.workbenches.unshift({
      id: "wb" + Date.now(),
      artistHandle: state.currentHandle,
      title,
      stage: `${form} • In Progress`,
      percent: Math.min(95, Math.max(10, numVal)),
      medium,
      note: supplies,
      palette,
      motif: "flame",
      customImage: mainImg,
      updated: "Just now"
    });
    saveState();
    e.target.reset();
    closeModal("createModal");
    switchView("explore");
    showToast("Published Live Workbench WIP!");
  } else if (ui.createMode === "short") {
    state.shorts.unshift({
      id: "s" + Date.now(),
      title,
      artistHandle: state.currentHandle,
      artId: state.artworks[0]?.id || 1,
      medium,
      supplies,
      palette,
      motif: "anime",
      customImage: mainImg,
      stages: [
        "1. Raw Sketch Construction",
        "2. Lineart & Tone Setup",
        `3. ${medium} Main Pass`,
        "4. Final Highlights & Studio Sign-Off"
      ],
      likes: [],
      comments: []
    });
    ui.shortIndex = 0;
    ui.shortStage = 3;
    saveState();
    e.target.reset();
    closeModal("createModal");
    switchView("shorts");
    showToast("Published new 9:16 Art Short!");
  } else {
    const newId = Date.now();
    state.artworks.unshift({
      id: newId,
      title,
      artistHandle: state.currentHandle,
      approach,
      form,
      medium,
      baseInr: Math.max(100, numVal),
      aspectHeight: [240, 280, 320, 350][Math.floor(Math.random() * 4)],
      motif: form === "Warli" ? "warli" : form === "Madhubani" ? "madhubani" : "flame",
      palette,
      supplies,
      proofNote: proofImg ? "Custom studio proof-of-craft sketch uploaded by artist." : "Human-verified craft pledge confirmed by studio.",
      customImage: mainImg,
      customProofImage: proofImg,
      likes: [],
      comments: []
    });
    saveState();
    e.target.reset();
    closeModal("createModal");
    switchView("explore");
    showToast(`Published "${title}" to Explore Feed!`);
  }
};

/* ==================== MODAL UTILS & BOOTSTRAP ==================== */
window.closeModal = function (id) {
  document.getElementById(id)?.classList.add("hidden");
};

window.backdropClose = function (e, id) {
  if (e.target.id === id) closeModal(id);
};

document.addEventListener("DOMContentLoaded", () => {
  // Wire 3-Layer Taxonomy Filter Chips
  document.querySelectorAll(".chip-group").forEach((group) => {
    const key = group.getAttribute("data-filter");
    group.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        ui.filters[key] = btn.getAttribute("data-val");
        updateFilterCountBadge();
        renderMasonryFeed();
      });
    });
  });

  // Global Search Input
  const searchInput = document.getElementById("globalSearchInput");
  searchInput.addEventListener("input", (e) => {
    ui.filters.search = e.target.value;
    document.getElementById("clearSearchBtn").classList.toggle("hidden", !e.target.value);
    renderMasonryFeed();
  });

  // Escape key closes active modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
    }
  });

  syncRailAccount();
  renderWorkbenches();
  renderMasonryFeed();
});
