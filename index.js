const fs = require("fs");
const path = require("path");
const { Client, Collection, GatewayIntentBits } = require("discord.js");

/* ------------------------------ Config ------------------------------ */

function loadConfig() {
  const configPath = path.join(__dirname, "config.json");
  if (!fs.existsSync(configPath)) return {};
  try {
    return JSON.parse(fs.readFileSync(configPath, "utf8"));
  } catch (err) {
    console.error("[Config] ملف config.json غير صالح، تأكد من الفواصل والعلامات:", err.message);
    process.exit(1);
  }
}

// يتجاهل القيم الافتراضية مثل YOUR_BOT_TOKEN_HERE
function clean(value, fallback = "") {
  const text = String(value ?? "").trim();
  return !text || text.startsWith("YOUR_") ? fallback : text;
}

const config = loadConfig();

const token = clean(process.env.DISCORD_TOKEN || config.token);
const clientId = clean(process.env.CLIENT_ID || config.clientId);
const color = clean(process.env.EMBED_COLOR || config.color, "#D4AF37");
const voiceChannelId = clean(process.env.VOICE_CHANNEL_ID || config.voiceChannelId, "0");
const logChannelId = clean(process.env.LOG_CHANNEL_ID || config.logChannelId, "0");

if (!token) {
  console.error("[Config] لم يتم ضبط التوكن. ضعه في config.json أو في متغير البيئة DISCORD_TOKEN.");
  process.exit(1);
}
if (!clientId) {
  console.warn("[Config] clientId غير مضبوط، لن يتم تسجيل الأوامر.");
}

/* ------------------------------ Client ------------------------------ */

const client = new Client({
  // لا حاجة لأي Privileged Intent
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates]
});

client.config = { token, clientId, color, voiceChannelId, logChannelId };
client.commands = new Collection();

/* ------------------------------ Loaders ----------------------------- */

function loadFiles(dir, label, onLoad) {
  if (!fs.existsSync(dir)) return;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    try {
      onLoad(require(path.join(dir, file)), file);
    } catch (err) {
      console.error(`[${label}] فشل تحميل ${file}:`, err);
    }
  }
}

loadFiles(path.join(__dirname, "commands"), "Commands", (command, file) => {
  if (command?.data && command?.execute) {
    client.commands.set(command.data.name, command);
  } else {
    console.warn(`[Commands] ${file} يفتقد data أو execute، تم تخطيه.`);
  }
});

loadFiles(path.join(__dirname, "events"), "Events", (event, file) => {
  if (!event?.name || !event?.execute) {
    console.warn(`[Events] ${file} يفتقد name أو execute، تم تخطيه.`);
    return;
  }
  const run = async (...args) => {
    try {
      await event.execute(...args, client);
    } catch (err) {
      console.error(`[Event:${event.name}] خطأ:`, err);
    }
  };
  if (event.once) client.once(event.name, run);
  else client.on(event.name, run);
});

/* --------------------------- Error handling ------------------------- */

client.on("error", (err) => console.error("[Client] خطأ:", err));
process.on("unhandledRejection", (err) => console.error("[UnhandledRejection]", err));

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    console.log(`[Process] ${signal}، جاري إيقاف البوت...`);
    client.destroy();
    process.exit(0);
  });
}

client.login(token).catch((err) => {
  console.error("[Login] فشل تسجيل الدخول، تأكد من صحة التوكن:", err.message);
  process.exit(1);
});