import "dotenv/config";
import { Client, Collection, GatewayIntentBits, Partials } from "discord.js";
import { readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildModeration,
  ],
  partials: [Partials.Channel, Partials.Message, Partials.GuildMember],
});

client.commands = new Collection();

// Load commands
const commandsDir = join(__dirname, "commands");
for (const file of readdirSync(commandsDir).filter((f) => f.endsWith(".js"))) {
  const mod = await import(pathToFileURL(join(commandsDir, file)).href);
  if (mod.data && mod.execute) client.commands.set(mod.data.name, mod);
}

// Load events
const eventsDir = join(__dirname, "events");
for (const file of readdirSync(eventsDir).filter((f) => f.endsWith(".js"))) {
  const mod = await import(pathToFileURL(join(eventsDir, file)).href);
  if (mod.name && mod.execute) client.on(mod.name, (...args) => mod.execute(...args));
}

client.once("ready", () => {
  console.log(`✨ ${client.user.tag} is online and ready! 🌸`);
  client.user.setPresence({ activities: [{ name: "/help • nitey 🌸" }] });
});

const token = process.env.DISCORD_BOT_TOKEN;
if (!token) {
  console.error("❌ DISCORD_BOT_TOKEN missing in .env");
  process.exit(1);
}
client.login(token);
