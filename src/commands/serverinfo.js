import { SlashCommandBuilder, EmbedBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("serverinfo")
  .setDescription("Info about this server");

export async function execute(interaction) {
  const g = interaction.guild;
  const e = new EmbedBuilder().setColor(0xb5e0ff).setTitle(`🌸 ${g.name}`)
    .setThumbnail(g.iconURL() ?? null)
    .addFields(
      { name: "Members", value: String(g.memberCount), inline: true },
      { name: "Owner", value: `<@${g.ownerId}>`, inline: true },
      { name: "Created", value: `<t:${Math.floor(g.createdTimestamp/1000)}:R>`, inline: true },
    );
  await interaction.reply({ embeds: [e] });
}
