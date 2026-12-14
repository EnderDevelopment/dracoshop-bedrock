# DracoShop — Minecraft Bedrock Add-on

DracoShop is a Minecraft Bedrock Edition behavior add-on that adds a complete shop and economy system to your world using scripts. Players buy blocks, ores and resources with a server currency called DracoCoins, browse an auction house (HDV) of rare items, claim kits (a free Kit Joueur and Discord-unlocked kits), manage multiple homes through a graphical interface, and teleport to spawn, a random location (RTP) or arenas — all through in-game menus opened with simple chat commands like `/shop`, `/hdv`, `/kit`, `/home` and `/tp`.

## Install

1. Download the add-on package (`.mcaddon`).
2. Open the file on any device running Minecraft Bedrock Edition (Windows, mobile or console). Minecraft imports the behavior pack automatically.
3. Create or edit a world, go to Behavior Packs and activate DracoShop.
4. Enable Cheats in the world settings so scoreboards work.
5. Edit `DracoShop_BP/scripts/config.js` to set your spawn and arena coordinates, the RTP range, prices and kit contents.

## Use

- Type `/shop` in chat to open the shop and buy blocks and resources with DracoCoins.
- Type `/hdv` to open the auction house with rare items priced up to 5000 DracoCoins (Elytra, Dragon Egg, Totem of Undying, Netherite Ingot...).
- Type `/kit` to open the kit menu: Kit Joueur is free for everyone; Kit Streamer, Kit Innovant and Kit Tyran are unlocked on Discord, then a staff member gives the player the `streamer`, `innovant` or `tyran` tag with `/tag <player> add <tag>`. Tags also raise the home limit (3 by default, up to 7 for Tyran).
- Type `/home` to open the home interface (teleport, set or delete homes) and `/sethome` to save your current position as a home.
- Type `/tp` to open the teleport menu: spawn, random teleport (RTP) or configured arenas. `/spawn` teleports directly to spawn.
- Type `/coins` to check your DracoCoins balance.
- Admins with the `admin` tag can give currency with `/coins add <player> <amount>`.

<<<LISTING>>`
DracoShop Bedrock — Minecraft Bedrock Add-on

WHAT IT DOES
DracoShop adds a complete economy and shop system to a Minecraft Bedrock Edition world. It is a single behavior pack driven entirely by scripts, so no resource pack is needed. Players earn and spend a server currency called DracoCoins through graphical in-game menus opened with simple chat commands.

MAIN FEATURES
- Shop (/shop): buy blocks, ores and resources (diamonds, emeralds, golden apples, iron, logs, obsidian and more) with DracoCoins.
- Auction house (/hdv): a Hotel des Ventes with rare, expensive items priced up to 5000 DracoCoins, including Elytra, Dragon Egg, Totem of Undying, Netherite Ingot, Beacon, Enchanted Golden Apple, Heart of the Sea and Shulker Shell.
- Kits (/kit): four kits in a menu — Kit Joueur (free for everyone), Kit Streamer, Kit Innovant and Kit Tyran. The three premium kits are unlocked on your Discord; a staff member gives the player the matching tag and the kit becomes claimable in game. Each kit delivers its own items directly to the player's inventory.
- Homes (/home, /sethome): a home interface to teleport to saved homes, set new ones and delete them. The home limit depends on the player's tag: 3 by default, 5 for Streamer and Innovant, 7 for Tyran.
- Teleports (/tp): a shortcut menu to go to spawn, a random teleport (RTP) that finds a safe surface position, or configured arenas. /spawn teleports straight to spawn.
- DracoCoins economy: the currency is stored in a scoreboard objective, so it integrates with the vanilla /scoreboard system. Admins can give coins to players.
- Welcome message: new players automatically receive the full command list on first spawn.
- Configurable: all prices, kit contents, spawn and arena coordinates, RTP range and home limits are in one config file.

WHAT THE BUYER RECEIVES
- The complete behavior pack (DracoShop_BP) with manifest, configuration file and all scripts.
- A documented configuration file (config.js) to adjust the economy, kits, destinations and limits without touching the logic.
- The full source code, so you can extend the shop, the HDV catalog and the kits.

HOW TO INSTALL
1. Download the .mcaddon file.
2. Open it on a device running Minecraft Bedrock Edition. Minecraft imports the pack automatically.
3. In your world settings, activate the DracoShop behavior pack and enable Cheats (required for scoreboards).
4. Optionally edit scripts/config.js before packaging to set your own spawn, arenas, prices and kit contents.

HOW TO USE
- /shop opens the shop to buy items with DracoCoins.
- /hdv opens the auction house of rare items.
- /kit opens the kit menu; premium kits require the matching tag given by staff (for example /tag PlayerName add tyran).
- /home and /sethome manage personal homes; /tp opens the spawn, RTP and arena menu; /spawn teleports to spawn.
- /coins shows your balance; admins with the "admin" tag can give coins with /coins add <player> <amount>.

REQUIREMENTS
- Minecraft Bedrock Edition version 1.26.40 or higher.
- A world with Cheats enabled (scoreboard support).
- No resource pack needed; everything runs through the behavior pack's scripts.

All commands are typed in chat and open built-in graphical menus, so no extra plugins or server software are required.`
```

(Note: the line above the closing backtick pair is the plain-text listing — remove nothing else.)

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/7398ab7d-e822-481d-ba0f-cecb976abc54?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=7398ab7d-e822-481d-ba0f-cecb976abc54
