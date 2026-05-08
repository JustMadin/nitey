import { SlashCommandBuilder, PermissionFlagsBits } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("clear")
  .setDescription("Bulk delete messages (1-100)")
  .addIntegerOption((o) => o.setName("amount").setDescription("How many").setRequired(true).setMinValue(1).setMaxValue(100))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const amount = interaction.options.getInteger("amount", true);
  const deleted = await interaction.channel.bulkDelete(amount, true);
  await interaction.reply({ content: `🧹 Cleared ${deleted.size} messages 🌸`, ephemeral: true });
}
