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

CasaOS can import the included [docker-compose.casaos.yml](c:/Users/lucab/Documents/Rizz%20bot/docker-compose.casaos.yml).

1. In CasaOS, open the custom install/import flow for a compose app
2. Build the image on the CasaOS machine from this project with `docker build -t rizz-bot:latest .`
3. Paste the contents of `docker-compose.casaos.yml`
4. Fill in `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, and `DISCORD_GUILD_ID`
5. Keep the `/DATA/AppData/rizz-bot/data:/app/data` volume so entries persist
6. Start the app

The compose file defaults `REGISTER_COMMANDS_ON_START` to `true` so CasaOS will register the slash commands automatically on boot.

## GitHub To CasaOS

If you want this to appear as a downloadable app source in CasaOS from GitHub:

1. Push this repo to GitHub
2. Publish a container image to GitHub Container Registry by creating a release tag like `v1.0.0`
3. Update [Apps/rizz-bot/docker-compose.yml](c:/Users/lucab/Documents/Rizz%20bot/Apps/rizz-bot/docker-compose.yml) with your real GitHub username and repo name
4. In CasaOS, add this source URL:

```text
https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO/archive/refs/heads/main.zip
```

The GitHub Actions workflow at [.github/workflows/docker-publish.yml](c:/Users/lucab/Documents/Rizz%20bot/.github/workflows/docker-publish.yml) publishes versioned images to GitHub Container Registry, which is what the CasaOS app definition pulls during install.

## Notes

- Data is stored in `data/entries.json`
- Command registration is set up for one guild for faster testing
