// DracoCoins economy: per-player score in a scoreboard objective,
// plus persistent JSON data (kits owned, tags, homes) in player dynamic properties.
import { world } from "@minecraft/server";
import { COINS_OBJECTIVE } from "./config.js";

let objectiveCache = undefined;

function ensureObjective() {
  if (objectiveCache) return objectiveCache;
  let obj = world.scoreboard.getObjective(COINS_OBJECTIVE);
  if (!obj) obj = world.scoreboard.addObjective(COINS_OBJECTIVE, "DracoCoins");
  objectiveCache = obj;
  return obj;
}

export function getCoins(player) {
  const obj = ensureObjective();
  try {
    return obj.getScore(player.scoreboardIdentity);
  } catch {
    return 0;
  }
}

export function addCoins(player, amount) {
  const obj = ensureObjective();
  try {
    obj.addScore(player.scoreboardIdentity, amount);
  } catch {
    try {
      obj.setScore(player.scoreboardIdentity, Math.max(0, amount));
    } catch {
      player.sendMessage("§cDracoCoins objective is not usable.");
    }
  }
}

// Returns true and removes coins if the player can afford the price.
export function tryPay(player, price) {
  if (getCoins(player) < price) return false;
  addCoins(player, -price);
  return true;
}

// Persistent player data: kits owned, Discord tags, homes.
export function getPlayerData(player) {
  const raw = player.getDynamicProperty("dracoshop:data");
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // fall through to defaults
    }
  }
  return { kits: [], tags: [], homes: {} };
}

export function savePlayerData(player, data) {
  player.setDynamicProperty("dracoshop:data", JSON.stringify(data));
}
