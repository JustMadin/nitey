import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from "discord.js";
import { supabase } from "../lib/supabase.js";

export const data = new SlashCommandBuilder()
  .setName("ban")
  .setDescription("Ban a user from the server")
  .addUserOption((o) => o.setName("user").setDescription("User to ban").setRequired(true))
  .addStringOption((o) => o.setName("reason").setDescription("Reason"))
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers);

export async function execute(interaction) {
  const target = interaction.options.getUser("user", true);
  const reason = interaction.options.getString("reason") ?? "No reason provided";
  await interaction.guild.members.ban(target.id, { reason });
  await supabase.from("mod_actions").insert({
    guild_id: interaction.guildId,
    moderator_id: interaction.user.id,
    target_id: target.id,
    action: "ban",
    reason,
  });
  const e = new EmbedBuilder().setColor(0xff8fb3).setTitle("🔨 User Banned")
    .setDescription(`**${target.tag}** was banned\n**Reason:** ${reason}`);
  await interaction.reply({ embeds: [e] });
}
