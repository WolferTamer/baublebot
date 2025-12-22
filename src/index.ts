// Require the necessary discord.js classes
import { Client, Events, GatewayIntentBits } from "discord.js";
import { loadEvents } from "./util/loaders.js";
import mongoose from "mongoose";
const token = process.env.DISCORD_TOKEN;

// Create a new client instance
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

const events = await loadEvents(new URL("events/", import.meta.url), false);

// Register the event handlers
for (const event of events) {
  client[event.once ? "once" : "on"](event.name, async (...args) => {
    try {
      await event.execute(...args);
    } catch (error) {
      console.error(`Error executing event ${String(event.name)}:`, error);
    }
  });
}

// Try to connect to the database, exit the program if unable to
connect()
  .then(() => {
    console.log("Connected to the database!");
  })
  .catch((err) => {
    console.log(err);
    process.exit(1);
  });

async function connect() {
  await mongoose.connect(
    process.env.MONGO_URI ?? "mongodb://127.0.0.1:27017/bauble"
  );
}
// Log in to Discord with your client's token
client.login(token);
