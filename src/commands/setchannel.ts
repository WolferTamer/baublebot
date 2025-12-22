import {
  ApplicationCommandOptionType,
  ChannelType,
  MessageFlags,
  TextChannel,
} from "discord.js";
import type { Command } from "./index.js";
import Server from "../models/server.js";

export default {
  data: {
    name: "setchannel",
    description: "Set the channel you want Bauble Bot to post events!",
    options: [
      {
        name: "channel",
        type: ApplicationCommandOptionType.Channel,
        description: "The channel to set",
        required: true,
      },
    ],
  },
  async execute(interaction) {
    const channel = interaction.options.getChannel("channel")!;
    if (channel.type != ChannelType.GuildText) {
      await interaction.reply({
        content: "You must use a server text channel.",
        flags: MessageFlags.Ephemeral,
      });
    } else {
      const channelObj = (await interaction.client.channels.fetch(
        channel.id
      )) as TextChannel;
      if (channelObj.isSendable()) {
        try {
          const server = await Server.findOneAndUpdate(
            { _id: channelObj.guildId },
            { postchannel: channel.id },
            { upsert: true, new: true }
          );
          if (server.postchannel === channel.id) {
            await interaction.reply({
              content: `The post channel has been set to ${channelObj.toString()}!`,
            });
          } else {
            await interaction.reply({
              content:
                "The channel was not successfully updated. Please try again,",
              flags: MessageFlags.Ephemeral,
            });
          }
        } catch (e) {
          console.log(e);
          await interaction.reply({
            content:
              "An error occured while updating the channel. Please try again.",
            flags: MessageFlags.Ephemeral,
          });
        }
      }
    }
  },
} satisfies Command;
