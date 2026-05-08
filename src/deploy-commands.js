import "dotenv/config";
import { REST, Routes } from "discord.js";
import { readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const commands = [];
const dir = join(__dirname, "commands");
for (const file of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
  const mod = await import(pathToFileURL(join(dir, file)).href);
  if (mod.data) commands.push(mod.data.toJSON());
}

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_BOT_TOKEN);

console.log(`🌸 Deploying ${commands.length} slash commands globally...`);
const data = await rest.put(
  Routes.applicationCommands(process.env.DISCORD_CLIENT_ID),
  { body: commands },
);
console.log(`✨ Deployed ${data.length} commands. (May take up to 1h to appear globally)`);
