const { SlashCommandBuilder } = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("rizz")
    .setDescription("Add a new rizz entry")
    .addStringOption((option) =>
      option.setName("name").setDescription("Name to save").setRequired(true)
    )
    .addStringOption((option) =>
      option.setName("details").setDescription("Details for this entry").setRequired(true)
    ),
  new SlashCommandBuilder()
    .setName("edit")
    .setDescription("Edit an existing rizz entry")
    .addStringOption((option) =>
      option
        .setName("current_name")
        .setDescription("Current name of the entry")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName("new_name")
        .setDescription("New name for the entry")
        .setRequired(false)
    )
    .addStringOption((option) =>
      option
        .setName("new_details")
        .setDescription("New details for the entry")
        .setRequired(false)
    ),
  new SlashCommandBuilder()
    .setName("pulled")
    .setDescription("Show one saved entry or list all saved names")
    .addStringOption((option) =>
      option
        .setName("name")
        .setDescription("Name of the entry to show")
        .setRequired(false)
    )
];

module.exports = commands;
