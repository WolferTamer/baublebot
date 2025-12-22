import process from "node:process";
import {
  REST,
  type RESTPostAPIChatInputApplicationCommandsJSONBody,
} from "discord.js";
import { API } from "@discordjs/core/http-only";
import { loadCommands } from "./loaders.js";

const commands = await loadCommands(new URL("../commands/", import.meta.url));
const commandData = [...commands.values()].map((command) => command.data);

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN!);
const api = new API(rest);

const result = await api.applicationCommands.bulkOverwriteGlobalCommands(
  process.env.APPLICATION_ID!,
  commandData
);

console.log(`Successfully registered ${result.length} global commands.`);

if (process.env.GUILD_ID) {
  const commandGuildData = [...commands.values()].map(
    (command) => command.data as RESTPostAPIChatInputApplicationCommandsJSONBody
  );
  const guildResult = await api.applicationCommands.bulkOverwriteGuildCommands(
    process.env.APPLICATION_ID!,
    process.env.GUILD_ID,
    commandGuildData
  );
  console.log(
    `Successfully registered ${guildResult.length} application commands.`
  );
}
