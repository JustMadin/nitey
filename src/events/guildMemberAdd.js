import { EmbedBuilder } from "discord.js";
import { supabase } from "../lib/supabase.js";
import { formatMessage } from "../lib/format.js";

export const name = "guildMemberAdd";

export async function execute(member) {
  // Welcome message
  const { data: w } = await supabase
    .from("welcome_settings").select("*").eq("guild_id", member.guild.id).maybeSingle();

  if (w?.enabled && w.channel_id && w.message) {
    const ch = await member.guild.channels.fetch(w.channel_id).catch(() => null);
    if (ch?.isTextBased()) {
      const text = formatMessage(w.message, { member, guild: member.guild });
      const e = new EmbedBuilder().setColor(0xffb6d9).setDescription(text)
        .setThumbnail(member.user.displayAvatarURL());
      await ch.send({ content: `<@${member.id}>`, embeds: [e] }).catch(() => {});
    }
  }

  // Auto roles
  const { data: ar } = await supabase
    .from("autoroles").select("*").eq("guild_id", member.guild.id).maybeSingle();
  if (ar) {
    const roles = member.user.bot ? (ar.bot_roles ?? []) : (ar.human_roles ?? []);
    for (const roleId of roles) {
      await member.roles.add(roleId).catch(() => {});
    }
  }
}
