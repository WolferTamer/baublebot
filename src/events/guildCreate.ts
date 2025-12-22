import { Events, TextChannel } from "discord.js";
import type { Event } from "./index.js";
import Server from "../models/server.js";

export default {
  name: Events.GuildCreate,
  async execute(guild) {
    const sendChannel =
      guild.systemChannel ??
      (guild.channels.cache.find(
        (c) =>
          c.isTextBased() &&
          c.permissionsFor(guild.client.user)?.has("SendMessages")
      ) as TextChannel);

    await Server.create({
      _id: guild.id,
    });

    if (sendChannel) {
      sendChannel.send(
        "Thank you for adding me! Please use `/setchannel` to choose which channel I should send events in."
      );
    }
  },
} satisfies Event<Events.GuildCreate>;
