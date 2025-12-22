import config from "../../config.json" with {type: "json" }

const messageChance = () => {
  const random = Math.random();
  const chance = config.messageCreateChance ?? 0.005; //Default chance for message being 1/200
  return random <= chance;
};

const messageTypeChance = () => {
    const random = Math.random();
    const chances = config.messageTypeChance ?? {"bauble": 0.8, "groupevent": 0.1, "specialevent": 0.1}
    let chanceTotal = 0;
    for (let [key,val] of Object.entries(chances)) {
        chanceTotal += val
        if(random <= chanceTotal) {
            return key
        }
    }
    return "bauble"
};

export { messageChance, messageTypeChance };
