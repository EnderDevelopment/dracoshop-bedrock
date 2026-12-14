// DracoShop entry point: chat commands /shop, /hdv, /kit, /home, /sethome, /tp.
// Note: Bedrock script APIs register custom slash commands differently per version;
// here commands are read from chat with a beforeEvents handler.
import { world, system, ItemStack } from "@minecraft/server";
import { HDV_ITEMS, SPAWN } from "./config.js";
import { getCoins, tryPay, addCoins } from "./economy.js";
import { openKitMenu, openHomeMenu, openSetHome, openTpMenu } from "./kits.js";
import { ActionFormData } from "@minecraft/server-ui";

world.beforeEvents.chatSend.subscribe((event) => {
  const msg = event.message.trim();
  if (!msg.startsWith("/")) return;
  const player = event.sender;
  const cmd = msg.split(" ")[0].toLowerCase();

  // Cancel vanilla handling of our custom commands.
  const known = ["/shop", "/hdv", "/kit", "/homes", "/home", "/sethome", "/tp", "/spawn", "/rtp", "/arena", "/coins", "/discord"];
  if (known.includes(cmd)) event.cancel = true;

  // UI forms must run after the event tick.
  system.run(() => {
    if (event.cancel !== true) return;
    switch (cmd) {
      case "/shop":
        openShop(player);
        break;
      case "/hdv":
        openHdv(player);
        break;
      case "/kit":
      case "/kits":
        openKitMenu(player);
        break;
      case "/home":
      case "/homes":
        openHomeMenu(player);
        break;
      case "/sethome":
        openSetHome(player);
        break;
      case "/tp":
      case "/arena":
        openTpMenu(player);
        break;
      case "/spawn":
        player.teleport({ x: SPAWN.x, y: SPAWN.y, z: SPAWN.z }, { dimension: player.dimension });
        player.sendMessage("§aTeleported to spawn.");
        break;
      case "/rtp":
        player.sendMessage("§7Use /tp and choose Random Teleport, or wait for the RTP cooldown.");
        openTpMenu(player);
        break;
      case "/coins":
        player.sendMessage("§eYou have §6" + getCoins(player) + " DracoCoins§e.");
        break;
      case "/discord":
        player.sendMessage("§bJoin our Discord to unlock the Streamer, Innovant and Tyran kits!");
        break;
    }
  });
});

// /shop: buyable items priced in DracoCoins.
function openShop(player) {
  const form = new ActionFormData()
    .title("Shop")
    .body("DracoCoins: " + getCoins(player) + "\nBuy blocks and resources with your DracoCoins.");
  const shopItems = [
    { id: "minecraft:diamond", count: 1, price: 200, name: "Diamond" },
    { id: "minecraft:emerald", count: 1, price: 150, name: "Emerald" },
    { id: "minecraft:golden_apple", count: 1, price: 100, name: "Golden Apple" },
    { id: "minecraft:iron_ingot", count: 16, price: 120, name: "Iron Ingot x16" },
    { id: "minecraft:oak_log", count: 64, price: 80, name: "Oak Log x64" },
    { id: "minecraft:end_stone", count: 32, price: 300, name: "End Stone x32" },
    { id: "minecraft:obsidian", count: 8, price: 400, name: "Obsidian x8" }
  ];
  for (const item of shopItems) form.button(item.name + "\n§6" + item.price + " DC");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const item = shopItems[res.selection];
    if (!item) return;
    if (!tryPay(player, item.price)) {
      player.sendMessage("§cNot enough DracoCoins (" + item.price + " needed). Use /coins to check your balance.");
      return;
    }
    const inv = player.getComponent("minecraft:inventory");
    if (inv) {
      inv.container.addItem(new ItemStack(item.id, item.count));
    }
    player.sendMessage("§aBought " + item.name + " for " + item.price + " DracoCoins.");
  });
}

// /hdv: rare item auction house, prices up to 5000 DracoCoins.
function openHdv(player) {
  const form = new ActionFormData()
    .title("Hotel des Ventes (HDV)")
    .body("DracoCoins: " + getCoins(player) + "\nRare items — expensive!");
  for (const item of HDV_ITEMS) form.button(item.name + " x" + item.count + "\n§6" + item.price + " DC");
  form.show(player).then((res) => {
    if (res.canceled) return;
    const item = HDV_ITEMS[res.selection];
    if (!item) return;
    if (!tryPay(player, item.price)) {
      player.sendMessage("§cNot enough DracoCoins (" + item.price + " needed).");
      return;
    }
    const inv = player.getComponent("minecraft:inventory");
    if (inv) {
      inv.container.addItem(new ItemStack(item.id, item.count));
    }
    player.sendMessage("§aBought " + item.name + " for " + item.price + " DracoCoins.");
  });
}

// Welcome message with the command list.
world.afterEvents.playerSpawn.subscribe((event) => {
  if (!event.initialSpawn) return;
  const player = event.player;
  system.runTimeout(() => {
    player.sendMessage("§b=== DracoShop ===");
    player.sendMessage("§e/shop §7- buy items with DracoCoins");
    player.sendMessage("§e/hdv §7- rare items (up to 5000 DC)");
    player.sendMessage("§e/kit §7- kits (Joueur free, others via Discord)");
    player.sendMessage("§e/home §7and §e/sethome §7- manage your homes");
    player.sendMessage("§e/tp §7- spawn, RTP and arenas");
    player.sendMessage("§e/coins §7- check your balance");
  }, 60);
});

// Admin: give DracoCoins with /coins add <player> <amount> handled in chat too.
world.beforeEvents.chatSend.subscribe((event) => {
  const parts = event.message.trim().split(" ");
  if (parts[0].toLowerCase() !== "/coins" || parts.length < 4) return;
  event.cancel = true;
  const sender = event.sender;
  system.run(() => {
    if (!sender.hasTag("admin")) {
      sender.sendMessage("§cAdmin only.");
      return;
    }
    const target = world.getPlayers({ name: parts[2] })[0];
    if (!target) {
      sender.sendMessage("§cPlayer not found.");
      return;
    }
    const amount = parseInt(parts[3], 10);
    if (isNaN(amount)) {
      sender.sendMessage("§cInvalid amount.");
      return;
    }
    addCoins(target, amount);
    sender.sendMessage("§aGave " + amount + " DracoCoins to " + target.name + ".");
  });
});
