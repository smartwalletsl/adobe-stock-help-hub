const SITE_CONFIG = {
  brandName: "Adobe Stock Contributor Help Hub",
  hero: {
    badgeLabel: "STOCKIFY-AI Chrome Extension & Hub",
    title: "Adobe Stock Contributor Help Hub",
    subtitle: "Free keywords, titles, and metadata via STOCKIFY-AI Chrome Extension — plus rules, research, and resources.",
    ctaLabel: "Download STOCKIFY-AI Extension",
    ctaHref: "#main-panel-card"
  },
  buttons: {
    primaryNav: {
      label: "Get Extension",
      href: "#main-panel-card"
    },
    secondaryNav: {
      label: "Smart Wallet SL App",
      url: "#phone-app-card"
    }
  },
  appInfo: {
    version: "v1.0.0",
    fileName: "Stock.Help.Hub.apk",
    sha256: "968ed822ef51e6a17d0de3bd33123c6668118e940a455d68a02ea626c9107b24",
    installNote: "APK download වූ පසු Files / Downloads වලින් open කර install කරන්න. Unknown apps prompt ආවොත් Allow දෙන්න; නැත්නම් browser menu එකෙන් Add to Home Screen තෝරන්න."
  },
  mobileAppDownloadUrl: "https://github.com/smartwalletsl/adobe-stock-help-hub/releases/download/v1.0.0/Stock.Help.Hub.apk",
  chromeExtensionDownloadUrl: "https://drive.google.com/file/d/1M1kdFSqMycQHjHUIfLIAaHIDnrTHYyXp/view?usp=sharing",
  navLinks: [
    { label: "App", href: "#phone-app-card" },
    { label: "Extension", href: "#main-panel-card" },
    { label: "Rules", href: "#slot-1-card" },
    { label: "Research", href: "#slot-2-card" },
    { label: "YouTube", href: "#slot-3-card" }
  ],
  rules: [
    {
      title: "1. 49 Single-Word Keywords",
      detail: "උපරිම single English words 49ක් දක්වා comma (,) වලින් වෙන් කර යොදන්න. Phrases හෝ duplicate words වළක්වා ගන්න."
    },
    {
      title: "2. Clear & Accurate Title",
      detail: "Asset එකේ සැබෑ subject එක, style එක, සහ use-case එක පැහැදිලිව පෙනෙන සේ title එක ලියන්න."
    },
    {
      title: "3. Proper Category & File Type",
      detail: "Vector (.EPS / .AI), photo/raster (.JPG), හෝ background/graphic resource වලට ගැළපෙන category එක තෝරන්න."
    },
    {
      title: "4. AI Content & Quality Check",
      detail: "AI-generated assets නම් නිසි ලෙස label/disclose කරන්න; artifacts, blur, හෝ trademarks නොමැති බව තහවුරු කරන්න."
    },
    {
      title: "5. CSV Metadata Export",
      detail: "Upload කිරීමට පෙර filename, title, keywords, සහ category එක CSV file එකක හරියට match වන බව පරීක්ෂා කරන්න."
    }
  ],
  deepResearchTopics: {
    backgrounds: {
      summary: "Gradient waves, liquid textures, and clean copy-space backdrops perform reliably.",
      angles: ["mesh gradient", "abstract wave", "soft blur", "minimal backdrop"]
    },
    vectors: {
      summary: "Monoline icons, geometric patterns, and scalable UI elements stay in steady demand.",
      angles: ["line icon", "seamless pattern", "badge set", "modern geometric"]
    },
    business: {
      summary: "Abstract growth visuals, team concepts, and presentation layouts remain evergreen.",
      angles: ["strategy concept", "digital workflow", "modern banner", "clean layout"]
    },
    seasonal: {
      summary: "Prepare holiday and event assets early so review queues clear ahead of peak demand.",
      angles: ["festive light", "celebration card", "seasonal pattern", "gift concept"]
    }
  },
  youtubeVideos: []
};
