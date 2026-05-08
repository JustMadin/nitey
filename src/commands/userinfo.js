import { SlashCommandBuilder, EmbedBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("userinfo")
  .setDescription("Show info about a user")
  .addUserOption((o) => o.setName("user").setDescription("User"));

export async function execute(interaction) {
  const target = interaction.options.getUser("user") ?? interaction.user;
  const member = await interaction.guild.members.fetch(target.id).catch(() => null);
  const e = new EmbedBuilder().setColor(0xffb6d9).setTitle(`✨ ${target.tag}`)
    .setThumbnail(target.displayAvatarURL())
    .addFields(
      { name: "ID", value: target.id, inline: true },
      { name: "Joined", value: member ? `<t:${Math.floor(member.joinedTimestamp/1000)}:R>` : "—", inline: true },
      { name: "Created", value: `<t:${Math.floor(target.createdTimestamp/1000)}:R>`, inline: true },
    );
  await interaction.reply({ embeds: [e] });
}
