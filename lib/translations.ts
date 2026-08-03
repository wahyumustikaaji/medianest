export type Language = "id" | "en" | "zh";

export interface TranslationSchema {
  nav: {
    home: string;
    howItWorks: string;
    features: string;
    whyUs: string;
    faq: string;
    language: string;
  };
  hero: {
    versionBadge: string;
    headlineMain: string;
    headlineSub: string;
    subtitle: string;
    placeholder: string;
    pasteBtn: string;
    downloadBtn: string;
    processing: string;
    sampleLabel: string;
    sampleTiktok: string;
    sampleIg: string;
    supportedPlatforms: string;
    invalidUrl: string;
    trustBadges: {
      hd: string;
      fast: string;
      secure: string;
      free: string;
    };
  };
  mediaPreview: {
    tiktokLabel: string;
    igLabel: string;
    noWatermark: string;
    downloadAnother: string;
    downloadHd: string;
    downloadPhoto: string;
    photoFormat: string;
    downloadMp3: string;
    copyLink: string;
    copied: string;
    preparing: string;
    completed: string;
    sampleTiktokTitle: string;
    sampleIgTitle: string;
  };
  howItWorks: {
    badge: string;
    title: string;
    desc: string;
    step01Title: string;
    step01Desc: string;
    step02Title: string;
    step02Desc: string;
    step03Title: string;
    step03Desc: string;
  };
  features: {
    badge: string;
    title: string;
    desc: string;
    items: Array<{
      title: string;
      description: string;
      badge: string;
    }>;
  };
  whyUs: {
    badge: string;
    title: string;
    desc: string;
    cards: Array<{
      title: string;
      subtitle: string;
      description: string;
      highlights: string[];
    }>;
  };
  faq: {
    badge: string;
    title: string;
    desc: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  cta: {
    badge: string;
    title: string;
    desc: string;
    placeholder: string;
    button: string;
  };
  footer: {
    desc: string;
    resources: string;
    navigation: string;
    legal: string;
    tiktokDownloader: string;
    igDownloader: string;
    reelsDownloader: string;
    mp3Converter: string;
    privacy: string;
    terms: string;
    help: string;
    contact: string;
    rights: string;
    craftedWith: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  id: {
    nav: {
      home: "Beranda",
      howItWorks: "Cara Kerja",
      features: "Fitur Utama",
      whyUs: "Keunggulan",
      faq: "FAQ",
      language: "Bahasa",
    },
    hero: {
      versionBadge: "Ultra HD & Pengunduh Tanpa Watermark",
      headlineMain: "Unduh Video TikTok & Instagram",
      headlineSub: "Kualitas HD",
      subtitle: "Unduh video, reels, foto, dan postingan carousel kualitas tertinggi. Tanpa login. Cepat dan aman.",
      placeholder: "Tempel tautan TikTok atau Instagram di sini...",
      pasteBtn: "Tempel",
      downloadBtn: "Unduh",
      processing: "Memproses...",
      sampleLabel: "Coba tautan sampel:",
      sampleTiktok: "Video TikTok",
      sampleIg: "Reel Instagram",
      supportedPlatforms: "Platform Yang Didukung",
      invalidUrl: "URL tidak valid. Harap masukkan tautan TikTok atau Instagram yang valid (contoh: https://www.tiktok.com/@... atau https://www.instagram.com/p/...)",
      trustBadges: {
        hd: "Kualitas HD",
        fast: "Unduh Cepat",
        secure: "Aman",
        free: "100% Gratis",
      },
    },
    mediaPreview: {
      tiktokLabel: "Media TikTok",
      igLabel: "Postingan Instagram",
      noWatermark: "Siap Tanpa Watermark",
      downloadAnother: "Unduh Lainnya",
      downloadHd: "Unduh Video HD",
      downloadPhoto: "Unduh Foto HD",
      photoFormat: "Foto JPG / HD",
      downloadMp3: "Unduh Audio (MP3)",
      copyLink: "Salin Tautan Langsung",
      copied: "Tautan Berhasil Disalin!",
      preparing: "Menyiapkan Unduhan HD...",
      completed: "Unduhan berhasil dimulai! Periksa folder unduhan browser Anda.",
      sampleTiktokTitle: "Tingkatkan keamanan online Anda dengan tips TikTok dari kami! 🚀",
      sampleIgTitle: "Rutinitas pagi estetik di studio Tokyo. Setup meja kerja minimalis 🌿",
    },
    howItWorks: {
      badge: "Proses Mudah",
      title: "Cara Kerja",
      desc: "Simpan video dan foto favorit Anda dalam tiga langkah praktis.",
      step01Title: "Salin Tautan",
      step01Desc: "Salin URL TikTok atau Instagram dari aplikasi sosial media Anda.",
      step02Title: "Tempel URL",
      step02Desc: "Tempelkan URL yang disalin ke kotak pengunduh MediaNest di atas.",
      step03Title: "Unduh HD",
      step03Desc: "Klik tombol unduh untuk langsung menyimpan video atau foto HD.",
    },
    features: {
      badge: "Fitur Canggih",
      title: "Dirancang untuk Media Modern",
      desc: "Semua yang Anda butuhkan untuk menyimpan dan menikmati konten favorit secara offline.",
      items: [
        {
          title: "Video Kualitas HD",
          description: "Unduh video dalam resolusi asli 1080p Full HD atau 4K tanpa kompresi.",
          badge: "Kualitas Tinggi",
        },
        {
          title: "Tanpa Watermark",
          description: "Hapus watermark TikTok secara otomatis untuk tampilan video yang bersih.",
          badge: "Video Bersih",
        },
        {
          title: "Unduh Reels",
          description: "Simpan Instagram Reels dengan lagu/audio asli dan kualitas jernih.",
          badge: "Audio Asli",
        },
        {
          title: "Unduh Foto HD",
          description: "Simpan foto postingan Instagram resolusi tinggi secara langsung.",
          badge: "Foto HD",
        },
        {
          title: "Dukungan Carousel",
          description: "Unduh seluruh galeri foto dan video multi-slide dalam satu klik.",
          badge: "Multi-Slide",
        },
        {
          title: "Proses Kilat",
          description: "Server konversi ultra-cepat memproses unduhan Anda kurang dari 1 detik.",
          badge: "Sangat Cepat",
        },
        {
          title: "Tanpa Perlu Login",
          description: "Tidak perlu mendaftar akun. 100% privasi terjaga dan anonim.",
          badge: "Privasi 100%",
        },
        {
          title: "Unduhan Tanpa Batas",
          description: "Nikmati unduhan tanpa kuota harian, batasan, atau biaya tersembunyi.",
          badge: "Gratis Selamanya",
        },
        {
          title: "Ramah HP & Aman",
          description: "Kompatibel sempurna di Safari iOS, Chrome Android, dan komputer.",
          badge: "Lintas Platform",
        },
      ],
    },
    whyUs: {
      badge: "Keunggulan Kami",
      title: "Mengapa Ribuan Pengguna Memilih MediaNest",
      desc: "Dirancang khusus dengan fokus pada kecepatan, kualitas media, dan privasi.",
      cards: [
        {
          title: "Sangat Cepat",
          subtitle: "Server Pemrosesan Sub-Detik",
          description: "Sistem server cloud kami mengekstrak dan menyiapkan unduhan secara langsung tanpa antrean.",
          highlights: ["Respon server di bawah 1 detik", "Tautan CDN langsung", "Tanpa batasan kecepatan"],
        },
        {
          title: "Kualitas Tertinggi",
          subtitle: "Ketajaman File Asli",
          description: "Kami mengambil file asli yang diunggah oleh pembuat konten tanpa menurunkan bitrate.",
          highlights: ["Resolusi 1080p & 4K asli", "Audio MP3 320kbps", "Tanpa pecah atau buram"],
        },
        {
          title: "Unduh 1 Klik",
          subtitle: "Pengalaman Tanpa Iklan",
          description: "Tanpa pop-up mengganggu, tanpa captcha, dan tanpa formulir registrasi yang rumit.",
          highlights: ["Bebas iklan mengganggu", "Tanpa kartu kredit", "Unduh langsung di HP"],
        },
      ],
    },
    faq: {
      badge: "Pertanyaan",
      title: "Pertanyaan yang Sering Diajukan",
      desc: "Segala hal yang perlu Anda ketahui tentang cara mengunduh media di MediaNest.",
      items: [
        {
          question: "Bagaimana cara mengunduh video TikTok?",
          answer:
            "Buka aplikasi TikTok, tekan menu 'Bagikan' pada video pilihan Anda, lalu tekan 'Salin Tautan'. Tempelkan tautan tersebut pada kolom pencarian MediaNest dan tekan 'Unduh'. Video tanpa watermark siap diunduh.",
        },
        {
          question: "Apakah bisa mengunduh Reel Instagram?",
          answer:
            "Tentu saja! Salin tautan Reel dari Instagram, tempel di kolom pencarian MediaNest, dan tekan tombol Unduh untuk mendapatkan file MP4 berkualitas tinggi.",
        },
        {
          question: "Apakah mendukung postingan slide / Carousel?",
          answer:
            "Ya. Jika postingan Instagram berisi banyak foto atau gabungan video (Carousel), MediaNest akan mengekstrak setiap file secara terpisah agar bisa Anda unduh semua.",
        },
        {
          question: "Apakah layanan ini gratis?",
          answer:
            "Layanan MediaNest 100% gratis selamanya. Kami tidak meminta pendaftaran akun atau biaya berlangganan apapun.",
        },
        {
          question: "Apakah bisa digunakan di HP?",
          answer:
            "Sangat bisa! MediaNest dirancang responsif dan lancar digunakan di Safari iPhone/iPad, Android Chrome, serta peramban desktop.",
        },
      ],
    },
    cta: {
      badge: "Instan & Tanpa Batas",
      title: "Mulai Mengunduh Sekarang",
      desc: "Tempelkan tautan video TikTok atau Instagram Anda untuk langsung mendapatkan file HD.",
      placeholder: "Tempel tautan TikTok atau Instagram di sini...",
      button: "Unduh Sekarang",
    },
    footer: {
      desc: "Pengunduh video & foto HD online utama untuk TikTok dan Instagram. Instan, anonim, tanpa watermark, dan 100% gratis selamanya.",
      resources: "Sumber Daya",
      navigation: "Navigasi",
      legal: "Dukungan & Hukum",
      tiktokDownloader: "Pengunduh TikTok",
      igDownloader: "Pengunduh Instagram",
      reelsDownloader: "Pengunduh Reels",
      mp3Converter: "Konverter MP3 Audio",
      privacy: "Kebijakan Privasi",
      terms: "Syarat & Ketentuan",
      help: "Pusat Bantuan",
      contact: "Hubungi Kami",
      rights: "Hak Cipta Dilindungi.",
      craftedWith: "Dibuat untuk produktivitas pembuat konten.",
    },
  },

  en: {
    nav: {
      home: "Home",
      howItWorks: "How It Works",
      features: "Features",
      whyUs: "Why Us",
      faq: "FAQ",
      language: "Language",
    },
    hero: {
      versionBadge: "Ultra HD & Watermark Remover",
      headlineMain: "Download TikTok & Instagram",
      headlineSub: "Videos in HD",
      subtitle: "Download videos, reels, photos, and carousel posts in the highest quality. No login required. Fast and secure.",
      placeholder: "Paste TikTok or Instagram link here...",
      pasteBtn: "Paste",
      downloadBtn: "Download",
      processing: "Processing...",
      sampleLabel: "Try sample link:",
      sampleTiktok: "🎵 TikTok Video",
      sampleIg: "📸 Instagram Reel",
      supportedPlatforms: "Supported Platforms",
      invalidUrl: "Invalid URL. Please enter a valid TikTok or Instagram link (e.g., https://www.tiktok.com/@... or https://www.instagram.com/p/...)",
      trustBadges: {
        hd: "HD Quality",
        fast: "Fast Download",
        secure: "Secure",
        free: "100% Free",
      },
    },
    mediaPreview: {
      tiktokLabel: "TikTok Media",
      igLabel: "Instagram Post",
      noWatermark: "No Watermark Ready",
      downloadAnother: "Download Another",
      downloadHd: "Download HD Video",
      downloadPhoto: "Download HD Photo",
      photoFormat: "JPG / HD Photo",
      downloadMp3: "Download Audio (MP3)",
      copyLink: "Copy Original Direct Link",
      copied: "Direct Link Copied!",
      preparing: "Preparing HD Download...",
      completed: "Download started successfully! Check your browser downloads folder.",
      sampleTiktokTitle: "Level up your online safety & security one TikTok tip at a time! 🚀",
      sampleIgTitle: "Mindful morning routine in Tokyo studio. Aesthetic workspace setup 🌿",
    },
    howItWorks: {
      badge: "Simple Process",
      title: "How It Works",
      desc: "Save your favorite videos and photos in three effortless steps.",
      step01Title: "Copy Link",
      step01Desc: "Copy the TikTok or Instagram URL from your app or browser.",
      step02Title: "Paste URL",
      step02Desc: "Paste the copied URL into the MediaNest input box above.",
      step03Title: "Download HD",
      step03Desc: "Click download to instantly save high-res video or images.",
    },
    features: {
      badge: "Powerful Capabilities",
      title: "Designed for Modern Media",
      desc: "Everything you need to save, archive, and enjoy high quality content offline.",
      items: [
        {
          title: "HD Video",
          description: "Download videos in original 1080p Full HD or 4K resolution without compression.",
          badge: "High Quality",
        },
        {
          title: "No Watermark",
          description: "Remove TikTok watermarks automatically for pristine, clean media playback.",
          badge: "Clean Media",
        },
        {
          title: "Download Reels",
          description: "Save Instagram Reels with full original audio track and high frame rate.",
          badge: "Full Audio",
        },
        {
          title: "Download Photos",
          description: "Extract uncompressed high-definition post photos directly from Instagram.",
          badge: "Full HD",
        },
        {
          title: "Carousel Support",
          description: "Download entire multi-slide photo galleries and video sets in one click.",
          badge: "Multi-Slide",
        },
        {
          title: "Fast Processing",
          description: "Ultra-low latency conversion servers deliver your downloads in sub-seconds.",
          badge: "Instant",
        },
        {
          title: "No Login Required",
          description: "Zero sign-up required. Completely anonymous and private downloading experience.",
          badge: "100% Private",
        },
        {
          title: "Unlimited Downloads",
          description: "Enjoy unlimited downloads with no daily quotas, paywalls, or restrictions.",
          badge: "Free Forever",
        },
        {
          title: "Mobile Friendly & Safe",
          description: "Optimized for mobile safari, chrome, iOS, Android, and desktop browsers.",
          badge: "Cross Platform",
        },
      ],
    },
    whyUs: {
      badge: "Why MediaNest",
      title: "Why Thousands Choose Us",
      desc: "Built with an obsession for speed, quality, and user privacy.",
      cards: [
        {
          title: "Lightning Fast",
          subtitle: "Sub-second processing engine",
          description: "Our distributed cloud parsing nodes extract and prepare media streams instantly without queue delays.",
          highlights: ["Sub-second server response", "Direct CDN link generation", "No bandwidth throttling"],
        },
        {
          title: "Highest Quality",
          subtitle: "Original source fidelity",
          description: "We fetch the exact raw file stream uploaded by creators, preserving maximum resolution and audio bitrate.",
          highlights: ["Uncompressed 1080p & 4K", "Original 320kbps Audio", "No pixelation artifacting"],
        },
        {
          title: "Simple One Click Download",
          subtitle: "Clean & ad-free experience",
          description: "No misleading popups, no registration forms, and no captcha challenges. Just paste your link and save.",
          highlights: ["Zero intrusive ads", "No sign-up or credit card", "Instant 1-tap mobile download"],
        },
      ],
    },
    faq: {
      badge: "Got Questions?",
      title: "Frequently Asked Questions",
      desc: "Everything you need to know about downloading TikTok and Instagram content.",
      items: [
        {
          question: "How do I download TikTok videos?",
          answer:
            "Simply open the TikTok app or website, click 'Share' on your target video, and tap 'Copy Link'. Paste the link into the MediaNest search box at the top of this page and click 'Download'. Your HD video without watermark will be ready instantly.",
        },
        {
          question: "Can I download Instagram reels?",
          answer:
            "Yes! MediaNest fully supports Instagram Reels. Copy the Reel URL from Instagram, paste it into our downloader input, and click Download. You will receive the uncompressed high-res MP4 video with full audio track.",
        },
        {
          question: "Can I download carousel posts?",
          answer:
            "Absolutely. If an Instagram post contains multiple photos or mixed videos (a carousel gallery), MediaNest extracts all individual high-resolution media items so you can download them all.",
        },
        {
          question: "Is it free?",
          answer:
            "Yes, MediaNest is 100% free forever. We do not require account registration, credit cards, or premium subscriptions. Enjoy unlimited HD downloads with zero daily caps.",
        },
        {
          question: "Does it work on mobile?",
          answer:
            "Yes, MediaNest is fully responsive and optimized for mobile devices. It works directly in Safari on iOS (iPhone & iPad), Chrome on Android, and all modern mobile and desktop web browsers.",
        },
      ],
    },
    cta: {
      badge: "Instant & Unlimited",
      title: "Start Downloading Now",
      desc: "Paste your TikTok or Instagram video link below to download high quality HD content in seconds.",
      placeholder: "Paste TikTok or Instagram link here...",
      button: "Download Now",
    },
    footer: {
      desc: "The premier online HD video & photo downloader for TikTok and Instagram. Instant, anonymous, watermark-free, and 100% free forever.",
      resources: "Resources",
      navigation: "Navigation",
      legal: "Legal & Support",
      tiktokDownloader: "TikTok Downloader",
      igDownloader: "Instagram Downloader",
      reelsDownloader: "Reels Downloader",
      mp3Converter: "Audio MP3 Converter",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      help: "Help Center",
      contact: "Contact Us",
      rights: "All rights reserved.",
      craftedWith: "Designed for creator productivity.",
    },
  },

  zh: {
    nav: {
      home: "首页",
      howItWorks: "工作原理",
      features: "功能特点",
      whyUs: "为什么选择我们",
      faq: "常见问题",
      language: "语言",
    },
    hero: {
      versionBadge: "超高清与无水印下载器",
      headlineMain: "下载 TikTok 与 Instagram",
      headlineSub: "高清视频",
      subtitle: "下载最高画质的 TikTok 视频、Reels、照片和多图轮播。无需登录，极速且安全。",
      placeholder: "在此粘贴 TikTok 或 Instagram 链接...",
      pasteBtn: "粘贴",
      downloadBtn: "下载",
      processing: "处理中...",
      sampleLabel: "尝试示例链接:",
      sampleTiktok: "🎵 TikTok 视频",
      sampleIg: "📸 Instagram Reel",
      supportedPlatforms: "支持的平台",
      invalidUrl: "无效链接。请输入有效的 TikTok 或 Instagram 链接（例如：https://www.tiktok.com/@... 或 https://www.instagram.com/p/...）",
      trustBadges: {
        hd: "高清画质",
        fast: "极速下载",
        secure: "安全可靠",
        free: "完全免费",
      },
    },
    mediaPreview: {
      tiktokLabel: "TikTok 媒体",
      igLabel: "Instagram 帖子",
      noWatermark: "已无水印准备就绪",
      downloadAnother: "下载其他",
      downloadHd: "下载高清视频",
      downloadPhoto: "下载高清照片",
      photoFormat: "JPG / 高清照片",
      downloadMp3: "下载音频 (MP3)",
      copyLink: "复制原始直链",
      copied: "直链复制成功！",
      preparing: "正在准备高清下载...",
      completed: "下载已成功开始！请检查您的浏览器下载文件夹。",
      sampleTiktokTitle: "通过 TikTok 技巧提升您的在线安全与隐私！🚀",
      sampleIgTitle: "东京工作室精致早晨仪式。极简美学工作台 setup 🌿",
    },
    howItWorks: {
      badge: "简单流程",
      title: "工作原理",
      desc: "只需三个轻松步骤即可保存您喜爱的视频和照片。",
      step01Title: "复制链接",
      step01Desc: "从您的应用程序或浏览器中复制 TikTok 或 Instagram 链接。",
      step02Title: "粘贴链接",
      step02Desc: "将复制的链接粘贴到上方的 MediaNest 输入框中。",
      step03Title: "下载高清",
      step03Desc: "点击下载按钮即可立即保存高分辨率视频或图片。",
    },
    features: {
      badge: "强大功能",
      title: "专为现代媒体打造",
      desc: "离线保存、归档和享受高质量内容所需的一切功能。",
      items: [
        {
          title: "高清视频",
          description: "下载无压缩的原画 1080p 全高清或 4K 超高清视频。",
          badge: "高清画质",
        },
        {
          title: "无水印",
          description: "自动清除 TikTok 视频水印，提供纯净画质体验。",
          badge: "纯净画质",
        },
        {
          title: "下载 Reels",
          description: "保存带有原声音轨和高帧率的 Instagram Reels 短视频。",
          badge: "完整音轨",
        },
        {
          title: "下载照片",
          description: "直接提取无损高清的 Instagram 帖子原图。",
          badge: "高清原图",
        },
        {
          title: "支持多图轮播",
          description: "一键下载多图轮播（Carousel）帖子中的所有照片与视频。",
          badge: "多图轮播",
        },
        {
          title: "极速处理",
          description: "超低延迟云转换节点，不足 1 秒完成链接解析。",
          badge: "即时响应",
        },
        {
          title: "无需登录",
          description: "无需注册或登录账号，100% 匿名保护个人隐私。",
          badge: "保护隐私",
        },
        {
          title: "无限次下载",
          description: "无每日下载上限、无付费墙，永久免费使用。",
          badge: "永久免费",
        },
        {
          title: "移动端友好",
          description: "完美适配 iOS Safari、Android Chrome 及所有桌面浏览器。",
          badge: "跨平台",
        },
      ],
    },
    whyUs: {
      badge: "为什么选择我们",
      title: "为什么数万用户选择 MediaNest",
      desc: "致力于极致速度、媒体画质与用户隐私。",
      cards: [
        {
          title: "极速响应",
          subtitle: "毫秒级云端解析引擎",
          description: "我们的分布式云节点能够瞬间提取并准备媒体流，无需排队等待。",
          highlights: ["1秒内服务器响应", "直接 CDN 下载直链", "无传输速度限制"],
        },
        {
          title: "极致画质",
          subtitle: "保持创作者原始画质",
          description: "直接获取创作者上传的原始媒体流，不压缩分辨率与音频码率。",
          highlights: ["原画 1080p & 4K", "原始 320kbps 音质", "无拉伸模糊"],
        },
        {
          title: "一键极简下载",
          subtitle: "无广告纯净体验",
          description: "没有诱导弹窗、没有繁琐验证码，也不需要填写个人注册表格。",
          highlights: ["零侵入式广告", "无需信用卡", "手机一键保存"],
        },
      ],
    },
    faq: {
      badge: "常见问题",
      title: "常见问题解答",
      desc: "关于使用 MediaNest 下载 TikTok 与 Instagram 内容的所有疑问。",
      items: [
        {
          question: "如何下载 TikTok 视频？",
          answer:
            "打开 TikTok 应用，点击视频上的“分享”并选择“复制链接”。将链接粘贴到 MediaNest 页面的搜索框中，点击“下载”即可保存无水印高清视频。",
        },
        {
          question: "可以下载 Instagram Reels 吗？",
          answer:
            "当然可以！复制 Instagram Reels 链接，粘贴到 MediaNest 框中点击下载，即可获得附带完整音轨的高清 MP4 文件。",
        },
        {
          question: "支持下载多图轮播 (Carousel) 帖子吗？",
          answer:
            "支持。如果 Instagram 帖子包含多张照片或混合视频，MediaNest 会自动解析所有单独的项目供您下载。",
        },
        {
          question: "这项服务是免费的吗？",
          answer:
            "是的，MediaNest 100% 永久免费。我们不要求任何注册或订阅费用，享受无限次高清下载。",
        },
        {
          question: "手机上可以使用吗？",
          answer:
            "完全可以！MediaNest 针对移动设备进行了深度优化，完美支持 iPhone/iPad Safari、Android Chrome 以及桌面浏览器。",
        },
      ],
    },
    cta: {
      badge: "即时且无限制",
      title: "立即开始下载",
      desc: "在下方粘贴您的 TikTok 或 Instagram 视频链接，数秒内获取高清内容。",
      placeholder: "在此粘贴 TikTok 或 Instagram 链接...",
      button: "立即下载",
    },
    footer: {
      desc: "首选的在线 TikTok 和 Instagram 高清视频照片下载器。即时、无水印、完全免费。",
      resources: "资源",
      navigation: "导航",
      legal: "法律与支持",
      tiktokDownloader: "TikTok 下载器",
      igDownloader: "Instagram 下载器",
      reelsDownloader: "Reels 下载器",
      mp3Converter: "MP3 音频转换器",
      privacy: "隐私政策",
      terms: "服务条款",
      help: "帮助中心",
      contact: "联系我们",
      rights: "保留所有权利。",
      craftedWith: "专为内容创作者效率打造。",
    },
  },
};
