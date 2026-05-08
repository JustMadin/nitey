import { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, PermissionFlagsBits, ChannelType } from "discord.js";
import { supabase } from "../lib/supabase.js";

export const data = new SlashCommandBuilder()
  .setName("ticket-panel")
  .setDescription("Send a ticket panel in this channel")
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export async function execute(interaction) {
  const e = new EmbedBuilder().setColor(0xffb6d9)
    .setTitle("🎫 Need Help?")
    .setDescription("Click the button below to open a private ticket. Our staff will be with you soon 🌸");
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("ticket:open").setLabel("Open Ticket").setEmoji("🌸").setStyle(ButtonStyle.Primary)
  );
  await interaction.channel.send({ embeds: [e], components: [row] });
  await interaction.reply({ content: "✨ Panel sent!", ephemeral: true });
}

export async function handleButton(interaction) {
  if (interaction.customId === "ticket:open") {
    const { data: settings } = await supabase
      .from("tickets_settings").select("*").eq("guild_id", interaction.guildId).maybeSingle();

    const category = settings?.category_id;
    const ch = await interaction.guild.channels.create({
      name: `ticket-${interaction.user.username}`.slice(0, 90),
      type: ChannelType.GuildText,
      parent: category ?? undefined,
      permissionOverwrites: [
        { id: interaction.guild.roles.everyone, deny: [PermissionFlagsBits.ViewChannel] },
        { id: interaction.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
        ...(settings?.staff_role_id ? [{ id: settings.staff_role_id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] }] : []),
      ],
    });
    const closeRow = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId("ticket:close").setLabel("Close").setStyle(ButtonStyle.Danger)
    );
    await ch.send({
      content: `<@${interaction.user.id}> ${settings?.staff_role_id ? `<@&${settings.staff_role_id}>` : ""}`,
      embeds: [new EmbedBuilder().setColor(0xffb6d9).setTitle("🌸 Ticket Opened").setDescription("Staff will be with you shortly. Click **Close** when done.")],
      components: [closeRow],
    });
    await interaction.reply({ content: `✨ Ticket created: <#${ch.id}>`, ephemeral: true });
  } else if (interaction.customId === "ticket:close") {
    await interaction.reply({ content: "🌸 Closing in 5s..." });
    setTimeout(() => interaction.channel.delete().catch(() => {}), 5000);
  }
}
