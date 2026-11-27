(() => {
  const MANIFEST_URL = "latest.json";
  const LANGUAGE_KEY = "tayer-language";

  const TEXT = {
    ar: {
      brand: "طاير",
      headline: "انقل ملفاتك بين الكمبيوتر والموبايل بأقصى سرعة",
      lead: "على نفس الواي فاي أو كابل الشبكة. من غير إنترنت، ومن غير حساب، ومن غير إعلانات، ومشفّر من الطرفين.",
      allDownloads: "كل التنزيلات",
      windowsHint: "ويندوز 10 و11 بنظام 64 بت. شغّل ملف التثبيت وكمّل الخطوات.",
      androidHint: "Android 7.0 أو أحدث. افتح الملف واسمح بالتثبيت من المتصفح.",
      downloadWindows: "تحميل لـ Windows",
      downloadAndroid: "تحميل APK",
      fullChangelog: "كل الإصدارات",
      releasesPage: "صفحة الإصدارات على GitHub",
      howTitle: "إزاي تستخدمه",
      step1: "ثبّت طاير على الجهازين.",
      step2: "وصّلهم بنفس الواي فاي أو الكابل أو الـ Hotspot.",
      step3: "اختار الجهاز من القائمة وابعت الملفات، والطرف التاني يوافق.",
      primaryWindows: "تحميل طاير لـ Windows",
      primaryAndroid: "تحميل طاير لـ Android",
      detectedWindows: "اخترنالك نسخة Windows لأنك فاتح من كمبيوتر Windows.",
      detectedAndroid: "اخترنالك ملف APK لأنك فاتح من موبايل Android.",
      unsupported: "طاير لسه مش متاح على جهازك ده. نزّله على كمبيوتر Windows أو موبايل Android من تحت.",
      version: (version) => `الإصدار ${version}`,
      whatsNew: (version) => `الجديد في ${version}`,
      footer: (version, date) => `طاير ${version} · ${date}`,
      megabytes: (value) => `${value} ميجا`,
      loadFailed: "مقدرناش نجيب آخر إصدار. افتح صفحة الإصدارات على GitHub.",
      switchTo: "English",
      title: "طاير · Tayer — تحميل",
    },
    en: {
      brand: "Tayer",
      headline: "Move files between your PC and phone at full speed",
      lead: "Over the same Wi-Fi or network cable. No internet, no account, no ads, encrypted end to end.",
      allDownloads: "All downloads",
      windowsHint: "Windows 10 and 11 (64-bit). Run the installer and follow the steps.",
      androidHint: "Android 7.0 or newer. Open the file and allow installs from your browser.",
      downloadWindows: "Download for Windows",
      downloadAndroid: "Download APK",
      fullChangelog: "All versions",
      releasesPage: "Releases on GitHub",
      howTitle: "How it works",
      step1: "Install Tayer on both devices.",
      step2: "Connect them to the same Wi-Fi, cable or hotspot.",
      step3: "Pick the device from the list and send your files; the other side accepts.",
      primaryWindows: "Download Tayer for Windows",
      primaryAndroid: "Download Tayer for Android",
      detectedWindows: "We picked the Windows version because you're on a Windows PC.",
      detectedAndroid: "We picked the APK because you're on an Android phone.",
      unsupported: "Tayer isn't available for this device yet. Get it for a Windows PC or an Android phone below.",
      version: (version) => `Version ${version}`,
      whatsNew: (version) => `What's new in ${version}`,
      footer: (version, date) => `Tayer ${version} · ${date}`,
      megabytes: (value) => `${value} MB`,
      loadFailed: "Couldn't load the latest version. Open the releases page on GitHub.",
      switchTo: "العربية",
      title: "Tayer — Download",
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

  function chooseLanguage() {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (saved && TEXT[saved]) return saved;
    return (navigator.language || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";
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
      element.textContent = text[element.dataset.i18n];
    });
    document.getElementById("language-toggle").textContent = text.switchTo;
  }

  function applyAssets() {
    if (!manifest) return;
    document.querySelectorAll("[data-asset]").forEach((link) => {
      const asset = manifest.assets[link.dataset.asset];
      if (asset) link.href = asset.url;
    });
    document.querySelectorAll("[data-size]").forEach((element) => {
      const asset = manifest.assets[element.dataset.size];
      element.textContent = asset ? formatSize(asset.size) : "";
    });
  }

  function applyPrimary() {
    const text = TEXT[language];
    const platformKey = detectPlatform();
    const platform = platformKey && PLATFORMS[platformKey];
    const asset = platform && manifest && manifest.assets[platform.asset];
    document.getElementById("primary-download").hidden = !asset;
    document.getElementById("unsupported-note").hidden = Boolean(platform);
    document.getElementById("unsupported-note").textContent = text.unsupported;
    Object.values(PLATFORMS).forEach((candidate) => {
      document.getElementById(candidate.card).classList.toggle("recommended", candidate === platform);
    });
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
    applyText();
    if (!manifest) return;
    applyAssets();
    applyPrimary();
    applyWhatsNew();
  }

  document.getElementById("language-toggle").addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";
    localStorage.setItem(LANGUAGE_KEY, language);
    render();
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
