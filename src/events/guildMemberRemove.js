import { EmbedBuilder } from "discord.js";
import { supabase } from "../lib/supabase.js";
import { formatMessage } from "../lib/format.js";

export const name = "guildMemberRemove";

export async function execute(member) {
  const { data: w } = await supabase
    .from("welcome_settings").select("*").eq("guild_id", member.guild.id).maybeSingle();

  if (w?.goodbye_enabled && w.goodbye_channel_id && w.goodbye_message) {
    const ch = await member.guild.channels.fetch(w.goodbye_channel_id).catch(() => null);
    if (ch?.isTextBased()) {
      const text = formatMessage(w.goodbye_message, { member, guild: member.guild });
      const e = new EmbedBuilder().setColor(0xc8b6ff).setDescription(text);
      await ch.send({ embeds: [e] }).catch(() => {});
    }
  }
}
