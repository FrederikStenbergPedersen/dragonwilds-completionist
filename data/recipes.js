// Vestige and vault recipe unlocks, from the RuneScape: Dragonwilds Wiki (hand-curated). Edit by hand.
const RECIPES = [
 {
  "key": "pl1",
  "title": "Power Level 1",
  "items": [
   {
    "id": "r-suspiciously-light-tattered-boots",
    "n": "Suspiciously Light Tattered Boots",
    "unl": "Leggings of Lightness"
   },
   {
    "id": "r-a-simple-broken-bow",
    "n": "A Simple Broken Bow",
    "unl": "Adventurer's Longbow"
   },
   {
    "id": "r-a-threadbare-grain-sack",
    "n": "A Threadbare Grain Sack",
    "unl": "Bag of Noggin'"
   },
   {
    "id": "r-scratchy-sackcloth",
    "n": "Scratchy Sackcloth",
    "unl": "Shroud of Noggin"
   }
  ]
 },
 {
  "key": "pl2",
  "title": "Power Level 2",
  "items": [
   {
    "id": "r-an-educational-blade",
    "n": "An Educational Blade",
    "unl": "Wooden Training Sword"
   },
   {
    "id": "r-a-cruel-goblin-blade",
    "n": "A Cruel Goblin Blade",
    "unl": "Goblin “Swingslash”"
   }
  ]
 },
 {
  "key": "pl3",
  "title": "Power Level 3",
  "items": [
   {
    "id": "r-remnants-of-a-shattered-skull",
    "n": "Remnants of a Shattered Skull",
    "unl": "The Skullsplitter"
   },
   {
    "id": "r-a-mysterious-crescent-carving",
    "n": "A Mysterious Crescent Carving",
    "unl": "Grieving Moon Staff"
   },
   {
    "id": "r-a-corroded-serrated-blade",
    "n": "A Corroded Serrated Blade",
    "unl": "Chieftain's Blade"
   }
  ]
 },
 {
  "key": "pl4",
  "title": "Power Level 4",
  "items": [
   {
    "id": "r-a-brutal-bladehead",
    "n": "A Brutal Bladehead",
    "unl": "Thane's Authority"
   },
   {
    "id": "r-a-string-of-sinew",
    "n": "A String of Sinew",
    "unl": "Hunter Stagbow"
   },
   {
    "id": "r-parts-of-a-sinister-looking-staff",
    "n": "Parts of a Sinister-Looking Staff",
    "unl": "Draconic Staff"
   },
   {
    "id": "r-azure-metal-contraption",
    "n": "Azure Metal Contraption",
    "unl": "Blurite Crossbow (plus limbs and bolts)"
   },
   {
    "id": "r-abyssal-remains",
    "n": "Abyssal Remains",
    "unl": "Abysmal Whip"
   },
   {
    "id": "r-a-whispering-swatch",
    "n": "A Whispering Swatch",
    "unl": "Light Dancer Robes"
   },
   {
    "id": "r-a-cuff-with-wanderlust",
    "n": "A Cuff with Wanderlust",
    "unl": "Roving Scout Body"
   },
   {
    "id": "r-stubbornly-stained-leather",
    "n": "Stubbornly Stained Leather",
    "unl": "Stoic Sentry Platebody"
   },
   {
    "id": "r-fabric-turning-in-the-air",
    "n": "Fabric Turning in the Air",
    "unl": "Light Dancer Hood"
   },
   {
    "id": "r-the-forever-rolling-button",
    "n": "The Forever Rolling Button",
    "unl": "Roving Scout Cowl"
   },
   {
    "id": "r-robust-stitches-and-hems",
    "n": "Robust Stitches and Hems",
    "unl": "Stoic Sentry Helmet"
   },
   {
    "id": "r-cloth-dancing-between-your-fingers",
    "n": "Cloth Dancing Between Your Fingers",
    "unl": "Light Dancer Legs"
   },
   {
    "id": "r-an-unseemly-seam",
    "n": "An Unseemly Seam",
    "unl": "Roving Scout Chaps"
   },
   {
    "id": "r-a-patch-with-serens-likeness",
    "n": "A Patch with Seren's Likeness",
    "unl": "Stoic Sentry Platelegs"
   },
   {
    "id": "r-shimmering-sawdust",
    "n": "Shimmering Sawdust",
    "unl": "Disgleiried Crossbow (plus limbs)"
   },
   {
    "id": "r-notches-from-a-killers-hilt",
    "n": "Notches from a Killer's Hilt",
    "unl": "Disgleiried Dagger"
   },
   {
    "id": "r-barest-whisper-of-a-pommel",
    "n": "Barest Whisper of a Pommel",
    "unl": "Disgleiried Greataxe"
   },
   {
    "id": "r-a-sense-of-weight",
    "n": "A Sense of Weight",
    "unl": "Disgleiried Greatsword"
   },
   {
    "id": "r-not-quite-a-warhammer",
    "n": "Not Quite a Warhammer",
    "unl": "Disgleiried Warhammer"
   },
   {
    "id": "r-a-scrap-conveying-elegance",
    "n": "A Scrap Conveying Elegance",
    "unl": "Disgleiried Longbow"
   },
   {
    "id": "r-a-dappling-of-garou-blood",
    "n": "A Dappling of Garou Blood",
    "unl": "Disgleiried Mace"
   },
   {
    "id": "r-a-flash-of-brilliance",
    "n": "A Flash of Brilliance",
    "unl": "Disgleiried Scimitar"
   },
   {
    "id": "r-a-mirrored-shieldback",
    "n": "A Mirrored Shieldback",
    "unl": "Disgleiried Shield"
   },
   {
    "id": "r-the-sight-of-a-hawk",
    "n": "The Sight of a Hawk",
    "unl": "Disgleiried Shortbow"
   },
   {
    "id": "r-a-forestworn-staff-grip",
    "n": "A Forestworn Staff Grip",
    "unl": "Disgleiried Staff"
   },
   {
    "id": "r-tumbledown-sword-hilt",
    "n": "Tumbledown Sword Hilt",
    "unl": "Disgleiried Sword"
   },
   {
    "id": "r-an-unwanted-splinter",
    "n": "An Unwanted Splinter",
    "unl": "Disgleiried Wand"
   }
  ],
  "intro": "The elven ones are bought with Harmonised Crystal from Saer in Disgleiried."
 },
 {
  "key": "pl5",
  "title": "Power Level 5",
  "items": [
   {
    "id": "r-corroded-white-visor",
    "n": "Corroded White Visor",
    "unl": "White Full Helm"
   },
   {
    "id": "r-dented-white-pauldron",
    "n": "Dented White Pauldron",
    "unl": "White Platebody"
   },
   {
    "id": "r-crushed-white-cuisse",
    "n": "Crushed White Cuisse",
    "unl": "White Platelegs"
   },
   {
    "id": "r-simply-splendid-feather",
    "n": "Simply Splendid Feather",
    "unl": "Ranger Hat"
   },
   {
    "id": "r-slightly-chaffing-chestguard",
    "n": "Slightly Chaffing Chestguard",
    "unl": "Ranger Tunic"
   },
   {
    "id": "r-tastefully-torn-tights",
    "n": "Tastefully Torn Tights",
    "unl": "Ranger Tights"
   },
   {
    "id": "r-curse-carrying-crown",
    "n": "Curse Carrying Crown",
    "unl": "Necromancer's Crown"
   },
   {
    "id": "r-remnants-of-a-rotting-robe",
    "n": "Remnants of a Rotting Robe",
    "unl": "Necromancer's Robe Top"
   },
   {
    "id": "r-burnished-belt-buckle",
    "n": "Burnished Belt Buckle",
    "unl": "Necromancer's Robe Bottom"
   },
   {
    "id": "r-cloying-damp-cowl",
    "n": "Cloying Damp Cowl",
    "unl": "Shadowscale Hood"
   },
   {
    "id": "r-serrated-claw",
    "n": "Serrated Claw",
    "unl": "Imaru's Talon"
   },
   {
    "id": "r-shard-of-smoky-glass",
    "n": "Shard of Smoky Glass",
    "unl": "Shadow Sword"
   },
   {
    "id": "r-sundering-spiked-slab",
    "n": "Sundering Spiked Slab",
    "unl": "Fallen Hoplite's Aspis"
   }
  ],
  "intro": "Most of these are bought from Death in Fellhollow."
 },
 {
  "key": "pl6",
  "title": "Power Level 6",
  "items": [
   {
    "id": "r-bloodstained-black-visor",
    "n": "Bloodstained Black Visor",
    "unl": "Black Knight Helmet"
   },
   {
    "id": "r-shard-of-black-pauldron",
    "n": "Shard of Black Pauldron",
    "unl": "Black Knight Platebody"
   },
   {
    "id": "r-grim-black-codpiece",
    "n": "Grim Black Codpiece",
    "unl": "Black Knight Platelegs"
   },
   {
    "id": "r-sodden-black-leather",
    "n": "Sodden Black Leather",
    "unl": "Shadow Cowl"
   },
   {
    "id": "r-limp-black-lining",
    "n": "Limp Black Lining",
    "unl": "Shadow Body"
   },
   {
    "id": "r-dusty-black-pocket",
    "n": "Dusty Black Pocket",
    "unl": "Shadow Chaps"
   },
   {
    "id": "r-fabric-that-hums-with-you",
    "n": "Fabric That Hums With You",
    "unl": "Zamorak Hood"
   },
   {
    "id": "r-whispering-elbow-pad",
    "n": "Whispering Elbow Pad",
    "unl": "Zamorak Robes"
   },
   {
    "id": "r-wizard-s-kneecap",
    "n": "Wizard's Kneecap",
    "unl": "Zamorak Robe Legs"
   },
   {
    "id": "r-sinister-mechanism",
    "n": "Sinister Mechanism",
    "unl": "Shadow Crossbow"
   },
   {
    "id": "r-bloodstained-hilt",
    "n": "Bloodstained Hilt",
    "unl": "Black Greataxe"
   },
   {
    "id": "r-demonic-metal-rod",
    "n": "Demonic Metal Rod",
    "unl": "Subjugation Staff"
   },
   {
    "id": "r-shattered-black-blade",
    "n": "Shattered Black Blade",
    "unl": "Black Sword"
   },
   {
    "id": "r-battle-scarred-black-metal",
    "n": "Battle-Scarred Black Metal",
    "unl": "Black Shield"
   }
  ],
  "intro": "Most of these are bought with Infernal Fragments in Dowdun Reach."
 },
 {
  "key": "pl7",
  "title": "Power Level 7",
  "items": [
   {
    "id": "r-chipped-obsidian-construct",
    "n": "Chipped Obsidian Construct",
    "unl": "Obsidian Helmet"
   },
   {
    "id": "r-crushed-obsidian-construct",
    "n": "Crushed Obsidian Construct",
    "unl": "Obsidian Legs"
   },
   {
    "id": "r-fractured-obsidian-construct",
    "n": "Fractured Obsidian Construct",
    "unl": "Obsidian Chest"
   },
   {
    "id": "r-selenic-veil",
    "n": "Selenic Veil",
    "unl": "Lunar Garou Hat"
   },
   {
    "id": "r-lunular-wrappings",
    "n": "Lunular Wrappings",
    "unl": "Lunar Garou Robe Legs"
   },
   {
    "id": "r-lunate-shawl",
    "n": "Lunate Shawl",
    "unl": "Lunar Garou Robes"
   },
   {
    "id": "r-twitching-antenna",
    "n": "Twitching Antenna",
    "unl": "Kalphite Carapace Helmet"
   },
   {
    "id": "r-barbed-appendage",
    "n": "Barbed Appendage",
    "unl": "Kalphite Carapace Legs"
   },
   {
    "id": "r-chitinous-carapace",
    "n": "Chitinous Carapace",
    "unl": "Kalphite Carapace Chest"
   },
   {
    "id": "r-sun-bleached-head-wrap",
    "n": "Sun-Bleached Head Wrap",
    "unl": "Desert Hood"
   },
   {
    "id": "r-sun-bleached-leggings",
    "n": "Sun-Bleached Leggings",
    "unl": "Desert Robe Legs"
   },
   {
    "id": "r-sun-bleached-vest",
    "n": "Sun-Bleached Vest",
    "unl": "Desert Robes"
   },
   {
    "id": "r-unyielding-obsidian-construct",
    "n": "Unyielding Obsidian Construct",
    "unl": "TokTz-Ket-Xil"
   },
   {
    "id": "r-elongated-obsidian-construct",
    "n": "Elongated Obsidian Construct",
    "unl": "Toktz-Mej-Tal"
   },
   {
    "id": "r-bludgeoning-obsidian-construct",
    "n": "Bludgeoning Obsidian Construct",
    "unl": "TzHaar-Ket-Om"
   },
   {
    "id": "r-shattered-black-blade-umbral-sands",
    "n": "Shattered Black Blade (Umbral Sands)",
    "unl": "Toktz-Xil-Ak"
   },
   {
    "id": "r-corroded-curved-blade",
    "n": "Corroded Curved Blade",
    "unl": "Keris"
   },
   {
    "id": "r-icthlarian-fetish",
    "n": "Icthlarian Fetish",
    "unl": "Pharaoh's Sceptre"
   },
   {
    "id": "r-plate-of-pure-obsidian",
    "n": "Plate of Pure Obsidian",
    "unl": "Obsidian Cape"
   }
  ],
  "intro": "Most of these are bought with Garou Chit from the merchants in the Umbral Sands."
 },
 {
  "key": "vaults",
  "title": "Vault Recipes",
  "intro": "Learned by exploring the Dragonkin vaults, not from vestiges. Each vault's recipes are inside it.",
  "items": [
   {
    "id": "r-vault-wild-scout-s-shortbow",
    "n": "Takla Kara",
    "via": "Vault",
    "unl": "Wild Scout's Shortbow"
   },
   {
    "id": "r-vault-anti-dragon-shield",
    "n": "Vertentis Kara",
    "via": "Vault",
    "unl": "Anti-Dragon Shield"
   },
   {
    "id": "r-vault-granite-maul",
    "n": "Skeklac Kara",
    "via": "Vault",
    "unl": "Granite Maul"
   },
   {
    "id": "r-vault-paladin-helmet",
    "n": "Takla Kara",
    "via": "Vault",
    "unl": "Paladin Helmet"
   },
   {
    "id": "r-vault-paladin-platebody",
    "n": "Takla Kara",
    "via": "Vault",
    "unl": "Paladin Platebody"
   },
   {
    "id": "r-vault-paladin-platelegs",
    "n": "Takla Kara",
    "via": "Vault",
    "unl": "Paladin Platelegs"
   },
   {
    "id": "r-vault-wild-archer-cowl",
    "n": "Kletterbuja Kara",
    "via": "Vault",
    "unl": "Wild Archer Cowl"
   },
   {
    "id": "r-vault-wild-archer-body",
    "n": "Kletterbuja Kara",
    "via": "Vault",
    "unl": "Wild Archer Body"
   },
   {
    "id": "r-vault-wild-archer-chaps",
    "n": "Kletterbuja Kara",
    "via": "Vault",
    "unl": "Wild Archer Chaps"
   },
   {
    "id": "r-vault-dragonbone-dagger",
    "n": "Chaktan Kara",
    "via": "Vault",
    "unl": "Dragonbone Dagger"
   },
   {
    "id": "r-vault-dragonkin-mage-hood",
    "n": "Chaktan Kara",
    "via": "Vault",
    "unl": "Dragonkin Mage Hood"
   },
   {
    "id": "r-vault-dragonkin-mage-robes",
    "n": "Chaktan Kara",
    "via": "Vault",
    "unl": "Dragonkin Mage Robes"
   },
   {
    "id": "r-vault-dragonkin-mage-robe-legs",
    "n": "Chaktan Kara",
    "via": "Vault",
    "unl": "Dragonkin Mage Robe Legs"
   },
   {
    "id": "r-vault-fallen-hoplite-s-helm",
    "n": "Vekchenven Kara",
    "via": "Vault",
    "unl": "Fallen Hoplite's Helm"
   },
   {
    "id": "r-vault-fallen-hoplite-s-chest",
    "n": "Kalistrakthen Kara",
    "via": "Vault",
    "unl": "Fallen Hoplite's Chest"
   },
   {
    "id": "r-vault-fallen-hoplite-s-tassets",
    "n": "Skekven Kara",
    "via": "Vault",
    "unl": "Fallen Hoplite's Tassets"
   },
   {
    "id": "r-vault-undead-ranger-s-bow",
    "n": "Skekven Kara",
    "via": "Vault",
    "unl": "Undead Ranger's Bow"
   },
   {
    "id": "r-vault-wolfbane-dagger",
    "n": "Vekchenven Kara",
    "via": "Vault",
    "unl": "Wolfbane Dagger"
   },
   {
    "id": "r-vault-necromancer-s-staff",
    "n": "Vekchenven Kara",
    "via": "Vault",
    "unl": "Necromancer's Staff"
   }
  ]
 },
 {
  "key": "trinkets",
  "title": "Rings, Amulets & Tools",
  "items": [
   {
    "id": "r-sigil-of-a-phoenix",
    "n": "Sigil of a Phoenix",
    "unl": "Ring of Life"
   },
   {
    "id": "r-weighted-training-band",
    "n": "Weighted Training Band",
    "unl": "Amulet of Strength"
   },
   {
    "id": "r-hardy-weathered-shell",
    "n": "Hardy Weathered Shell",
    "unl": "Amulet of Defence"
   },
   {
    "id": "r-arrowhead-of-ancient-origin",
    "n": "Arrowhead of Ancient Origin",
    "unl": "Amulet of Accuracy"
   },
   {
    "id": "r-softly-vibrating-orb",
    "n": "Softly Vibrating Orb",
    "unl": "Amulet of Magic"
   },
   {
    "id": "r-a-cracked-bronze-vanity-mirror",
    "n": "A Cracked Bronze Vanity Mirror",
    "unl": "Ring of Recoil"
   },
   {
    "id": "r-carved-bone-animal-lure",
    "n": "Carved Bone Animal Lure",
    "unl": "Ring of Pursuit"
   },
   {
    "id": "r-rotten-farming-tool",
    "n": "Rotten Farming Tool",
    "unl": "Undead Spade"
   },
   {
    "id": "r-commemorative-coin",
    "n": "Commemorative Coin",
    "unl": "Amulet of Glory"
   },
   {
    "id": "r-inspiring-insignia",
    "n": "Inspiring Insignia",
    "unl": "Skills Necklace"
   },
   {
    "id": "r-brine-soaked-bauble",
    "n": "Brine-Soaked Bauble",
    "unl": "Pescaling Amulet"
   },
   {
    "id": "r-brine-soaked-band",
    "n": "Brine-Soaked Band",
    "unl": "Pescaling Ring"
   }
  ]
 },
 {
  "key": "cosmetic",
  "title": "Capes & Cosmetics",
  "items": [
   {
    "id": "r-tattered-time-lost-cloth",
    "n": "Tattered Time-Lost Cloth",
    "unl": "Shadowscale Cape"
   },
   {
    "id": "r-torn-tapestry",
    "n": "Torn Tapestry",
    "unl": "Dowdun Reach cape"
   },
   {
    "id": "r-shred-of-sunbleached-weave",
    "n": "Shred of Sunbleached Weave",
    "unl": "Umbral Sands cape"
   },
   {
    "id": "r-moth-eaten-yellow-cloth",
    "n": "Moth Eaten Yellow Cloth",
    "unl": "Yellow Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-blue-cloth",
    "n": "Moth Eaten Blue Cloth",
    "unl": "Blue Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-red-cloth",
    "n": "Moth Eaten Red Cloth",
    "unl": "Red Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-purple-cloth",
    "n": "Moth Eaten Purple Cloth",
    "unl": "Purple Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-green-cloth",
    "n": "Moth Eaten Green Cloth",
    "unl": "Green Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-black-cloth",
    "n": "Moth Eaten Black Cloth",
    "unl": "Black Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-orange-cloth",
    "n": "Moth Eaten Orange Cloth",
    "unl": "Orange Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-pink-cloth",
    "n": "Moth Eaten Pink Cloth",
    "unl": "Pink Adventurer's Cape"
   },
   {
    "id": "r-moth-eaten-white-cloth",
    "n": "Moth Eaten White Cloth",
    "unl": "White Adventurer's Cape"
   },
   {
    "id": "r-chewed-pink-cloth",
    "n": "Chewed Pink Cloth",
    "unl": "Pink Dyad Cape"
   },
   {
    "id": "r-chewed-yellow-cloth",
    "n": "Chewed Yellow Cloth",
    "unl": "Yellow Dyad Cape"
   },
   {
    "id": "r-chewed-blue-cloth",
    "n": "Chewed Blue Cloth",
    "unl": "Blue Dyad Cape"
   },
   {
    "id": "r-chewed-green-cloth",
    "n": "Chewed Green Cloth",
    "unl": "Green Dyad Cape"
   },
   {
    "id": "r-chewed-red-cloth",
    "n": "Chewed Red Cloth",
    "unl": "Red Dyad Cape"
   },
   {
    "id": "r-soiled-pink-cloth",
    "n": "Soiled Pink Cloth",
    "unl": "Pink Hex Cape"
   },
   {
    "id": "r-soiled-yellow-cloth",
    "n": "Soiled Yellow Cloth",
    "unl": "Yellow Hex Cape"
   },
   {
    "id": "r-soiled-blue-cloth",
    "n": "Soiled Blue Cloth",
    "unl": "Blue Hex Cape"
   },
   {
    "id": "r-soiled-green-cloth",
    "n": "Soiled Green Cloth",
    "unl": "Green Hex Cape"
   },
   {
    "id": "r-soiled-red-cloth",
    "n": "Soiled Red Cloth",
    "unl": "Red Hex Cape"
   },
   {
    "id": "r-black-memory-of-menaphos",
    "n": "Black Memory of Menaphos",
    "unl": "Black Desert Cape"
   },
   {
    "id": "r-blue-memory-of-menaphos",
    "n": "Blue Memory of Menaphos",
    "unl": "Blue Desert Cape"
   },
   {
    "id": "r-green-memory-of-menaphos",
    "n": "Green Memory of Menaphos",
    "unl": "Green Desert Cape"
   },
   {
    "id": "r-orange-memory-of-menaphos",
    "n": "Orange Memory of Menaphos",
    "unl": "Orange Desert Cape"
   },
   {
    "id": "r-pink-memory-of-menaphos",
    "n": "Pink Memory of Menaphos",
    "unl": "Pink Desert Cape"
   },
   {
    "id": "r-purple-memory-of-menaphos",
    "n": "Purple Memory of Menaphos",
    "unl": "Purple Desert Cape"
   },
   {
    "id": "r-red-memory-of-menaphos",
    "n": "Red Memory of Menaphos",
    "unl": "Red Desert Cape"
   },
   {
    "id": "r-white-memory-of-menaphos",
    "n": "White Memory of Menaphos",
    "unl": "White Desert Cape"
   },
   {
    "id": "r-yellow-memory-of-menaphos",
    "n": "Yellow Memory of Menaphos",
    "unl": "Yellow Desert Cape"
   },
   {
    "id": "r-extinguished-blue-remnants",
    "n": "Extinguished Blue Remnants",
    "unl": "Blue Torch"
   },
   {
    "id": "r-extinguished-yellow-remnants",
    "n": "Extinguished Yellow Remnants",
    "unl": "Yellow Torch"
   },
   {
    "id": "r-extinguished-green-remnants",
    "n": "Extinguished Green Remnants",
    "unl": "Green Torch"
   },
   {
    "id": "r-extinguished-purple-remnants",
    "n": "Extinguished Purple Remnants",
    "unl": "Purple Torch"
   },
   {
    "id": "r-extinguished-red-remnants",
    "n": "Extinguished Red Remnants",
    "unl": "Red Torch"
   },
   {
    "id": "r-scrap-mired-in-subterfuge",
    "n": "Scrap Mired in Subterfuge",
    "unl": "KGP Hat"
   },
   {
    "id": "r-coral-nubbin",
    "n": "Coral Nubbin",
    "unl": "Penguin Helmet"
   },
   {
    "id": "r-tuxedo-patch",
    "n": "Tuxedo Patch",
    "unl": "Penguin Body and Legs"
   },
   {
    "id": "r-prestigious-prototype",
    "n": "Prestigious Prototype",
    "unl": "Penguin Cape"
   }
  ]
 }
];
