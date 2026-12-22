(() => {
  const MANIFEST_URL = "latest.json";
  const LANGUAGE_KEY = "tayer-language";
  const THEME_KEY = "tayer-theme";

  const TEXT = {
    ar: {
      brand: "طاير",
      loadingSub: "نقل ملفات فائق السرعة عبر الشبكة المحلية",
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
      guideNav: "دليل الاستخدام",
      contactNav: "تواصل معانا",
      privacyNav: "سياسة الخصوصية",
      poweredBy: "تم البرمجة بواسطة",
      guideTitle: "دليل الاستخدام",
      guideSub: "كل اللي محتاجه عشان توصّل أجهزتك وتبعت وتستقبل، خطوة بخطوة.",
      contactTitle: "تواصل معانا",
      contactSub: "عندك سؤال أو فكرة أو مشكلة؟ كلّم فريق BaytBit على طول.",
      developerName: "BaytBit",
      developerRole: "الشركة المطوّرة لطاير",
      contactCall: "اتصال",
      contactWhatsApp: "واتساب",
      contactEmail: "إيميل",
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
      loadFailed: "تعذّر تحميل بيانات آخر إصدار. حدّث الصفحة وجرّب تاني.",
      switchTo: "English",
      title: "طاير · Tayer — تحميل",
    },
    en: {
      brand: "Tayer",
      loadingSub: "Fast local file transfer across your devices",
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
      guideNav: "User guide",
      contactNav: "Contact us",
      privacyNav: "Privacy policy",
      poweredBy: "Powered by",
      guideTitle: "User guide",
      guideSub: "Everything you need to connect your devices, send and receive, step by step.",
      contactTitle: "Contact us",
      contactSub: "Questions, ideas or a problem? Reach the BaytBit team directly.",
      developerName: "BaytBit",
      developerRole: "The company behind Tayer",
      contactCall: "Call",
      contactWhatsApp: "WhatsApp",
      contactEmail: "Email",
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
      loadFailed: "Couldn't load the latest release. Refresh the page and try again.",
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

  const GUIDE = {
    "ar": [
      [
        "البداية",
        [
          "نزّل طاير على كل جهاز عايز تنقل بينه، من الصفحة دي.",
          "افتح طاير على الجهازين، وكل جهاز هيظهر للتاني في صفحة الأجهزة لوحده."
        ]
      ],
      [
        "توصيل الأجهزة",
        [
          "أسهل طريقة: وصّل الجهازين على نفس الواي فاي، أو على نفس الراوتر بكابل.",
          "مفيش واي فاي؟ شغّل الـ Hotspot من موبايل ووصّل الجهاز التاني عليه.",
          "الجهاز مش ظاهر؟ دوس على أيقونة الـ QR فوق في صفحة الأجهزة وصوّر الكود من الجهاز التاني، ومن نفس الشاشة تقدر تعمل شبكة واي فاي مباشرة.",
          "بين موبايل وكمبيوتر تقدر تستخدم كابل USB: شغّل USB Tethering من إعدادات الموبايل.",
          "كابل بين موبايلين مش بيعمل شبكة، استخدم كود QR بداله."
        ]
      ],
      [
        "إرسال الملفات",
        [
          "في صفحة الأجهزة اختار الجهاز، وبعدين اختار ملفات أو فولدر.",
          "على Windows اسحب الملفات وسيبها على الجهاز، أو اعمل كليك يمين عليها واختار “إرسال بطاير”.",
          "على Android شارك أي ملف من أي تطبيق واختار طاير.",
          "ابعت نص أو لينك من قايمة الجهاز، والطرف التاني ينسخه بضغطة."
        ]
      ],
      [
        "استلام الملفات",
        [
          "قبل أي استلام بتظهرلك رسالة توافق أو ترفض، وعلى الموبايل تقدر ترد من الإشعار.",
          "الملفات بتتحفظ في فولدر Tayer ومتقسمة حسب نوعها، وتلاقيها كلها في صفحة “المستلمة”.",
          "تقدر تغيّر مكان الحفظ من الإعدادات."
        ]
      ],
      [
        "الاقتران والخصوصية",
        [
          "طاير بيستقبل من الأجهزة المقترنة بس. اقترن بجهاز من قايمته في صفحة الأجهزة، أو بتصوير كود QR.",
          "لو جهاز مش مقترن حاول يبعتلك، هيجيلك إشعار فيه زرار “اقترن”.",
          "تقدر تقفل الإعداد ده أو تشيل أي جهاز مقترن من الإعدادات في “الخصوصية والأذونات”.",
          "كل نقل متشفّر ورايح على طول بين الجهازين، من غير أي سيرفر في النص."
        ]
      ],
      [
        "تصفّح ملفات جهاز تاني",
        [
          "اختار “تصفّح الملفات” من قايمة الجهاز ونزّل اللي محتاجه.",
          "الجهاز التاني لازم يوافق الأول، مرة واحدة أو على طول."
        ]
      ],
      [
        "لو النقل وقف",
        [
          "لو الاتصال اتقطع، كمّل النقل من “لم يكتمل” في صفحة النقل من غير ما تبدأ من الأول.",
          "النقل اللي فشل فيه زرار “حاول تاني”."
        ]
      ],
      [
        "مشاكل وحلول",
        [
          "الجهاز مش ظاهر: اتأكد إن طاير مفتوح على الجهازين وإنهم على نفس الشبكة، أو استخدم كود QR.",
          "النقل بطيء: استخدم كابل أو واي فاي 5 جيجا وخليك قريب من الراوتر. جدول السرعات كامل موجود جوه البرنامج في الإعدادات > دليل الاستخدام.",
          "اترفض عشان مش مقترن: اقترن بالجهاز الأول.",
          "على Windows لو ظهرلك سؤال عن صلاحية الشبكة، اسمح لطاير."
        ]
      ]
    ],
    "en": [
      [
        "Getting started",
        [
          "Install Tayer on every device you want to move files between, from this page.",
          "Open Tayer on both devices. Each one shows up on the other's Devices page by itself."
        ]
      ],
      [
        "Connecting devices",
        [
          "The easiest way: put both devices on the same Wi-Fi, or plug them into the same router with a cable.",
          "No Wi-Fi? Turn on the hotspot on a phone and connect the other device to it.",
          "Device not showing? Tap the QR icon at the top of the Devices page and scan the code from the other device. The same screen can also create a direct Wi-Fi network.",
          "Between a phone and a computer you can use a USB cable: turn on USB tethering in the phone's settings.",
          "A cable between two phones doesn't create a network. Use a QR code instead."
        ]
      ],
      [
        "Sending files",
        [
          "On the Devices page pick a device, then choose files or a folder.",
          "On Windows, drag files onto a device, or right-click files and choose “Send with Tayer”.",
          "On Android, share any file from any app and choose Tayer.",
          "Send text or a link from the device's menu, and the other side copies it with one tap."
        ]
      ],
      [
        "Receiving files",
        [
          "Before anything arrives you're asked to accept or decline. On a phone you can answer from the notification.",
          "Files are saved in the Tayer folder, sorted by type, and you'll find them all on the Received page.",
          "You can change where files are saved from Settings."
        ]
      ],
      [
        "Pairing and privacy",
        [
          "Tayer receives from paired devices only. Pair from a device's menu on the Devices page, or by scanning a QR code.",
          "When a device you haven't paired with tries to send you something, you get a notification with a Pair button.",
          "Turn this off, or remove paired devices, from Settings under Privacy and permissions.",
          "Every transfer is encrypted and goes straight between the two devices, with no server in between."
        ]
      ],
      [
        "Browsing another device",
        [
          "Choose “Browse files” from a device's menu and download what you need.",
          "The other device has to allow it first, once or always."
        ]
      ],
      [
        "If a transfer stops",
        [
          "If the connection drops, finish the transfer from “Unfinished” on the Transfers page without starting over.",
          "A transfer that failed has a Try again button."
        ]
      ],
      [
        "Problems and fixes",
        [
          "Device not showing: make sure Tayer is open on both and they're on the same network, or use a QR code.",
          "Slow transfer: use a cable or 5 GHz Wi-Fi and stay close to the router. The full speed comparison is in the app under Settings > User guide.",
          "Refused because you're not paired: pair with the device first.",
          "On Windows, if you're asked about network access, allow Tayer."
        ]
      ]
    ]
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

  function applyGuide() {
    const list = document.getElementById("guide-list");
    list.replaceChildren(...GUIDE[language].map(([title, steps], index) => {
      const topic = document.createElement("details");
      topic.className = "guide-topic";
      topic.open = index === 0;
      const summary = document.createElement("summary");
      summary.textContent = title;
      const items = document.createElement("ol");
      items.replaceChildren(...steps.map((step) => {
        const item = document.createElement("li");
        item.textContent = step;
        return item;
      }));
      topic.append(summary, items);
      return topic;
    }));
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
    applyGuide();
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
