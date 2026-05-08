import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from "discord.js";
import { supabase } from "../lib/supabase.js";

export const data = new SlashCommandBuilder()
  .setName("kick")
  .setDescription("Kick a user")
  .addUserOption((o) => o.setName("user").setDescription("User").setRequired(true))
  .addStringOption((o) => o.setName("reason").setDescription("Reason"))
  .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers);

export async function execute(interaction) {
  const target = interaction.options.getUser("user", true);
  const reason = interaction.options.getString("reason") ?? "No reason provided";
  const member = await interaction.guild.members.fetch(target.id);
  await member.kick(reason);
  await supabase.from("mod_actions").insert({
    guild_id: interaction.guildId, moderator_id: interaction.user.id,
    target_id: target.id, action: "kick", reason,
  });
  const e = new EmbedBuilder().setColor(0xffb4d8).setTitle("👢 User Kicked")
    .setDescription(`**${target.tag}** was kicked\n**Reason:** ${reason}`);
  await interaction.reply({ embeds: [e] });
}
