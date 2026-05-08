import { supabase } from "../lib/supabase.js";

export const name = "guildCreate";

export async function execute(guild) {
  console.log(`🌸 Joined ${guild.name} (${guild.id})`);
  // Mark bot_in_guild=true for any user_guilds rows matching this guild
  await supabase.from("user_guilds").update({ bot_in_guild: true }).eq("guild_id", guild.id);
}
