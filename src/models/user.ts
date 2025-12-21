import mongoose from "mongoose";

const treeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    growth: { type: Number, required: true },
    decorations: { type: [String], required: true },
  },
  { _id: false }
);
const questSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    progress: { type: Number, required: true },
  },
  { _id: false }
);

// TODO: Once ornament data is created, use the JSON file to load a default Map object
const userSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  baubles: { type: Map, of: Number, required: true, default: {} }, //Map of baubles and how many of each the player has
  inventory: { type: Map, of: Number, required: true, default: {} }, //Map of items **
  activeitems: { type: Map, of: Date, required: true, default: {} }, //Map of active items and when they were activated
  trees: { type: [treeSchema], required: true, default: [] }, //Array of trees, including their decorations and growth stage
  weekly: { type: [questSchema], required: true, default: [] }, //Array of weekly quest progress
  daily: { type: [questSchema], required: true, default: [] }, //Array of daily quest progress
  stats: { type: Map, of: Number, required: true, default: [] }, //Map of user stats, used for achievements
});

const User = mongoose.model("User", userSchema);

export default User;
