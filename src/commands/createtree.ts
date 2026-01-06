import { MessageFlags } from "discord.js";
import generateTree from "../util/generateTree.js";
import type { Command } from "./index.js";

export default {
  data: {
    name: "createtree",
    description: "Create tree test.",
  },
  async execute(interaction) {
    const prom = generateTree("christmastree", []);
    await interaction.deferReply();
    prom.then((e) => {
      if (e) {
        interaction.editReply({
          content: `Your Tree!⁣`,
          files: [{ attachment: e as Buffer<ArrayBufferLike> }],
        });
      } else {
        interaction.editReply({
          content: "Uh oh! We couldn't make the tree!",
        });
      }
    });
  },
} satisfies Command;
