# 🌸 Nitey Bot

Discord bot that runs the dashboard's settings live. Reads from the same database the dashboard writes to.

## What's inside

- **Slash commands**: `/ping` `/ban` `/kick` `/mute` `/clear` `/userinfo` `/serverinfo` `/ticket-panel`
- **Events**: welcome, goodbye, auto-roles, automod (spam/links/invites), auto-responder, ticket buttons
- **Database sync**: reads `welcome_settings`, `autoroles`, `automod_rules`, `auto_responder`, `tickets_settings`, writes `mod_actions`

## Local test

```bash
cd bot
cp .env.example .env   # fill in your tokens
npm install
npm run deploy         # registers slash commands once
npm start
```

## Deploy to Railway (recommended, free tier)

1. Push your project to GitHub (Lovable's GitHub integration handles this).
2. Go to https://railway.app → **New Project** → **Deploy from GitHub repo**.
3. Pick this repo. Railway auto-detects the `bot/` folder if you set it as the **Root Directory** (Settings → Service → Root Directory: `bot`).
4. In **Variables**, add:
   - `DISCORD_BOT_TOKEN` — from Discord Developer Portal → Bot → Reset Token
   - `DISCORD_CLIENT_ID` — from Discord Developer Portal → General Information → Application ID
   - `SUPABASE_URL` — `https://zzaqvieivguuthdszehb.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY` — from Lovable → Cloud → Settings → API Keys → service_role
5. Railway deploys automatically. Check **Deploy Logs** for `✨ ... is online`.
6. Run command deployment **once** locally (or add a one-shot Railway service):
   ```bash
   cd bot && npm run deploy
   ```

## Invite the bot to your server

Use this URL (replace `CLIENT_ID`):
```
https://discord.com/api/oauth2/authorize?client_id=CLIENT_ID&permissions=8&scope=bot%20applications.commands
```

`permissions=8` = Administrator (easiest). For least privilege use `permissions=1393999697462` (Manage Server, Kick, Ban, Manage Roles, Manage Channels, Manage Messages, Moderate Members, View Audit Log, Read+Send Messages).

## Required Discord Portal setup

1. https://discord.com/developers/applications → **New Application**
2. **Bot** tab → **Add Bot** → enable **MESSAGE CONTENT INTENT** + **SERVER MEMBERS INTENT**
3. **OAuth2 → Redirects** add:
   ```
   https://id-preview--8ad49bd3-e49f-4310-8914-e77daa999f56.lovable.app/api/public/auth/discord/callback
   ```
   And after publishing, also add your published URL's callback.
