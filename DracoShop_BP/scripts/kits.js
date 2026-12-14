// Kits, homes and teleport interfaces for DracoShop.
import { world, ItemStack } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import { KITS, MAX_HOMES, ARENAS, RTP_MIN, RTP_MAX } from "./config.js";
import { getCoins, tryPay, getPlayerData, savePlayerData } from "./economy.js";

function maxHomesFor(player) {
  const data = getPlayerData(player);
  let max = MAX_HOMES.default;
  for (const tag of data.tags) {
    if (MAX_HOMES[tag] && MAX_HOMES[tag] > max) max = MAX_HOMES[tag];
  }
  return max;
}

function hasTag(player, tag) {
  return getPlayerData(player).tags.includes(tag);
}

// ---------------- Kits ----------------

function deliverKit(player, kitId) {
  const kit = KITS[kitId];
  const inv = player.getComponent("minecraft:inventory");
  if (!inv || !inv.container) return;
  let dropped = 0;
  for (const entry of kit.items) {
    const stack = new ItemStack(entry.id, entry.count);
    const left = inv.container.addItem(stack);
    if (left) dropped += left.amount;
  }
  const data = getPlayerData(player);
  if (!data.kits.includes(kitId)) data.kits.push(kitId);
  savePlayerData(player, data);
  player.sendMessage("§aKit " + kit.name + " delivered.");
  if (dropped > 0) player.sendMessage("§eInventory full: " + dropped + " items did not fit.");
}

export function openKitMenu(player) {
  const data = getPlayerData(player);
  const form = new ActionFormData().title("Kits");
  const ids = [];
  for (const [id, kit] of Object.entries(KITS)) {
    const unlocked = kit.free || data.tags.includes(kit.tag);
    const label = (unlocked ? "§a" : "§c") + kit.name + (kit.discordOnly && !unlocked ? " §7(Discord unlock)" : " §7(Free)");
    form.button(label);
    ids.push(id);
  }
  form.body("Coins: " + getCoins(player));
  form.show(player).then((res) => {
    if (res.canceled) return;
    const kitId = ids[res.selection];
    const kit = KITS[kitId];
    if (kit.free || data.tags.includes(kit.tag)) {
      deliverKit(player, kitId);
    } else {
      player.sendMessage("§c" + kit.name + " must be unlocked on our Discord, then a staff gives you the tag '" + kit.tag + "'.");
    }
  });
}

// ---------------- Homes ----------------

export function openHomeMenu(player) {
  const data = getPlayerData(player);
  const homes = Object.keys(data.homes);
  const maxHomes = maxHomesFor(player);
  const form = new ActionFormData()
    .title("Homes")
    .body("Homes: " + homes.length + "/" + maxHomes + "\nCoins: " + getCoins(player));
  const actions = [];
  for (const name of homes) {
    form.button("§b" + name);
    actions.push({ type: "tp", name });
  }
  form.button("§aSet a new home");
  actions.push({ type: "set" });
  if (homes.length > 0) {
    form.button("§cDelete a home");
    actions.push({ type: "delete" });
  }
  form.show(player).then((res) => {
    if (res.canceled) return;
    const action = actions[res.selection];
    if (!action) return;
    if (action.type === "tp") {
      const h = data.homes[action.name];
      player.teleport({ x: h.x, y: h.y, z: h.z }, { dimension: player.dimension });
      player.sendMessage("§aTeleported to home '" + action.name + "'.");
    } else if (action.type === "set") {
      if (homes.length >= maxHomes) {
        player.sendMessage("§cHome limit reached (" + maxHomes + "). Upgrade your tag on Discord for more homes.");
        return;
      }
      openSetHome(player, maxHomes);
    } else if (action.type === "delete") {
      openDeleteHome(player);
    }
  });
}

export function openSetHome(player, maxHomes) {
  if (maxHomes === undefined) maxHomes = maxHomesFor(player);
  const form = new ModalFormData().title("New home").textField("Home name:", "home");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const name = String(res.formValues[0]).trim().slice(0, 24);
    if (!name) {
      player.sendMessage("§cHome name cannot be empty.");
      return;
    }
    const data = getPlayerData(player);
    if (Object.keys(data.homes).length >= maxHomes) {
      player.sendMessage("§cHome limit reached (" + maxHomes + ").");
      return;
    }
    const loc = player.location;
    data.homes[name] = { x: Math.floor(loc.x), y: Math.floor(loc.y), z: Math.floor(loc.z) };
    savePlayerData(player, data);
    player.sendMessage("§aHome '" + name + "' set.");
  });
}

function openDeleteHome(player) {
  const data = getPlayerData(player);
  const names = Object.keys(data.homes);
  const form = new ActionFormData().title("Delete a home");
  for (const name of names) form.button("§c" + name);
  form.show(player).then((res) => {
    if (res.canceled) return;
    const name = names[res.selection];
    delete data.homes[name];
    savePlayerData(player, data);
    player.sendMessage("§aHome '" + name + "' deleted.");
  });
}

// ---------------- Teleports ----------------

function safeTopBlock(player, x, z) {
  // Find a safe Y by scanning down from the build height in the overworld.
  const dim = player.dimension;
  for (let y = 319; y > -60; y--) {
    const below = dim.getBlock({ x: x, y: y - 1, z: z });
    const at = dim.getBlock({ x: x, y: y, z: z });
    const above = dim.getBlock({ x: x, y: y + 1, z: z });
    if (!below || !at || !above) continue;
    if (!below.isAir && at.isAir && above.isAir) return y;
  }
  return 100;
}

export function openTpMenu(player) {
  const form = new ActionFormData().title("Teleports");
  const actions = [];
  form.button("§aSpawn");
  actions.push({ type: "spawn" });
  form.button("§eRandom teleport (RTP)");
  actions.push({ type: "rtp" });
  for (const arena of ARENAS) {
    form.button("§b" + arena.name);
    actions.push({ type: "arena", arena });
  }
  form.show(player).then((res) => {
    if (res.canceled) return;
    const action = actions[res.selection];
    if (!action) return;
    if (action.type === "spawn") {
      player.sendMessage("§aTeleported to spawn.");
      player.runCommand("tp @s " + SPAWN.x + " " + SPAWN.y + " " + SPAWN.z);
    } else if (action.type === "rtp") {
      const x = Math.floor(RTP_MIN + Math.random() * (RTP_MAX - RTP_MIN)) * (Math.random() < 0.5 ? -1 : 1);
      const z = Math.floor(RTP_MIN + Math.random() * (RTP_MAX - RTP_MIN)) * (Math.random() < 0.5 ? -1 : 1);
      const y = safeTopBlock(player, x, z);
      player.teleport({ x: x, y: y, z: z }, { dimension: player.dimension });
      player.sendMessage("§aRTP to " + x + ", " + y + ", " + z + ".");
    } else {
      const a = action.arena;
      player.runCommand("tp @s " + a.x + " " + a.y + " " + a.z);
      player.sendMessage("§aTeleported to " + a.name + ".");
    }
  });
}
