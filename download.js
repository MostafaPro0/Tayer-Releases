(() => {
  const MANIFEST_URL = "latest.json";
  const LANGUAGE_KEY = "tayer-language";
  const THEME_KEY = "tayer-theme";

  const TEXT = {
    ar: {
      brand: "طاير",
      loadingSub: "نقل ملفات فائق السرعة عبر الشبكة المحلية",
      releasesShort: "الإصدارات",
      headline: "انقل ملفاتك بين الكمبيوتر والموبايل بأقصى سرعة للشبكة",
      lead: "عبر الواي فاي أو كابل الشبكة أو نقطة الاتصال مباشرة. بدون إنترنت، وبدون حساب، وبدون إعلانات، مع تشفير كامل واستكمال تلقائي للنقل.",
      otherPlatforms: "كل الأنظمة ↓",
      choosePlatform: "اختر نسختك للتحميل",
      spec1Title: "سرعة الشبكة الكاملة",
      spec1Desc: "Wi-Fi أو Ethernet أو Hotspot بدون إنترنت",
      spec2Title: "تشفير طرف لطرف",
      spec2Desc: "اتصال مباشر بدون أي خوادم سحابية",
      spec3Title: "استكمال تلقائي",
      spec3Desc: "يكمل الملفات الكبيرة من حيث توقفت",
      spec4Title: "مجاني ونظيف",
      spec4Desc: "بدون تسجيل حساب وبدون أي إعلانات",
      allDownloads: "كل التنزيلات",
      downloadsSub: "ثبّت طاير على الكمبيوتر والموبايل لتبدأ الإرسال والاستقبال فورًا.",
      recommendedBadge: "مقترح لجهازك",
      windowsHint: "ويندوز 10 و11 بنظام 64 بت. شغّل مثبّت البرنامج وكمّل الخطوات، أو استخدم النسخة المحمولة بدون تثبيت.",
      androidHint: "أندرويد 7.0 أو أحدث. افتح ملف الـ APK بعد التحميل واسمح بالتثبيت من المتصفح أو مدير الملفات.",
      downloadWindows: "تحميل مثبّت Windows",
      downloadPortable: "نسخة ZIP محمولة",
      downloadAndroid: "تحميل ملف APK",
      copyHash: "نسخ",
      copiedHash: "تم النسخ ✓",
      fullChangelog: "سجل كل الإصدارات",
      releasesPage: "صفحة الإصدارات على GitHub",
      howTitle: "إزاي تستخدمه",
      step1Title: "ثبّت طاير على الجهازين",
      step1: "نزّل نسخة Windows على الكمبيوتر وملف الـ APK على الموبايل.",
      step2Title: "وصّلهم على نفس الشبكة",
      step2: "نفس الواي فاي أو كابل الشبكة أو نقطة اتصال الموبايل (Hotspot) بدون حاجة للإنترنت.",
      step3Title: "اختار الجهاز وابعت فورًا",
      step3: "هيظهر الجهاز التاني تلقائيًا؛ اختار ملفاتك أو فولدراتك والطرف التاني يوافق على الاستلام.",
      primaryWindows: "تحميل طاير لـ Windows",
      primaryAndroid: "تحميل طاير لـ Android",
      detectedWindows: "اخترنالك مثبّت Windows تلقائيًا لأنك فاتح من كمبيوتر Windows.",
      detectedAndroid: "اخترنالك ملف APK تلقائيًا لأنك فاتح من موبايل Android.",
      unsupported: "طاير متاح حاليًا لأجهزة Windows و Android — تقدر تحمّلهم مباشرة من الأسفل.",
      version: (version) => `الإصدار ${version}`,
      whatsNew: (version) => `الجديد في الإصدار ${version}`,
      footer: (version, date) => `طاير ${version} · ${date}`,
      megabytes: (value) => `${value} ميجا`,
      loadFailed: "تعذّر قراءة بيانات آخر إصدار تلقائيًا — يمكنك التحميل مباشرة من صفحة الإصدارات على GitHub.",
      switchTo: "English",
      title: "طاير · Tayer — تحميل",
    },
    en: {
      brand: "Tayer",
      loadingSub: "Fast local file transfer across your devices",
      releasesShort: "Releases",
      headline: "Move files between your PC and phone at full LAN speed",
      lead: "Directly over Wi-Fi, Ethernet, or hotspot. No internet, no account, no ads — encrypted end-to-end with automatic transfer resume.",
      otherPlatforms: "All platforms ↓",
      choosePlatform: "Choose your platform",
      spec1Title: "Full Local Speed",
      spec1Desc: "Wi-Fi, Ethernet, or hotspot with zero internet",
      spec2Title: "End-to-End TLS",
      spec2Desc: "Direct peer-to-peer with no cloud relay",
      spec3Title: "Auto-Resume",
      spec3Desc: "Continues interrupted multi-GB transfers",
      spec4Title: "Free & Clean",
      spec4Desc: "No account required and zero ads",
      allDownloads: "All downloads",
      downloadsSub: "Install Tayer on your PC and phone to start sending and receiving right away.",
      recommendedBadge: "Recommended for your device",
      windowsHint: "Windows 10 and 11 (64-bit). Run the setup installer and follow the steps, or grab the portable ZIP.",
      androidHint: "Android 7.0 or newer. Open the downloaded APK and allow installation from your browser or file manager.",
      downloadWindows: "Download Installer (.exe)",
      downloadPortable: "Portable (.zip)",
      downloadAndroid: "Download APK",
      copyHash: "Copy",
      copiedHash: "Copied ✓",
      fullChangelog: "All versions",
      releasesPage: "Releases on GitHub",
      howTitle: "How it works",
      step1Title: "Install Tayer on both devices",
      step1: "Install the Windows setup on your PC and the APK on your Android phone.",
      step2Title: "Connect to the same network",
      step2: "Same Wi-Fi router, Ethernet cable, or mobile hotspot — no internet connection needed.",
      step3Title: "Pick the device and send",
      step3: "Nearby devices appear automatically; pick your files or folders and accept on the other side.",
      primaryWindows: "Download Tayer for Windows",
      primaryAndroid: "Download Tayer for Android",
      detectedWindows: "Selected the Windows 64-bit installer for your PC.",
      detectedAndroid: "Selected the Android APK package for your phone.",
      unsupported: "Tayer is currently available for Windows PCs and Android phones below.",
      version: (version) => `Version ${version}`,
      whatsNew: (version) => `What's new in ${version}`,
      footer: (version, date) => `Tayer ${version} · ${date}`,
      megabytes: (value) => `${value} MB`,
      loadFailed: "Couldn't fetch the latest release metadata — you can download directly from GitHub Releases.",
      switchTo: "العربية",
      title: "Tayer — Fast Local File Transfer",
    },
  };

  const PLATFORMS = {
    windows: {
      asset: "windows-x64-setup",
      card: "card-windows",
      label: "primaryWindows",
      note: "detectedWindows",
      icon: '<svg viewBox="0 0 24 24"><path d="M3 5.5 10 4.5v7H3zM11 4.3 21 3v8.5H11zM3 12.5h7v7l-7-1zM11 12.5h10V21l-10-1.4z"/></svg>',
    },
    android: {
      asset: "android",
      card: "card-android",
      label: "primaryAndroid",
      note: "detectedAndroid",
      icon: '<svg viewBox="0 0 24 24"><path d="M6 18a1 1 0 0 0 1 1h1v3h2v-3h4v3h2v-3h1a1 1 0 0 0 1-1V8H6zM3.5 8A1.5 1.5 0 0 0 2 9.5v6a1.5 1.5 0 0 0 3 0v-6A1.5 1.5 0 0 0 3.5 8m17 0A1.5 1.5 0 0 0 19 9.5v6a1.5 1.5 0 0 0 3 0v-6A1.5 1.5 0 0 0 20.5 8M15.5 2.2l1.3-1.3-.7-.7-1.5 1.5A5.9 5.9 0 0 0 12 1a5.9 5.9 0 0 0-2.6.7L7.9.2l-.7.7 1.3 1.3A6 6 0 0 0 6 7h12a6 6 0 0 0-2.5-4.8M10 5H9V4h1zm5 0h-1V4h1z"/></svg>',
    },
  };

  const BYTES_PER_MEGABYTE = 1024 * 1024;

  let manifest = null;
  let language = chooseLanguage();
  let theme = chooseTheme();

  function chooseLanguage() {
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      if (saved && TEXT[saved]) return saved;
    } catch (_) {}
    return (navigator.language || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";
  }

  function chooseTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
  }

  function detectPlatform() {
    const agent = navigator.userAgent || "";
    if (/Android/i.test(agent)) return "android";
    if (/iPhone|iPad|iPod/i.test(agent)) return null;
    const hintedPlatform = navigator.userAgentData && navigator.userAgentData.platform;
    if (hintedPlatform === "Windows" || /Windows NT/i.test(agent)) return "windows";
    return null;
  }

  function formatSize(bytes) {
    return TEXT[language].megabytes(Math.round(bytes / BYTES_PER_MEGABYTE));
  }

  function notesFor(field) {
    const notes = manifest && manifest[field];
    if (!notes) return null;
    return notes[language] || notes.en || null;
  }

  function applyText() {
    const text = TEXT[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = text.title;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (text[key]) element.textContent = text[key];
    });
    document.getElementById("language-toggle").textContent = text.switchTo;
  }

  function applyAssets() {
    if (!manifest || !manifest.assets) return;

    const headerVer = document.getElementById("header-version");
    if (manifest.version) {
      headerVer.textContent = `v${manifest.version}`;
      headerVer.hidden = false;
    }

    document.querySelectorAll("[data-asset]").forEach((link) => {
      const asset = manifest.assets[link.dataset.asset];
      if (asset && asset.url) {
        link.href = asset.url;
        link.hidden = false;
      }
    });

    document.querySelectorAll("[data-size]").forEach((element) => {
      const asset = manifest.assets[element.dataset.size];
      element.textContent = asset && asset.size ? formatSize(asset.size) : "";
    });

    document.querySelectorAll("[data-sha-box]").forEach((box) => {
      const key = box.dataset.shaBox;
      const asset = manifest.assets[key];
      const codeEl = box.querySelector("[data-sha]");
      if (asset && asset.sha256 && codeEl) {
        codeEl.textContent = asset.sha256;
        codeEl.title = asset.sha256;
        box.hidden = false;
      }
    });
  }

  function applyPrimary() {
    const text = TEXT[language];
    const platformKey = detectPlatform();
    const platform = platformKey && PLATFORMS[platformKey];
    const asset = platform && manifest && manifest.assets && manifest.assets[platform.asset];

    Object.values(PLATFORMS).forEach((candidate) => {
      const card = document.getElementById(candidate.card);
      if (card) card.classList.toggle("recommended", candidate === platform);
    });

    const primaryWrap = document.getElementById("primary-download");
    const fallbackWrap = document.getElementById("fallback-download");
    const unsupportedNote = document.getElementById("unsupported-note");

    if (!manifest) {
      primaryWrap.hidden = true;
      fallbackWrap.hidden = false;
      return;
    }

    primaryWrap.hidden = !asset;
    fallbackWrap.hidden = Boolean(asset);
    unsupportedNote.hidden = Boolean(platform);
    if (!platform) {
      unsupportedNote.textContent = text.unsupported;
    }

    if (!asset) return;
    document.getElementById("primary-link").href = asset.url;
    document.getElementById("primary-icon").innerHTML = platform.icon;
    document.getElementById("primary-label").textContent = text[platform.label];
    document.getElementById("primary-meta").textContent = `${text.version(manifest.version)} · ${formatSize(asset.size)}`;
    document.getElementById("detected-note").textContent = text[platform.note];
  }

  function applyWhatsNew() {
    const text = TEXT[language];
    const section = document.getElementById("whats-new");
    if (!manifest) {
      section.hidden = true;
      return;
    }
    const summary = notesFor("summary");
    const changes = notesFor("changes") || [];
    document.getElementById("whats-new-title").textContent = text.whatsNew(manifest.version);
    document.getElementById("whats-new-date").textContent = manifest.published || "";
    document.getElementById("whats-new-summary").textContent = summary || "";
    const list = document.getElementById("whats-new-changes");
    list.replaceChildren(...changes.map((change) => {
      const item = document.createElement("li");
      item.textContent = change;
      return item;
    }));
    document.getElementById("footer-version").textContent = text.footer(manifest.version, manifest.published);
    section.hidden = false;
  }

  function showLoadFailure() {
    const note = document.getElementById("unsupported-note");
    note.textContent = TEXT[language].loadFailed;
    note.hidden = false;
  }

  function render() {
    applyTheme();
    applyText();
    applyPrimary();
    if (!manifest) return;
    applyAssets();
    applyWhatsNew();
  }

  document.getElementById("language-toggle").addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch (_) {}
    render();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
    applyTheme();
  });

  document.querySelectorAll("[data-copy-sha]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.copySha;
      const asset = manifest && manifest.assets && manifest.assets[key];
      if (!asset || !asset.sha256 || !navigator.clipboard) return;
      navigator.clipboard.writeText(asset.sha256).then(() => {
        button.textContent = TEXT[language].copiedHash;
        setTimeout(() => {
          button.textContent = TEXT[language].copyHash;
        }, 1800);
      });
    });
  });

  render();
  fetch(MANIFEST_URL, { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    })
    .then((loaded) => {
      manifest = loaded;
      render();
    })
    .catch(showLoadFailure);
})();
