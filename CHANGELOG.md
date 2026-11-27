# Tayer · سجل التغييرات · Changelog

## 0.1.0 · 2026-11-27

### بالعربي

أول إصدار من طاير: نقل ملفات سريع ومشفّر بين الكمبيوتر والموبايل.

- نقل الملفات والفولدرات على 4 قنوات متوازية بأجزاء 4 ميجا، مع التحقق من كل جزء
- اكتشاف الأجهزة القريبة تلقائياً على الواي فاي وكابل النت والـ Hotspot والـ USB Tethering، وتفضيل الكابل لما يكون متاح
- استكمال النقل لو الاتصال اتقطع، من غير إعادة الأجزاء اللي وصلت
- تشفير TLS 1.3 مع التحقق من شهادة الجهاز التاني
- رسالة موافقة قبل استلام أي ملفات، وإمكانية الإلغاء من الطرفين
- إرسال نصوص وروابط ونسخها بضغطة
- المشاركة لطاير من أي تطبيق على Android
- سحب وإفلات الملفات على الأجهزة في Windows
- سجل للنقل بيفضل بعد قفل التطبيق، وإعادة المحاولة للنقل اللي اتقطع
- إبقاء النقل شغال في الخلفية على Android
- الحفظ في فولدر التنزيلات على Android بعد الموافقة على الصلاحية
- التحديث التلقائي من مستودع الإصدارات مع التحقق من سلامة الملف
- واجهة بالعربي والإنجليزي، ووضع فاتح وغامق

### English

The first release of Tayer: fast, encrypted file transfer between computers and phones.

- Files and folders travel over 4 parallel channels in 4 MB chunks, each one verified
- Nearby devices are found automatically over Wi-Fi, a network cable, a hotspot or USB tethering, preferring the cable when available
- Transfers resume after a dropped connection without resending what already arrived
- TLS 1.3 encryption that verifies the other device's certificate
- You approve every incoming transfer, and either side can cancel
- Send text and links, and copy them with one tap
- Share to Tayer from any Android app
- Drag and drop files onto devices on Windows
- Transfer history that survives restarts, with retry for interrupted transfers
- Transfers keep running in the background on Android
- Save into the Downloads folder on Android once you allow it
- Automatic updates from the releases repository with an integrity check
- Arabic and English interface with light and dark themes
