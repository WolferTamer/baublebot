import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  type: { type: String, required: true, default: "bauble" },
  progress: { type: Number, required: true, default: 0 },
});

const serverSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  postchannel: { type: String, required: false },
  events: { type: [eventSchema], required: true, default: [] },
});

const Server = mongoose.model("Server", serverSchema);

export default Server;
