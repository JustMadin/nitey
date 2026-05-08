// Replace placeholders like {user}, {server}, {memberCount}
export function formatMessage(template, { member, guild }) {
  if (!template) return "";
  return template
    .replaceAll("{user}", `<@${member.id}>`)
    .replaceAll("{username}", member.user?.username ?? member.displayName ?? "user")
    .replaceAll("{server}", guild.name)
    .replaceAll("{memberCount}", String(guild.memberCount));
}
