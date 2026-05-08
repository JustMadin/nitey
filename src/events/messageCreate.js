import { supabase } from "../lib/supabase.js";

export const name = "messageCreate";

const INVITE_RE = /(discord\.gg\/|discord\.com\/invite\/)/i;
const LINK_RE = /https?:\/\//i;
const spamMap = new Map(); // userId -> [timestamps]

export async function execute(message) {
  if (message.author.bot || !message.guild) return;
  if (message.member?.permissions.has("ManageMessages")) {
    // Auto-responder still runs for staff
  }

  // Automod
  const { data: rules } = await supabase
    .from("automod_rules").select("*").eq("guild_id", message.guild.id);
  for (const r of rules ?? []) {
    if (!r.enabled) continue;
    let trigger = false;
    if (r.rule_type === "invites" && INVITE_RE.test(message.content)) trigger = true;
    if (r.rule_type === "links" && LINK_RE.test(message.content) && !INVITE_RE.test(message.content)) trigger = true;
    if (r.rule_type === "spam") {
      const arr = (spamMap.get(message.author.id) ?? []).filter((t) => Date.now() - t < 5000);
      arr.push(Date.now());
      spamMap.set(message.author.id, arr);
      if (arr.length >= 5) trigger = true;
    }
    if (trigger) {
      await message.delete().catch(() => {});
      if (r.action === "warn") {
        await message.channel.send(`⚠️ <@${message.author.id}>, ${r.rule_type} not allowed.`).catch(() => {});
      } else if (r.action === "mute" && message.member) {
        await message.member.timeout(10 * 60_000, "Automod").catch(() => {});
      } else if (r.action === "kick" && message.member) {
        await message.member.kick("Automod").catch(() => {});
      }
      return;
    }
  }

  // Auto responder
  const { data: responders } = await supabase
    .from("auto_responder").select("*").eq("guild_id", message.guild.id).eq("enabled", true);
  for (const r of responders ?? []) {
    const triggerMatch = r.match_type === "exact"
      ? message.content.toLowerCase() === r.trigger.toLowerCase()
      : message.content.toLowerCase().includes(r.trigger.toLowerCase());
    if (triggerMatch) {
      await message.reply(r.response).catch(() => {});
      break;
    }
  }
}
