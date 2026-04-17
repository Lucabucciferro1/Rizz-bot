require("dotenv").config();
const { Client, Events, GatewayIntentBits } = require("discord.js");
const { addEntry, getEntryByName, readEntries, updateEntry } = require("./storage");
const { registerCommands } = require("./register-commands");

const { DISCORD_TOKEN, REGISTER_COMMANDS_ON_START } = process.env;

if (!DISCORD_TOKEN) {
  throw new Error("Missing DISCORD_TOKEN in .env.");
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) {
    return;
  }

  if (interaction.commandName === "rizz") {
    const name = interaction.options.getString("name", true);
    const details = interaction.options.getString("details", true);

    try {
      const entry = addEntry(name, details, interaction.user.tag);
      await interaction.reply(`Saved **${entry.name}** with details: ${entry.details}`);
    } catch (error) {
      await interaction.reply({ content: error.message, ephemeral: true });
    }

    return;
  }

  if (interaction.commandName === "edit") {
    const currentName = interaction.options.getString("current_name", true);
    const newName = interaction.options.getString("new_name");
    const newDetails = interaction.options.getString("new_details");

    if (!newName && !newDetails) {
      await interaction.reply({
        content: "Provide `new_name`, `new_details`, or both.",
        ephemeral: true
      });
      return;
    }

    try {
      const updatedEntry = updateEntry(currentName, {
        name: newName,
        details: newDetails
      });

      await interaction.reply(
        `Updated **${updatedEntry.name}**. Details: ${updatedEntry.details}`
      );
    } catch (error) {
      await interaction.reply({ content: error.message, ephemeral: true });
    }

    return;
  }

  if (interaction.commandName === "pulled") {
    const name = interaction.options.getString("name");

    if (!name) {
      const entries = readEntries();

      if (entries.length === 0) {
        await interaction.reply("No saved names yet.");
        return;
      }

      const names = entries.map((entry) => `- ${entry.name}`).join("\n");
      await interaction.reply(`Saved names:\n${names}`);
      return;
    }

    const entry = getEntryByName(name);

    if (!entry) {
      await interaction.reply({ content: `No entry found for "${name}".`, ephemeral: true });
      return;
    }

    await interaction.reply(`**${entry.name}**\n${entry.details}`);
  }
});

async function startBot() {
  if (REGISTER_COMMANDS_ON_START === "true") {
    await registerCommands();
  }

  await client.login(DISCORD_TOKEN);
}

startBot().catch((error) => {
  console.error("Failed to start bot:", error);
  process.exit(1);
});
