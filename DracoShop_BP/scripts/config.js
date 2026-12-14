// DracoShop configuration: kits, HDV catalog, arenas and limits.
// Edit values here to tune the economy without touching the logic.

export const COINS_OBJECTIVE = "DracoCoins";

export const KITS = {
  joueur: {
    name: "Kit Joueur",
    price: 0,
    free: true,
    items: [
      { id: "minecraft:iron_sword", count: 1 },
      { id: "minecraft:iron_pickaxe", count: 1 },
      { id: "minecraft:cooked_beef", count: 16 },
      { id: "minecraft:oak_log", count: 32 },
      { id: "minecraft:torch", count: 16 }
    ]
  },
  streamer: {
    name: "Kit Streamer",
    price: 0,
    discordOnly: true,
    tag: "streamer",
    items: [
      { id: "minecraft:diamond_sword", count: 1 },
      { id: "minecraft:diamond_pickaxe", count: 1 },
      { id: "minecraft:golden_apple", count: 8 },
      { id: "minecraft:ender_pearl", count: 8 },
      { id: "minecraft:arrow", count: 64 }
    ]
  },
  innovant: {
    name: "Kit Innovant",
    price: 0,
    discordOnly: true,
    tag: "innovant",
    items: [
      { id: "minecraft:redstone", count: 64 },
      { id: "minecraft:repeater", count: 8 },
      { id: "minecraft:piston", count: 8 },
      { id: "minecraft:observer", count: 8 },
      { id: "minecraft:hopper", count: 8 },
      { id: "minecraft:glowstone", count: 16 }
    ]
  },
  tyran: {
    name: "Kit Tyran",
    price: 0,
    discordOnly: true,
    tag: "tyran",
    items: [
      { id: "minecraft:netherite_sword", count: 1 },
      { id: "minecraft:netherite_chestplate", count: 1 },
      { id: "minecraft:tnt", count: 16 },
      { id: "minecraft:golden_apple", count: 16 },
      { id: "minecraft:wither_skeleton_skull", count: 2 }
    ]
  }
};

// Hard-to-get items, priced in DracoCoins up to 5000.
export const HDV_ITEMS = [
  { id: "minecraft:elytra", count: 1, price: 5000, name: "Elytra" },
  { id: "minecraft:dragon_egg", count: 1, price: 5000, name: "Dragon Egg" },
  { id: "minecraft:netherite_ingot", count: 1, price: 2500, name: "Netherite Ingot" },
  { id: "minecraft:totem_of_undying", count: 1, price: 3000, name: "Totem of Undying" },
  { id: "minecraft:beacon", count: 1, price: 2000, name: "Beacon" },
  { id: "minecraft:enchanted_golden_apple", count: 1, price: 1500, name: "Enchanted Golden Apple" },
  { id: "minecraft:heart_of_the_sea", count: 1, price: 1200, name: "Heart of the Sea" },
  { id: "minecraft:shulker_shell", count: 1, price: 800, name: "Shulker Shell" }
];

// Home interface limits.
export const MAX_HOMES = {
  default: 3,
  streamer: 5,
  innovant: 5,
  tyran: 7
};

// Teleport destinations. Set the real coordinates of your world here.
export const SPAWN = { x: 0, y: 100, z: 0 };

export const ARENAS = [
  { id: "pvp", name: "PvP Arena", x: 100, y: 100, z: 100 },
  { id: "bow", name: "Bow Arena", x: -200, y: 100, z: 300 },
  { id: "parkour", name: "Parkour Arena", x: 500, y: 120, z: -300 }
];

// Random teleport range (distance from spawn, on a square around the world origin).
export const RTP_MIN = 500;
export const RTP_MAX = 3000;
