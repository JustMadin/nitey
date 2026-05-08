import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("ping")
  .setDescription("Check if the bot is awake 🌸");

export async function execute(interaction) {
  const ws = interaction.client.ws.ping;
  await interaction.reply({ content: `🌸 Pong! ${ws}ms`, ephemeral: true });
}
