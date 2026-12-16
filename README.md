Admin Bot Pack

بوت إدارة متكامل لسيرفرات Discord، منظم باستخدام مجلدات commands وevents، مع إمكانية الانضمام تلقائيًا إلى روم صوتي وإعادة الاتصال عند انقطاع الاتصال، وذلك من خلال ملف الإعدادات config.json.

✨ المميزات
/highadmin — قائمة أدوات الإدارة العليا، وتتضمن:
حظر الأعضاء (Ban).
فك الحظر (Unban).
إرسال رسائل خاصة (DM).
تتطلب صلاحية Administrator.
/warn — تحذير الأعضاء وحفظ التحذيرات، ويتطلب صلاحية Moderate Members.
🎧 الانضمام تلقائيًا إلى الروم الصوتي المحدد في الإعدادات.
🔄 إعادة الاتصال بالروم الصوتي تلقائيًا عند انقطاع الاتصال.
📋 نظام تسجيل اختياري لعمليات الحظر والتحذير في روم تحدده.
⚙️ طريقة التشغيل
ثبّت Node.js 18 أو أحدث.
افتح مجلد المشروع ونفّذ الأمر التالي:
bash
npm install

افتح ملف config.json وعدّل الإعدادات التالية:
token: توكن البوت من Discord Developer Portal.
clientId: معرّف التطبيق (Application ID).
color: لون رسائل Embed.
voiceChannelId: معرّف الروم الصوتي، أو 0 لتعطيل ميزة الدخول الصوتي.
logChannelId: معرّف روم السجلات، أو 0 لتعطيل نظام التسجيل.
شغّل البوت باستخدام الأمر:
bash
npm start


ملاحظة: يمكنك استخدام متغيرات البيئة بدلًا من وضع الإعدادات مباشرة في config.json:

DISCORD_TOKEN
CLIENT_ID
EMBED_COLOR
VOICE_CHANNEL_ID
LOG_CHANNEL_ID
⚠️ تنبيه أمني: لا تشارك توكن البوت مع أي شخص، ولا ترفعه إلى GitHub أو تضعه في ملفات عامة.
🤖 دعوة البوت إلى السيرفر

من خلال Discord Developer Portal > OAuth2 > URL Generator، اختر الصلاحيات التالية:

Scopes:

bot
applications.commands

Bot Permissions:

Ban Members
Moderate Members
View Channels
Connect
Send Messages
Embed Links

بعد دعوة البوت، تأكد من رفع رتبته فوق الرتب التي تريد منه إدارتها.

Privileged Gateway Intents: لا يحتاج البوت إلى أي Privileged Gateway Intents وفقًا للميزات المذكورة.

🛠️ الدعم الفني

للحصول على الدعم الفني أو الإبلاغ عن مشكلة أو الاستفسار عن المشروع، يمكنك الانضمام إلى سيرفر الدعم الفني:

https://discord.gg/PxRHvCJfPd

📊 معلومات المشروع

![GitHub Repo Size](https://img.shields.io/github/repo-size/the-vortexstudio/admin-bot?style=for-the-badge)

![GitHub Last Commit](https://img.shields.io/github/last-commit/the-vortexstudio/admin-bot?style=for-the-badge)

![GitHub Top Language](https://img.shields.io/github/languages/top/the-vortexstudio/admin-bot?style=for-the-badge)

![GitHub Stars](https://img.shields.io/github/stars/the-vortexstudio/admin-bot?style=for-the-badge)

![GitHub Forks](https://img.shields.io/github/forks/the-vortexstudio/admin-bot?style=for-the-badge)

![GitHub Issues](https://img.shields.io/github/issues/the-vortexstudio/admin-bot?style=for-the-badge)

![DOWNLOAD](https://img.shields.io/badge/DOWNLOAD-ADMIN_BOT-7B2CF5?style=for-the-badge)

© الحقوق

جميع الحقوق محفوظة لـ VORTEX STUDIO.

يُرجى الحفاظ على حقوق المطور عند استخدام المشروع أو إعادة نشره.
