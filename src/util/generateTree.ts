import nodeHtmlToImage from "node-html-to-image";
import type { ITree } from "../models/itree.js";
import fs from "fs/promises";

async function generateTree(id: string, baubles: string[]) {
  try {
    const tree = (await import(`../../assets/data/trees/${id}`, {
      with: { type: "json" },
    })) as ITree;

    let slots = "";
    for (let i = 0; i < tree.slots.length; i++) {
      let slot = tree.slots[i]!;
      if (baubles.length >= i && baubles[i]) {
        slots += `<div class="slot" style="left:${
          slot.x - slot.size / 2
        }; top:${slot.y - slot.size / 2}; width:${slot.size}px; height:${
          slot.size
        }px"><img class="bauble" src="../../assets/images/baubles/${
          baubles[i]
        }"/></div>`;
      } else {
        slots += `<div class="slot" style="left:${
          slot.x - slot.size / 2
        }; top:${slot.y - slot.size / 2}; width:${slot.size}px; height:${
          slot.size
        }px"></div>`;
      }
    }

    const imagepath = `./assets/images/trees/${tree.id}.jpg`;
    const treeImage = await fs.readFile(imagepath);
    const base64Image = Buffer.from(treeImage).toString("base64");
    const dataURI = "data:image/jpeg;base64," + base64Image;

    const image = await nodeHtmlToImage({
      html: `<html>
                <head>
                <style>
                    body {
                    width: 1280px;
                    height: 720px;
                    }
                    .base {
                    width: 1280px;
                    height: 720px;
                    position: absolute;
                    background-color: black;
                    }
                    .bauble {
                    width: 100%;
                    height:100%
                    }
                    .slot {
                    position: absolute;
                    z-index: 100;
                    background-color: gray;
                    border-radius: 3px;
                    }
                </style>
                </head>
                <body>
                    <img class="base" src="{{{imagesrc}}}">
                    ${slots}
                    </img>
                </body>
            </html>
            `,
      content: { imagesrc: dataURI },
    });
    return image;
  } catch (e) {
    console.log(e);
    return null;
  }
}

export default generateTree;
