# داربست فلزی فرهاد — وب‌سایت

بازسازی کامل صفحه اصلی «داربست فلزی فرهاد» به‌صورت یک وب‌سایت واقعی و ریسپانسیو با React.

## اجرا

این پروژه بدون مرحله build اجرا می‌شود. صفحه با هر بار درخواست از فایل‌های منبع خوانده
می‌شود، بنابراین تغییر در `index.html`، `src/` و `assets/` بعد از رفرش دیده می‌شود.

```bash
# در محیط Base44 سرویس web روی پورت 3000 در حال اجراست
curl -s http://localhost:3000/ | head
```

برای اجرای محلی بدون Docker کافی است یک سرور استاتیک در ریشه مخزن اجرا کنید:

```bash
python3 -m http.server 3000
```

## ساختار

```
index.html                 صفحه اصلی (RTL، فونت Vazirmatn)
src/app.js                 ریشه اپلیکیشن و ترکیب بخش‌ها
src/bootstrap.js           mount کردن React روی #root
src/components/            TopBar, Header, Hero, TrustIndicators,
                           AboutSection, ServicesSection, Footer, Icons
src/styles/                استایل هر بخش + base + responsive
src/vendor/                React 18 (UMD) و htm (بدون مرحله build)
assets/img/                تصاویر هیرو، کارت خدمات و پس‌زمینه‌ها
assets/fonts/              Vazirmatn (woff2)
```

React به‌صورت UMD و بدون مرحله کامپایل با `htm` (جایگزین سبک JSX) استفاده می‌شود تا
پروژه در همین محیط استاتیک اجرا شود.

## طراحی

- پالت: کرم `#F5F2EE`، سرمه‌ای `#1B2B38`، نارنجی `#C76D49`، سفید `#FFFFFF`
- هندسه بخش‌ها (برش مورب هیرو، کارت‌های خدمات و لبه چندنقطه‌ای فوتر) از روی تصویر مرجع
  اندازه‌گیری و با `clip-path` / SVG پیاده شده است.
- فاصله‌ها و عرض‌ها بر پایه ویوپورت مرجع ۱۲۷۹ پیکسل تنظیم شده‌اند.
