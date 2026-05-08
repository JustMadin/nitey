import { handleButton as handleTicket } from "../commands/ticket.js";

export const name = "interactionCreate";

export async function execute(interaction) {
  if (interaction.isButton()) {
    if (interaction.customId.startsWith("ticket:")) return handleTicket(interaction);
    return;
  }
  if (!interaction.isChatInputCommand()) return;
  const cmd = interaction.client.commands.get(interaction.commandName);
  if (!cmd) return;
  try {
    await cmd.execute(interaction);
  } catch (err) {
    console.error(err);
    const reply = { content: "🌸 Something went wrong!", ephemeral: true };
    if (interaction.replied || interaction.deferred) await interaction.followUp(reply);
    else await interaction.reply(reply);
  }
}
