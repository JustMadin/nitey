import "dotenv/config";
import { REST, Routes } from "discord.js";
import { readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const commands = [];
const dir = join(__dirname, "commands");

// قراءة ملفات الأوامر من مجلد commands
for (const file of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
  const mod = await import(pathToFileURL(join(dir, file)).href);
  if (mod.data) {
    commands.push(mod.data.toJSON());
  }
}

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_BOT_TOKEN);

(async () => {
  try {
    const clientId = process.env.DISCORD_CLIENT_ID;
    const guildId = process.env.DISCORD_GUILD_ID; // أضف هذا المتغير في Railway إذا أردت سرعة البرق

    if (guildId) {
      console.log(`🌸 Deploying ${commands.length} commands locally to Guild: ${guildId}`);
      await rest.put(
        Routes.applicationGuildCommands(clientId, guildId),
        { body: commands }
      );
      console.log("✨ Commands deployed INSTANTLY to your server!");
    } else {
      console.log(`🌸 Deploying ${commands.length} commands globally...`);
      await rest.put(
        Routes.applicationCommands(clientId),
        { body: commands }
      );
      console.log("✨ Commands deployed globally! (Might take up to 1 hour to appear everywhere)");
    }
  } catch (error) {
    console.error("❌ Error deploying commands:", error);
  }
})();
