import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from "discord.js";
import { supabase } from "../lib/supabase.js";

export const data = new SlashCommandBuilder()
  .setName("mute")
  .setDescription("Timeout a user (in minutes)")
  .addUserOption((o) => o.setName("user").setDescription("User").setRequired(true))
  .addIntegerOption((o) => o.setName("minutes").setDescription("Duration").setRequired(true))
  .addStringOption((o) => o.setName("reason").setDescription("Reason"))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getUser("user", true);
  const minutes = interaction.options.getInteger("minutes", true);
  const reason = interaction.options.getString("reason") ?? "No reason";
  const member = await interaction.guild.members.fetch(target.id);
  await member.timeout(minutes * 60_000, reason);
  await supabase.from("mod_actions").insert({
    guild_id: interaction.guildId, moderator_id: interaction.user.id,
    target_id: target.id, action: "mute", reason, duration: minutes * 60,
  });
  const e = new EmbedBuilder().setColor(0xc8b6ff).setTitle("🔇 User Muted")
    .setDescription(`**${target.tag}** muted for ${minutes} min\n**Reason:** ${reason}`);
  await interaction.reply({ embeds: [e] });
}
