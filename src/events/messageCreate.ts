import { Events, TextChannel, type TextBasedChannel } from "discord.js";
import type { Event } from "./index.js";
import { messageChance, messageTypeChance } from "../util/random.js";
import Server from "../models/server.js";

export default {
  name: Events.MessageCreate,
  async execute(message) {
    if (!message.author.bot && message.guild && messageChance()) {
      try {
        let guildInfo = await Server.findById(message.guildId!);
        if (!guildInfo) {
          guildInfo = await Server.create({ _id: message.guildId! });
        }
        if (guildInfo.postchannel) {
          const eventType = messageTypeChance();
          const channel = (await message.guild.channels.fetch(
            guildInfo.postchannel!
          )) as TextChannel | null;
          if (!channel) {
            return;
          }
          channel.send(`an event happened of type ${eventType}`);
        }
      } catch (e) {
        console.log(e);
      }
    }
  },
} satisfies Event<Events.MessageCreate>;
