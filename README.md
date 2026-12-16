# Admin Bot Pack

بوت إدارة لسيرفرات دسكورد منظم بمجلدات `commands` و `events` مع دخول صوتي تلقائي عبر `config.json`.

## المميزات
- `/highadmin` — قائمة الإدارة العليا (حظر، فك حظر، رسالة خاصة) للأدمنستريتور فقط.
- `/warn` — تحذير عضو وحفظه (يتطلب صلاحية Timeout Members).
- دخول تلقائي لروم صوتي مع إعادة اتصال عند الانقطاع.
- سجل اختياري لعمليات الحظر والتحذير في روم تحدده.

## التشغيل
1. ثبّت Node.js بنسخة 18 أو أحدث.
2. من داخل مجلد المشروع نفّذ: `npm install`
3. عدّل `config.json`:
   - `token`: توكن البوت من Developer Portal.
   - `clientId`: آيدي التطبيق (Application ID).
   - `color`: لون الـ Embed.
   - `voiceChannelId`: آيدي الروم الصوتي، أو `0` لتعطيل الدخول الصوتي.
   - `logChannelId`: آيدي روم السجل، أو `0` لتعطيله.
4. شغّل البوت: `npm start`

يمكنك بدل ذلك استخدام متغيرات البيئة: `DISCORD_TOKEN` و `CLIENT_ID` و `EMBED_COLOR` و `VOICE_CHANNEL_ID` و `LOG_CHANNEL_ID`.
**لا تشارك التوكن مع أحد ولا ترفعه على GitHub.**

## دعوة البوت
في Developer Portal > OAuth2 > URL Generator اختر:
- Scopes: `bot` و `applications.commands`
- الصلاحيات: Ban Members، Moderate Members، View Channels، Connect

ثم ارفع رتبة البوت فوق الرتب التي تريد إدارتها.

لا يحتاج البوت لأي Privileged Intent.

## الدعم الفني
لأي مشكلة أو استفسار أو مساعدة، تفضل بدخول سيرفر الدعم الفني:
https://discord.gg/PxRHvCJfPd

## معلومات

[![GitHub Repo Size](https://img.shields.io/github/repo-size/the-vortexstudio/admin-bot?style=for-the-badge)](https://github.com/the-vortexstudio/admin-bot)
[![GitHub Last Commit](https://img.shields.io/github/last-commit/the-vortexstudio/admin-bot?style=for-the-badge)](https://github.com/the-vortexstudio/admin-bot/commits/main)
[![GitHub Top Language](https://img.shields.io/github/languages/top/the-vortexstudio/admin-bot?style=for-the-badge)](https://github.com/the-vortexstudio/admin-bot)
[![GitHub Stars](https://img.shields.io/github/stars/the-vortexstudio/admin-bot?style=for-the-badge)](https://github.com/the-vortexstudio/admin-bot/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/the-vortexstudio/admin-bot?style=for-the-badge)](https://github.com/the-vortexstudio/admin-bot/network/members)
[![GitHub Issues](https://img.shields.io/github/issues/the-vortexstudio/admin-bot?style=for-the-badge)](https://github.com/the-vortexstudio/admin-bot/issues)
[![DOWNLOAD](https://img.shields.io/badge/DOWNLOAD-ADMIN_BOT-7B2CF5?style=for-the-badge)](https://github.com/the-vortexstudio/admin-bot/raw/refs/heads/main/admin-bot%20%20%3B%20By%20vortex%20studio.zip)

## الحقوق
جميع الحقوق محفوظه لـ **vortex studio** .
