import { Events } from "discord.js";
import type { Event } from "./index.js";
import { messageChance, messageTypeChance } from "../util/random.js";

export default {
  name: Events.MessageCreate,
  async execute(message) {
    console.log("huh");
    if (!message.author.bot && message.guild && messageChance()) {
      const eventType = messageTypeChance();
      console.log("time to send a message!");
    }
  },
} satisfies Event<Events.MessageCreate>;
