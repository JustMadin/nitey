import { supabase } from "../lib/supabase.js";

export const name = "guildDelete";

export async function execute(guild) {
  console.log(`👋 Left ${guild.name} (${guild.id})`);
  await supabase.from("user_guilds").update({ bot_in_guild: false }).eq("guild_id", guild.id);
}
