# Rizz Bot

A small Discord bot with three slash commands:

- `/rizz name:<name> details:<details>` to save an entry
- `/edit current_name:<name> [new_name] [new_details]` to update the name, details, or both
- `/pulled [name]` to show one entry, or list all saved names when no name is provided

## Setup

1. Run `npm install`
2. Copy `.env.example` to `.env`
3. Fill in your Discord bot token, client ID, and test guild ID
4. Register commands with `npm run register`
5. Start the bot with `npm start`

## Docker

Build and run locally:

```powershell
docker build -t rizz-bot .
docker run -d --name rizz-bot --restart unless-stopped --env-file .env -v ${PWD}\data:/app/data rizz-bot
```

If you want the container to register slash commands each time it starts, set this in `.env`:

```env
REGISTER_COMMANDS_ON_START=true
```

## CasaOS

This bot can run on CasaOS as a Docker app.

Files included for that:

- `Dockerfile`
- `docker-compose.yml`
- `.github/workflows/docker-publish.yml`

### Before you deploy

Push the repo to GitHub and let GitHub Actions publish the container image to GitHub Container Registry.

The workflow publishes:

```text
ghcr.io/lucabucciferro1/rizz-bot:latest
```

Then edit `docker-compose.yml` and set:

```text
DISCORD_TOKEN: your-bot-token-here
DISCORD_CLIENT_ID: your-application-client-id-here
DISCORD_GUILD_ID: your-server-id-here
```

You can also change the host data folder if your CasaOS machine uses a different path:

```text
/DATA/AppData/rizz-bot/data:/app/data
```

### CasaOS deployment

1. In GitHub, open the `Actions` tab and let the `Publish Docker Image` workflow run once.
2. In the package settings, make sure the container package is visible to the system that will pull it.
3. In CasaOS, use the custom compose/app option and load `docker-compose.yml`.
4. Set your real `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, and `DISCORD_GUILD_ID`.
5. Start the app.

The bot data will be stored in the mounted CasaOS folder, so `entries.json` survives container restarts.

## Notes

- Data is stored in `data/entries.json`
- Command registration is set up for one guild for faster testing
