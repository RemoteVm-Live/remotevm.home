# فاز اول — مهاجرت iframe به server.online-exam.ir

## هدف
انتقال کامل استودیوی انتقال تصویر و تمام URLها و ارتباطات iframe از `live.remotevm.ir` به `server.online-exam.ir`، بدون پارامتر سفارشی `wss` و بدون وابستگی به Worker متعلق به hucanna.

## دامنه
- ساخت URLهای Push، View، Room/Conference، OBS و دعوت با Origin واحد سرور جدید.
- حذف تزریق پارامتر `wss` از query string؛ استفاده از تنظیمات signaling پیش‌فرض سرور مقصد.
- اصلاح مقصد `postMessage` و اعتبارسنجی `event.origin` به Origin جدید.
- حفظ کنترل امنیتی `event.source === vdoFrame.contentWindow`.
- تقویت مدیریت خطا و پاک‌سازی handlerها/timerها در چرخه شروع، ریست و توقف.
- حفظ ساختار HTML و مجوزهای iframe موجود؛ در این تغییر نیازی به بازنویسی UI نیست.

## تصمیم معماری
Origin سرور فقط یک‌بار در `assets/main.js` تعریف می‌شود:
`VIDEO_SERVER_ORIGIN = 'https://server.online-exam.ir'`.

تمام URLهای استودیو از این ثابت ساخته می‌شوند. هیچ fallback یا ارجاع اجرایی به دامنه قدیمی نباید باقی بماند.

## پیاده‌سازی
1. تعریف ثابت مرکزی Origin و Base URL.
2. تغییر fallback تابع URL به Base URL جدید.
3. حذف کامل تزریق `wss=wss://vdo-signaling-relay-v2.hucanna-shop.workers.dev/ws`.
4. مهاجرت URLهای Push/View/Room/OBS/Invite.
5. مهاجرت مقصد پیام mute و Origin validation.
6. افزودن مدیریت `iframe.onerror` با محافظت در برابر تلاش‌های قدیمی.
7. پاک‌سازی onload/onerror و timeoutها هنگام توقف.
8. اجرای بررسی‌های ایستا برای دامنه قدیمی، Worker، پارامتر wss، Origin و مسیرهای URL.

## آزمون‌ها و معیار پذیرش
- [x] تمام URLهای ساخته‌شده از Origin مرکزی استفاده می‌کنند.
- [x] پارامتر سفارشی `wss` تزریق نمی‌شود.
- [x] نام Worker مربوط به hucanna در کد اجرایی وجود ندارد.
- [x] مقصد `postMessage` با Origin جدید برابر است.
- [x] پیام دریافتی فقط با تطبیق هم‌زمان source و origin پذیرفته می‌شود.
- [x] handler خطای iframe و محافظ attempt دارد.
- [x] هنگام توقف، handlerها و timerها پاک می‌شوند.
- [ ] بارگذاری واقعی iframe روی دامنه مقصد در مرورگر تأیید شود.
- [ ] اتصال Push، View و Conference و دریافت پیام‌های API در مرورگر واقعی تأیید شود.
- [ ] مجوزهای دوربین/میکروفون، CSP و signaling پیش‌فرض سرور مقصد در محیط واقعی تأیید شوند.

## محدودیت اعتبارسنجی
تست‌های مرورگر واقعی، WebRTC، دسترسی دوربین/میکروفون، WebSocket signaling، CSP و گواهی TLS از طریق ویرایش فایل GitHub قابل اثبات نیستند و باید پس از استقرار آزمایشی روی دامنه والد بررسی شوند. حذف پارامتر سفارشی `wss` به معنی حذف نیاز VDO.Ninja به signaling نیست؛ سرور جدید باید signaling پیش‌فرض فعال و قابل دسترسی داشته باشد.

## وضعیت
کد فاز اول در شاخه مستقل `server-online-exam-ir` اعمال شده است. این شاخه Deploy یا Merge نشده است.
