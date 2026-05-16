// German menu vocabulary, phrases, dialogues, and place descriptions.
// Pronunciation guides are English-friendly approximations, not strict IPA.
// "desc" fields describe what a dish actually is (comparisons to familiar foods)
// rather than only translating the name literally.

const CATEGORIES = [
  { id: "menu-sections", label: "Menu sections", de: "Speisekarte", emoji: "📋" },
  { id: "breakfast", label: "Breakfast", de: "Frühstück", emoji: "🥐" },
  { id: "bread", label: "Bread & rolls", de: "Brot & Brötchen", emoji: "🥖" },
  { id: "soups", label: "Soups", de: "Suppen", emoji: "🍲" },
  { id: "salads", label: "Salads", de: "Salate", emoji: "🥗" },
  { id: "meat", label: "Meat dishes", de: "Fleischgerichte", emoji: "🥩" },
  { id: "sausage", label: "Sausages", de: "Wurst", emoji: "🌭" },
  { id: "poultry", label: "Poultry", de: "Geflügel", emoji: "🍗" },
  { id: "fish", label: "Fish & seafood", de: "Fisch & Meeresfrüchte", emoji: "🐟" },
  { id: "vegetarian", label: "Vegetarian classics", de: "Vegetarisch", emoji: "🥬" },
  { id: "dumplings", label: "Dumplings & noodles", de: "Knödel & Nudeln", emoji: "🥟" },
  { id: "sides", label: "Side dishes", de: "Beilagen", emoji: "🥔" },
  { id: "vegetables", label: "Vegetables", de: "Gemüse", emoji: "🥕" },
  { id: "fruit", label: "Fruit", de: "Obst", emoji: "🍎" },
  { id: "cheese", label: "Cheese", de: "Käse", emoji: "🧀" },
  { id: "desserts", label: "Desserts", de: "Nachspeisen", emoji: "🍰" },
  { id: "pastries", label: "Pastries & cakes", de: "Gebäck & Kuchen", emoji: "🥧" },
  { id: "icecream", label: "Ice cream", de: "Eis", emoji: "🍨" },
  { id: "coffee", label: "Coffee", de: "Kaffee", emoji: "☕" },
  { id: "tea", label: "Tea & hot drinks", de: "Tee & Heißgetränke", emoji: "🍵" },
  { id: "water", label: "Water & soft drinks", de: "Wasser & Limonaden", emoji: "💧" },
  { id: "juice", label: "Juices", de: "Säfte", emoji: "🧃" },
  { id: "beer", label: "Beer", de: "Bier", emoji: "🍺" },
  { id: "wine", label: "Wine", de: "Wein", emoji: "🍷" },
  { id: "spirits", label: "Spirits & schnapps", de: "Spirituosen & Schnaps", emoji: "🥃" },
  { id: "cooking", label: "Cooking methods", de: "Zubereitung", emoji: "🔥" },
  { id: "flavors", label: "Flavors & textures", de: "Geschmack & Textur", emoji: "🌶️" },
  { id: "tableware", label: "At the table", de: "Am Tisch", emoji: "🍽️" },
  { id: "people", label: "People & roles", de: "Personen", emoji: "👨‍🍳" },
  { id: "numbers", label: "Numbers & money", de: "Zahlen & Geld", emoji: "💶" }
];

const VOCAB = [
  // MENU SECTIONS
  { de: "die Speisekarte", article: "die", en: "menu (food)", pron: "SHPY-zeh-kar-teh", cat: "menu-sections" },
  { de: "die Getränkekarte", article: "die", en: "drinks menu", pron: "geh-TRENG-keh-kar-teh", cat: "menu-sections" },
  { de: "die Weinkarte", article: "die", en: "wine list", pron: "VINE-kar-teh", cat: "menu-sections" },
  { de: "die Tageskarte", article: "die", en: "today's menu / specials", pron: "TAH-gehs-kar-teh", cat: "menu-sections", desc: "The daily menu, often a chalkboard. Frequently the freshest cooking — what the kitchen is excited about that day." },
  { de: "das Tagesgericht", article: "das", en: "dish of the day", pron: "TAH-gehs-geh-richt", cat: "menu-sections", desc: "A single rotating special, usually cheaper than the regular menu. Common at lunch." },
  { de: "das Mittagsmenü", article: "das", en: "lunch set menu", pron: "MIT-tahks-meh-NEW", cat: "menu-sections", desc: "A multi-course lunch deal — often soup + main, sometimes with coffee. Great value." },
  { de: "die Vorspeisen", article: "die", en: "appetizers / starters", pron: "FOR-shpy-zen", cat: "menu-sections" },
  { de: "die Suppen", article: "die", en: "soups", pron: "ZOO-pen", cat: "menu-sections" },
  { de: "die Salate", article: "die", en: "salads", pron: "zah-LAH-teh", cat: "menu-sections" },
  { de: "die Hauptgerichte", article: "die", en: "main courses", pron: "HOWPT-geh-rich-teh", cat: "menu-sections" },
  { de: "die Hauptspeisen", article: "die", en: "main courses (alt.)", pron: "HOWPT-shpy-zen", cat: "menu-sections" },
  { de: "die Beilagen", article: "die", en: "side dishes", pron: "BY-lah-gen", cat: "menu-sections" },
  { de: "die Nachspeisen", article: "die", en: "desserts", pron: "NAHKH-shpy-zen", cat: "menu-sections" },
  { de: "die Nachtische", article: "die", en: "desserts (alt.)", pron: "NAHKH-tish-eh", cat: "menu-sections" },
  { de: "hausgemacht", article: null, en: "homemade", pron: "HOWS-geh-makht", cat: "menu-sections", desc: "On a menu, signals real kitchen work — pasta, cake, sausage made in-house rather than bought in." },
  { de: "aus der Region", article: null, en: "locally sourced", pron: "ows dair reh-gee-OHN", cat: "menu-sections" },
  { de: "saisonal", article: null, en: "seasonal", pron: "zay-zoh-NAHL", cat: "menu-sections" },
  { de: "vegetarisch", article: null, en: "vegetarian", pron: "veh-geh-TAH-rish", cat: "menu-sections" },
  { de: "vegan", article: null, en: "vegan", pron: "VEH-gahn", cat: "menu-sections" },
  { de: "glutenfrei", article: null, en: "gluten-free", pron: "GLOO-ten-fry", cat: "menu-sections" },
  { de: "laktosefrei", article: null, en: "lactose-free", pron: "lahk-TOH-zeh-fry", cat: "menu-sections" },

  // BREAKFAST
  { de: "das Frühstück", article: "das", en: "breakfast", pron: "FREW-shtook", cat: "breakfast", desc: "Typically savory: rolls, cold cuts, cheeses, jam, soft-boiled eggs, coffee. Often served until late morning." },
  { de: "das Brötchen", article: "das", en: "bread roll", pron: "BRUHT-khen", cat: "breakfast", desc: "Crusty white roll, the foundation of German breakfast. Called Semmel in Bavaria/Austria, Schrippe in Berlin." },
  { de: "das Müsli", article: "das", en: "muesli", pron: "MEWS-lee", cat: "breakfast", desc: "Oats, nuts, dried fruit served with milk or yogurt. Swiss-invented, much chunkier than American granola — usually unsweetened." },
  { de: "das Spiegelei", article: "das", en: "fried egg (sunny-side up)", pron: "SHPEE-gel-eye", cat: "breakfast", desc: "Literally 'mirror egg' — fried on one side, runny yolk visible like a mirror." },
  { de: "das Rührei", article: "das", en: "scrambled eggs", pron: "REWR-eye", cat: "breakfast" },
  { de: "das gekochte Ei", article: "das", en: "boiled egg", pron: "geh-KOKH-teh eye", cat: "breakfast", desc: "Served in a little eggcup, top tapped off with a knife. Standard part of a German breakfast plate." },
  { de: "der Aufschnitt", article: "der", en: "cold cuts (sliced meats)", pron: "OWF-shnit", cat: "breakfast", desc: "A plate of sliced cured meats and sausages — ham, salami, liver sausage — eaten on rolls at breakfast." },
  { de: "die Marmelade", article: "die", en: "jam", pron: "mar-meh-LAH-deh", cat: "breakfast" },
  { de: "der Honig", article: "der", en: "honey", pron: "HOH-nikh", cat: "breakfast" },
  { de: "die Nutella", article: "die", en: "Nutella (hazelnut spread)", pron: "noo-TEL-lah", cat: "breakfast" },
  { de: "die Butter", article: "die", en: "butter", pron: "BOO-ter", cat: "breakfast" },
  { de: "der Quark", article: "der", en: "quark (fresh curd cheese)", pron: "kvark", cat: "breakfast", desc: "Soft white fresh cheese, thicker than yogurt, milder than cream cheese. Eaten sweet (with honey, fruit) or savory (with herbs)." },
  { de: "der Joghurt", article: "der", en: "yogurt", pron: "YOH-gurt", cat: "breakfast" },

  // BREAD
  { de: "das Brot", article: "das", en: "bread", pron: "broht", cat: "bread", desc: "Germany has hundreds of bread varieties. Most are dense, dark, sourdough-based — closer to a Russian rye than a French baguette." },
  { de: "das Schwarzbrot", article: "das", en: "dark rye bread", pron: "SHVARTS-broht", cat: "bread", desc: "Dark whole-rye bread, dense and slightly sour. Excellent under cheese, smoked fish, or just butter." },
  { de: "das Vollkornbrot", article: "das", en: "whole-grain bread", pron: "FOL-korn-broht", cat: "bread", desc: "Whole-grain loaf with visible kernels and seeds. Hearty, nutty, healthy." },
  { de: "das Roggenbrot", article: "das", en: "rye bread", pron: "ROHG-en-broht", cat: "bread" },
  { de: "das Bauernbrot", article: "das", en: "country bread", pron: "BOW-ern-broht", cat: "bread", desc: "Rustic mixed-wheat-and-rye loaf with thick crust. The everyday bread of German bakeries." },
  { de: "das Pumpernickel", article: "das", en: "pumpernickel", pron: "POOM-per-nik-el", cat: "bread", desc: "Very dark, dense, slightly sweet rye bread, slow-steamed for hours. Almost cake-like in texture." },
  { de: "die Brezel", article: "die", en: "pretzel", pron: "BRETS-el", cat: "bread", desc: "Soft pretzel, the big chewy kind — shiny dark crust from lye-dipping, sprinkled with coarse salt. Munich/Bavarian staple." },
  { de: "die Semmel", article: "die", en: "bread roll (Bavaria/Austria)", pron: "ZEM-el", cat: "bread", desc: "Same as Brötchen, but the standard word in Bavaria and Austria." },
  { de: "die Laugenstange", article: "die", en: "pretzel stick", pron: "LOW-gen-shtahng-eh", cat: "bread", desc: "A pretzel in stick form — same lye crust and salt, but easier to butter and slice." },

  // SOUPS
  { de: "die Suppe", article: "die", en: "soup", pron: "ZOO-peh", cat: "soups" },
  { de: "die Brühe", article: "die", en: "broth / clear soup", pron: "BREW-eh", cat: "soups" },
  { de: "die Gulaschsuppe", article: "die", en: "goulash soup", pron: "GOO-lahsh-zoo-peh", cat: "soups", desc: "Hungarian-origin beef stew thinned into a soup: paprika-red, with onions and potato chunks. Hearty winter food." },
  { de: "die Kartoffelsuppe", article: "die", en: "potato soup", pron: "kar-TOF-el-zoo-peh", cat: "soups", desc: "Pureed potato soup, often with bits of bacon or Wiener sausage floating in it. Comfort food." },
  { de: "die Linsensuppe", article: "die", en: "lentil soup", pron: "LIN-zen-zoo-peh", cat: "soups", desc: "Brown lentil stew with bacon, root vegetables, and a slice of sausage. Sour with a splash of vinegar." },
  { de: "die Erbsensuppe", article: "die", en: "split-pea soup", pron: "EHRB-zen-zoo-peh", cat: "soups", desc: "Thick yellow pea soup, typically with smoked pork or sausage. The classic 'Eintopf' (one-pot) meal." },
  { de: "die Leberknödelsuppe", article: "die", en: "liver-dumpling soup", pron: "LEH-ber-knuh-del-zoo-peh", cat: "soups", desc: "Clear beef broth with a baseball-sized liver dumpling floating in it. Bavarian/Austrian classic — earthier than it sounds, very comforting." },
  { de: "die Flädlesuppe", article: "die", en: "pancake-strip soup", pron: "FLAY-dleh-zoo-peh", cat: "soups", desc: "Clear broth with thin strips of unsweetened pancake — Swabia's answer to chicken noodle soup." },
  { de: "die Frittatensuppe", article: "die", en: "pancake-strip soup (Austria)", pron: "frit-TAH-ten-zoo-peh", cat: "soups", desc: "The Austrian version of Flädlesuppe — same idea, sliced crepes in broth." },
  { de: "die Zwiebelsuppe", article: "die", en: "onion soup", pron: "TSVEE-bel-zoo-peh", cat: "soups", desc: "Caramelized onions in beef broth, often topped with melted cheese on bread — similar to French onion soup." },
  { de: "die Hühnersuppe", article: "die", en: "chicken soup", pron: "HEW-ner-zoo-peh", cat: "soups" },
  { de: "die Tomatensuppe", article: "die", en: "tomato soup", pron: "toh-MAH-ten-zoo-peh", cat: "soups" },

  // SALADS
  { de: "der Salat", article: "der", en: "salad", pron: "zah-LAHT", cat: "salads" },
  { de: "der gemischte Salat", article: "der", en: "mixed salad", pron: "geh-MISH-teh zah-LAHT", cat: "salads", desc: "A plate of several little side salads in compartments — lettuce, shredded carrot, cucumber, beet, often a scoop of potato salad. Comes with most mains." },
  { de: "der grüne Salat", article: "der", en: "green salad", pron: "GREW-neh zah-LAHT", cat: "salads", desc: "Plain lettuce salad, usually with a tangy vinegar-oil-mustard dressing, not creamy ranch-style." },
  { de: "der Kartoffelsalat", article: "der", en: "potato salad", pron: "kar-TOF-el-zah-LAHT", cat: "salads", desc: "Two main styles: northern (mayo-based, creamy) or southern (warm, vinegar-oil-mustard-broth dressing). Both are tangy, not sweet." },
  { de: "der Wurstsalat", article: "der", en: "sausage salad", pron: "VOORST-zah-LAHT", cat: "salads", desc: "Strips of bologna-like sausage with onions, pickles, and a vinegar dressing — served cold as a meal in itself." },
  { de: "der Krautsalat", article: "der", en: "coleslaw / cabbage salad", pron: "KROWT-zah-LAHT", cat: "salads", desc: "Shredded cabbage salad with vinegar, oil, and caraway — sharper and lighter than American mayo-based coleslaw." },
  { de: "der Gurkensalat", article: "der", en: "cucumber salad", pron: "GOOR-ken-zah-LAHT", cat: "salads", desc: "Thinly sliced cucumber in vinegar dressing, often with dill and a touch of cream or sour cream." },
  { de: "der Bauernsalat", article: "der", en: "farmer's salad", pron: "BOW-ern-zah-LAHT", cat: "salads", desc: "Greek-style salad — tomato, cucumber, onion, feta, olives. Common across casual restaurants." },
  { de: "die Salatsoße", article: "die", en: "salad dressing", pron: "zah-LAHT-zoh-seh", cat: "salads" },
  { de: "das Dressing", article: "das", en: "dressing", pron: "DRESS-ing", cat: "salads" },

  // MEAT DISHES
  { de: "das Fleisch", article: "das", en: "meat", pron: "flysh", cat: "meat" },
  { de: "das Rindfleisch", article: "das", en: "beef", pron: "RINT-flysh", cat: "meat" },
  { de: "das Schweinefleisch", article: "das", en: "pork", pron: "SHVY-neh-flysh", cat: "meat" },
  { de: "das Kalbfleisch", article: "das", en: "veal", pron: "KAHLP-flysh", cat: "meat" },
  { de: "das Lammfleisch", article: "das", en: "lamb", pron: "LAHM-flysh", cat: "meat" },
  { de: "das Wild", article: "das", en: "game (venison etc.)", pron: "vilt", cat: "meat", desc: "Game meat — deer, wild boar, hare, sometimes pheasant. A specialty of fall menus, often slow-roasted in red-wine sauces." },
  { de: "das Steak", article: "das", en: "steak", pron: "shtayk", cat: "meat" },
  { de: "das Wiener Schnitzel", article: "das", en: "Wiener Schnitzel", pron: "VEE-ner SHNIT-tsel", cat: "meat", desc: "Thinly pounded VEAL cutlet, breaded and pan-fried in butter — like Italian cotoletta alla milanese. Plate-sized, paper-thin. Served with lemon wedge and potato salad or parsley potatoes. By Austrian law, 'Wiener Schnitzel' must be veal; pork versions are 'Schnitzel Wiener Art' or 'Schweineschnitzel'." },
  { de: "das Schnitzel", article: "das", en: "schnitzel", pron: "SHNIT-tsel", cat: "meat", desc: "Any pounded, breaded, pan-fried cutlet — usually pork by default in Germany. Often served 'mit Pommes' or with mushroom or paprika sauce ('Jägerschnitzel', 'Zigeunerschnitzel')." },
  { de: "das Jägerschnitzel", article: "das", en: "schnitzel with mushroom gravy", pron: "YAY-ger-SHNIT-tsel", cat: "meat", desc: "Literally 'hunter's schnitzel' — a pan-fried (usually pork) cutlet under a brown mushroom-cream gravy. Comfort food." },
  { de: "der Sauerbraten", article: "der", en: "Sauerbraten (marinated pot roast)", pron: "ZOW-er-brah-ten", cat: "meat", desc: "Beef (traditionally horse in the Rhineland) marinated for days in red-wine vinegar, wine, and spices, then slow-braised. The sauce is dark, tangy, and slightly sweet — often thickened with gingerbread crumbs. Served with red cabbage and potato dumplings." },
  { de: "der Schweinebraten", article: "der", en: "pork roast", pron: "SHVY-neh-brah-ten", cat: "meat", desc: "Bavarian Sunday roast: a slow-roasted pork shoulder with crispy crackling, dark beer gravy, and a giant potato or bread dumpling." },
  { de: "die Schweinshaxe", article: "die", en: "roast pork knuckle", pron: "SHVYNS-hahk-seh", cat: "meat", desc: "Massive roasted pork shank (ham hock) with crackling crust so crisp it shatters. Bavarian beer-hall classic — half a kilo of meat on the bone, eaten with sauerkraut and dumplings." },
  { de: "das Eisbein", article: "das", en: "boiled pork knuckle (Berlin)", pron: "ICE-byne", cat: "meat", desc: "The northern German version of Schweinshaxe — boiled, not roasted, so soft and pale rather than crispy. Served with sauerkraut and pea purée." },
  { de: "der Rinderbraten", article: "der", en: "roast beef", pron: "RIN-der-brah-ten", cat: "meat" },
  { de: "die Roulade", article: "die", en: "Roulade (rolled beef)", pron: "roo-LAH-deh", cat: "meat", desc: "Thinly sliced beef rolled around bacon, onions, pickles, and mustard, then braised in red-wine gravy. Holiday food — like a German beef involtini. Often listed in plural on menus as 'Rouladen'." },
  { de: "der Tafelspitz", article: "der", en: "Tafelspitz (boiled beef)", pron: "TAH-fel-shpits", cat: "meat", desc: "Viennese boiled beef — top sirloin gently simmered in broth until fork-tender. Served with apple-horseradish sauce, chive sauce, and roast potatoes. The dish that Emperor Franz Joseph ate at every meal." },
  { de: "das Gulasch", article: "das", en: "goulash", pron: "GOO-lahsh", cat: "meat", desc: "Slow-braised beef cubes in paprika-onion gravy. Hungarian origin, but a German/Austrian standard — thicker than the soup version, served over noodles, dumplings, or spätzle." },
  { de: "der Hackbraten", article: "der", en: "meatloaf", pron: "HAHK-brah-ten", cat: "meat" },

  // SAUSAGE
  { de: "die Wurst", article: "die", en: "sausage (generic)", pron: "voorst", cat: "sausage", desc: "Sausage. There are 1,500+ varieties in Germany — pork, beef, veal, smoked, boiled, fried, spread. Below are the most common to see on a menu." },
  { de: "die Bratwurst", article: "die", en: "fried/grilled sausage", pron: "BRAHT-voorst", cat: "sausage", desc: "Pale pork-and-veal sausage, grilled or pan-fried. Eaten in a small roll with mustard. Nuremberg's are finger-sized and served three or six on a plate; Thüringer ones are long and dark." },
  { de: "die Currywurst", article: "die", en: "curry sausage", pron: "KUR-ree-voorst", cat: "sausage", desc: "Berlin street-food icon: a steamed-then-fried pork sausage, sliced into discs, drowned in a sweet ketchup-y sauce dusted with curry powder. Eaten with fries (Pommes), pierced with a tiny plastic fork." },
  { de: "die Weißwurst", article: "die", en: "white veal sausage", pron: "VICE-voorst", cat: "sausage", desc: "Munich-only specialty: pale veal-and-pork sausage, gently simmered (never grilled). You peel the skin off, eat with sweet mustard, pretzels, and a Weißbier. Tradition: only eat before noon." },
  { de: "die Bockwurst", article: "die", en: "bockwurst (smoked sausage)", pron: "BOK-voorst", cat: "sausage", desc: "Chunky smoked pork sausage, served hot with bread and mustard — like a thicker, smokier hot dog." },
  { de: "die Wiener Würstchen", article: "die", en: "Vienna sausages / frankfurters", pron: "VEE-ner VEWRST-khen", cat: "sausage", desc: "Thin smoked pork sausages — the original hot dog. Served simmered, two on a plate with mustard and a roll. Called Frankfurter in Vienna and Wiener in Frankfurt (yes, really)." },
  { de: "die Leberwurst", article: "die", en: "liverwurst (liver pâté)", pron: "LEH-ber-voorst", cat: "sausage", desc: "Spreadable liver sausage, eaten on bread like pâté. Mild, rich, herby — coarse or smooth versions exist." },
  { de: "der Leberkäse", article: "der", en: "Leberkäse (meatloaf-like)", pron: "LEH-ber-kay-zeh", cat: "sausage", desc: "Literally 'liver cheese' — but contains neither. A pink, finely-ground baked meat-loaf of beef and pork, sliced thick and served hot with mustard and a roll, or with a fried egg on top." },
  { de: "die Blutwurst", article: "die", en: "blood sausage", pron: "BLOOT-voorst", cat: "sausage", desc: "Black pudding — pork blood, fat, and oats in a casing. Often pan-fried and served with mashed potato and apple sauce." },
  { de: "der Senf", article: "der", en: "mustard", pron: "zenf", cat: "sausage", desc: "Comes in mittelscharf (medium), scharf (hot), or süß (sweet) — sweet Bavarian mustard is mandatory with Weißwurst." },

  // POULTRY
  { de: "das Hähnchen", article: "das", en: "chicken (dish)", pron: "HAYN-khen", cat: "poultry" },
  { de: "das Hühnchen", article: "das", en: "chicken (also chicken)", pron: "HEWN-khen", cat: "poultry" },
  { de: "das Backhendl", article: "das", en: "Viennese fried chicken", pron: "BAHK-hen-del", cat: "poultry", desc: "Austrian breaded fried chicken — basically chicken schnitzel, bone-in pieces breaded and pan-fried. Served with lemon, parsley potatoes, and a green salad." },
  { de: "die Ente", article: "die", en: "duck", pron: "EN-teh", cat: "poultry", desc: "Roast duck — especially at Christmas. Crispy skin, served with red cabbage and dumplings." },
  { de: "die Gans", article: "die", en: "goose", pron: "gahns", cat: "poultry", desc: "Roast goose — the St. Martin's Day and Christmas centerpiece. Very rich, served with apple-and-chestnut stuffing, red cabbage, dumplings." },
  { de: "der Pute / Truthahn", article: "der", en: "turkey", pron: "POO-teh / TROOT-hahn", cat: "poultry" },

  // FISH
  { de: "der Fisch", article: "der", en: "fish", pron: "fish", cat: "fish" },
  { de: "die Forelle", article: "die", en: "trout", pron: "for-EL-leh", cat: "fish", desc: "Trout, often served 'Müllerin Art' — dredged in flour and pan-fried in butter with parsley and lemon. A classic." },
  { de: "der Lachs", article: "der", en: "salmon", pron: "lahks", cat: "fish" },
  { de: "der Hering", article: "der", en: "herring", pron: "HEH-ring", cat: "fish", desc: "Pickled or marinated herring fillets — eaten cold with onions, sour cream, apple ('Matjes' or 'Rollmops'). A North Sea/Baltic specialty." },
  { de: "der Matjes", article: "der", en: "young salted herring", pron: "MAHT-yes", cat: "fish", desc: "Young, mildly salt-cured herring fillets, served raw with onions and boiled potatoes. Mild, buttery — nothing like supermarket pickled herring." },
  { de: "die Makrele", article: "die", en: "mackerel", pron: "mah-KREH-leh", cat: "fish" },
  { de: "der Kabeljau", article: "der", en: "cod", pron: "KAH-bel-yow", cat: "fish" },
  { de: "der Zander", article: "der", en: "pike-perch (zander)", pron: "TSAHN-der", cat: "fish", desc: "Freshwater fish from lakes and rivers, mild and firm — like a finer-textured walleye or pike. A menu staple in southern Germany and Austria." },
  { de: "der Karpfen", article: "der", en: "carp", pron: "KARP-fen", cat: "fish", desc: "Freshwater carp — traditional Christmas Eve food in many regions. Often blue-poached or fried." },
  { de: "die Garnelen", article: "die", en: "shrimp / prawns", pron: "gar-NAY-len", cat: "fish" },
  { de: "die Krabben", article: "die", en: "shrimp (small / brown)", pron: "KRAH-ben", cat: "fish", desc: "Tiny North Sea brown shrimp, hand-peeled. Eaten on buttered bread or scrambled into eggs. A delicacy in northern Germany." },

  // VEGETARIAN
  { de: "die Käsespätzle", article: "die", en: "cheese spätzle", pron: "KAY-zeh-SHPETS-leh", cat: "vegetarian", desc: "Soft homemade egg noodles layered with melted mountain cheese and topped with crispy fried onions. Swabian / Alpine mac-and-cheese, but richer." },
  { de: "die Maultaschen", article: "die", en: "Maultaschen (Swabian ravioli)", pron: "MOWL-tah-shen", cat: "vegetarian", desc: "Big square ravioli stuffed with spinach, ground meat, breadcrumbs, and herbs. Origin myth: monks hid meat inside during Lent ('Herrgottsbescheißerle' — 'little God-cheaters'). Served in broth or pan-fried with onions and egg." },
  { de: "die Kartoffelpuffer", article: "die", en: "potato pancakes", pron: "kar-TOF-el-poof-er", cat: "vegetarian", desc: "Crispy fried potato pancakes (like Jewish latkes or Swiss rösti). Served with apple sauce (sweet) or sour cream and smoked salmon (savory)." },
  { de: "die Reibekuchen", article: "die", en: "potato pancakes (Rhineland)", pron: "RYE-beh-koo-khen", cat: "vegetarian", desc: "Same idea as Kartoffelpuffer — the Rhineland/north name. Sold at Christmas markets with apple sauce." },
  { de: "der Flammkuchen", article: "der", en: "flammkuchen (Alsatian flatbread)", pron: "FLAHM-koo-khen", cat: "vegetarian", desc: "Thin, crispy flatbread from Alsace topped with crème fraîche, onions, and bacon — a French-German pizza cousin. Vegetarian versions swap mushrooms or cheese for the bacon." },
  { de: "die Pilze", article: "die", en: "mushrooms (dish)", pron: "PIL-tseh", cat: "vegetarian", desc: "Often served in a cream sauce over spätzle or with bread dumplings. 'Pfifferlinge' (chanterelles) are a celebrated summer-fall menu item." },
  { de: "die Pfifferlinge", article: "die", en: "chanterelle mushrooms", pron: "PFIF-er-ling-eh", cat: "vegetarian", desc: "Golden chanterelle mushrooms, a summer/early-fall delicacy. Sautéed in butter with parsley and onions, served over schnitzel, dumplings, or just with bread." },
  { de: "der Spargel", article: "der", en: "white asparagus", pron: "SHPAR-gel", cat: "vegetarian", desc: "WHITE asparagus, milder and more delicate than green. May–June is 'Spargelzeit' (asparagus season) — restaurants serve it nightly: peeled, gently boiled, with Hollandaise, boiled potatoes, and ham. A national obsession." },
  { de: "der Kürbis", article: "der", en: "pumpkin / squash", pron: "KEWR-bis", cat: "vegetarian", desc: "Autumn ingredient — appears in soups, ravioli, gratins. Hokkaido is the typical menu variety." },

  // DUMPLINGS & NOODLES
  { de: "die Spätzle", article: "die", en: "spätzle (egg noodles)", pron: "SHPETS-leh", cat: "dumplings", desc: "Soft, irregularly-shaped egg-flour noodles, scraped or pressed off a board into boiling water. Texture between thick pasta and gnocchi. Served with goulash, mushroom sauce, or melted cheese (Käsespätzle)." },
  { de: "der Knödel", article: "der", en: "dumpling (Bavarian/Austrian)", pron: "KNUH-del", cat: "dumplings", desc: "A tennis-ball-sized round dumpling — made from stale bread (Semmelknödel) or potato (Kartoffelknödel). Served as a side under gravy with roasts." },
  { de: "der Kloß", article: "der", en: "dumpling (northern term)", pron: "klohs", cat: "dumplings", desc: "Same idea as Knödel — the word used more in northern and central Germany. Thuringian potato dumplings are especially famous." },
  { de: "der Semmelknödel", article: "der", en: "bread dumpling", pron: "ZEM-el-knuh-del", cat: "dumplings", desc: "Round dumpling made from cubed stale bread rolls, milk, eggs, and onions. Soft, savory, soaks up gravy beautifully." },
  { de: "der Kartoffelknödel", article: "der", en: "potato dumpling", pron: "kar-TOF-el-knuh-del", cat: "dumplings", desc: "Round dumpling made from boiled (or raw, or half-and-half) potato. Soft and slightly sticky — Sunday-roast accompaniment." },
  { de: "die Nudeln", article: "die", en: "noodles / pasta", pron: "NOO-deln", cat: "dumplings" },

  // SIDES
  { de: "die Pommes (frites)", article: "die", en: "fries", pron: "POM-mes (freet)", cat: "sides", desc: "French fries. 'Pommes rot-weiß' = with ketchup and mayo. Belgian-style — eaten with mayo, never weird." },
  { de: "die Bratkartoffeln", article: "die", en: "fried potatoes", pron: "BRAHT-kar-tof-eln", cat: "sides", desc: "Pan-fried potato slices with onions and bacon. Crispy, salty, savory — the German hash brown." },
  { de: "die Salzkartoffeln", article: "die", en: "boiled potatoes", pron: "ZALTS-kar-tof-eln", cat: "sides", desc: "Plain boiled potatoes, lightly salted. The default companion to schnitzel, fish, or asparagus." },
  { de: "das Kartoffelpüree", article: "das", en: "mashed potatoes", pron: "kar-TOF-el-pew-RAY", cat: "sides" },
  { de: "der Kartoffelbrei", article: "der", en: "mashed potatoes (alt.)", pron: "kar-TOF-el-bry", cat: "sides" },
  { de: "das Sauerkraut", article: "das", en: "sauerkraut", pron: "ZOW-er-krowt", cat: "sides", desc: "Fermented cabbage, served warm — tangy, with caraway, sometimes apple or juniper. Far gentler than the cold deli-counter version." },
  { de: "der Rotkohl", article: "der", en: "red cabbage", pron: "ROHT-kohl", cat: "sides", desc: "Sweet-tart braised red cabbage with apples, cloves, and a splash of vinegar. The mandatory side to roast goose, duck, or Sauerbraten." },
  { de: "der Blaukraut", article: "der", en: "red cabbage (Bavaria)", pron: "BLOW-krowt", cat: "sides", desc: "Same thing as Rotkohl — Bavarians call it Blaukraut ('blue cabbage'). Tomato/apple acidity tilts the color." },
  { de: "der Reis", article: "der", en: "rice", pron: "rice", cat: "sides" },
  { de: "der Knödel mit Soße", article: "der", en: "dumpling with gravy", pron: "KNUH-del mit ZOH-seh", cat: "sides" },

  // VEGETABLES
  { de: "das Gemüse", article: "das", en: "vegetables", pron: "geh-MEW-zeh", cat: "vegetables" },
  { de: "die Kartoffel", article: "die", en: "potato", pron: "kar-TOF-el", cat: "vegetables" },
  { de: "die Karotte / Möhre", article: "die", en: "carrot", pron: "kah-ROT-teh / MUH-reh", cat: "vegetables" },
  { de: "die Zwiebel", article: "die", en: "onion", pron: "TSVEE-bel", cat: "vegetables" },
  { de: "der Knoblauch", article: "der", en: "garlic", pron: "k'NOHB-lowkh", cat: "vegetables" },
  { de: "die Tomate", article: "die", en: "tomato", pron: "toh-MAH-teh", cat: "vegetables" },
  { de: "die Gurke", article: "die", en: "cucumber / pickle", pron: "GOOR-keh", cat: "vegetables" },
  { de: "der Salat (Kopf)", article: "der", en: "lettuce", pron: "zah-LAHT", cat: "vegetables" },
  { de: "der Spinat", article: "der", en: "spinach", pron: "shpee-NAHT", cat: "vegetables" },
  { de: "die Bohnen", article: "die", en: "beans", pron: "BOH-nen", cat: "vegetables" },
  { de: "die Erbsen", article: "die", en: "peas", pron: "EHRB-zen", cat: "vegetables" },
  { de: "der Kohl", article: "der", en: "cabbage", pron: "kohl", cat: "vegetables" },
  { de: "die Paprika", article: "die", en: "bell pepper", pron: "PAP-ree-kah", cat: "vegetables" },
  { de: "die Aubergine", article: "die", en: "eggplant", pron: "oh-ber-ZHEEN-eh", cat: "vegetables" },
  { de: "die Zucchini", article: "die", en: "zucchini", pron: "tsoo-KEE-nee", cat: "vegetables" },

  // FRUIT
  { de: "das Obst", article: "das", en: "fruit (general)", pron: "ohpst", cat: "fruit" },
  { de: "der Apfel", article: "der", en: "apple", pron: "AHP-fel", cat: "fruit" },
  { de: "die Birne", article: "die", en: "pear", pron: "BEER-neh", cat: "fruit" },
  { de: "die Banane", article: "die", en: "banana", pron: "bah-NAH-neh", cat: "fruit" },
  { de: "die Orange", article: "die", en: "orange", pron: "oh-RAHN-zheh", cat: "fruit" },
  { de: "die Zitrone", article: "die", en: "lemon", pron: "tsee-TROH-neh", cat: "fruit" },
  { de: "die Erdbeere", article: "die", en: "strawberry", pron: "AYRT-bear-eh", cat: "fruit" },
  { de: "die Himbeere", article: "die", en: "raspberry", pron: "HIM-bear-eh", cat: "fruit" },
  { de: "die Heidelbeere", article: "die", en: "blueberry", pron: "HY-del-bear-eh", cat: "fruit" },
  { de: "die Kirsche", article: "die", en: "cherry", pron: "KEER-sheh", cat: "fruit" },
  { de: "die Pflaume", article: "die", en: "plum", pron: "PFLOW-meh", cat: "fruit" },
  { de: "die Trauben", article: "die", en: "grapes", pron: "TROW-ben", cat: "fruit" },

  // CHEESE
  { de: "der Käse", article: "der", en: "cheese", pron: "KAY-zeh", cat: "cheese" },
  { de: "der Bergkäse", article: "der", en: "alpine mountain cheese", pron: "BERK-kay-zeh", cat: "cheese", desc: "Hard aged Alpine cow's-milk cheese, nutty and slightly sharp — similar to Gruyère or Comté." },
  { de: "der Emmentaler", article: "der", en: "Emmentaler", pron: "EM-en-tah-ler", cat: "cheese", desc: "The classic 'Swiss cheese' with big holes — mild, slightly sweet, nutty." },
  { de: "der Camembert", article: "der", en: "Camembert", pron: "KAM-em-bair", cat: "cheese" },
  { de: "der Limburger", article: "der", en: "Limburger", pron: "LIM-boor-ger", cat: "cheese", desc: "Soft, washed-rind cheese famous for its powerful smell. Mellow taste once you get past the aroma." },
  { de: "der Handkäse", article: "der", en: "Handkäse (sour-milk cheese)", pron: "HAHNT-kay-zeh", cat: "cheese", desc: "Frankfurt specialty — small, translucent sour-milk cheese, marinated with onions, vinegar, oil, and caraway ('mit Musik'). Pungent." },
  { de: "der Obatzda", article: "der", en: "Obatzda (Bavarian cheese spread)", pron: "OH-bahts-dah", cat: "cheese", desc: "Bavarian beer-garden spread: ripe Camembert mashed with butter, paprika, onions, caraway. Eaten with pretzels and radishes." },

  // DESSERTS
  { de: "der Apfelstrudel", article: "der", en: "apple strudel", pron: "AHP-fel-shtroo-del", cat: "desserts", desc: "Paper-thin pastry rolled around spiced apples, raisins, cinnamon, and breadcrumbs. Austrian icon — served warm with vanilla sauce or a scoop of ice cream." },
  { de: "der Kaiserschmarrn", article: "der", en: "Kaiserschmarrn (shredded pancake)", pron: "KY-zer-shmarn", cat: "desserts", desc: "Fluffy thick pancake torn into pieces while frying, dusted with powdered sugar, served with stewed plums or apple sauce. Austrian dessert that easily doubles as lunch. 'Emperor's mess.'" },
  { de: "die Germknödel", article: "die", en: "Germknödel (sweet yeast dumpling)", pron: "GAYRM-knuh-del", cat: "desserts", desc: "Big steamed yeast dumpling filled with plum jam, served covered in melted butter, ground poppy seeds, and powdered sugar. Austrian ski-hut classic." },
  { de: "die rote Grütze", article: "die", en: "red berry pudding", pron: "ROH-teh GREW-tseh", cat: "desserts", desc: "Cooked-down mix of red summer berries thickened into a compote-pudding, served cold with vanilla sauce or cream. Northern German staple." },
  { de: "der Pudding", article: "der", en: "pudding (custard)", pron: "POO-ding", cat: "desserts", desc: "European-style stovetop custard — closer to American Jell-O pudding than to British steamed pudding." },
  { de: "die Mousse au Chocolat", article: "die", en: "chocolate mousse", pron: "moos oh shoh-koh-LAH", cat: "desserts" },
  { de: "die Crème brûlée", article: "die", en: "crème brûlée", pron: "krem brew-LAY", cat: "desserts" },
  { de: "der Pfannkuchen", article: "der", en: "pancake / crepe", pron: "PFAHN-koo-khen", cat: "desserts", desc: "Thin German pancake, between a crepe and an American pancake — eaten sweet (jam, sugar, lemon) or savory. NOTE: in Berlin, 'Pfannkuchen' means a jelly doughnut!" },
  { de: "der Berliner / Krapfen", article: "der", en: "jelly doughnut", pron: "behr-LEE-ner / KRAHP-fen", cat: "desserts", desc: "Round filled doughnut, usually plum jam or vanilla cream, dusted with powdered sugar. Called Berliner outside Berlin, Pfannkuchen inside Berlin, Krapfen in Bavaria/Austria." },

  // PASTRIES & CAKES
  { de: "der Kuchen", article: "der", en: "cake (everyday)", pron: "KOO-khen", cat: "pastries", desc: "An everyday cake — fruit-topped, crumb-topped, or pound-cake style. Less ornate than a Torte." },
  { de: "die Torte", article: "die", en: "layer cake / fancy cake", pron: "TOR-teh", cat: "pastries", desc: "A multi-layer cake with cream/buttercream/ganache fillings. The fancy cousin of Kuchen. Black Forest, Sacher, Linzer are all Torten." },
  { de: "die Schwarzwälder Kirschtorte", article: "die", en: "Black Forest cake", pron: "SHVARTS-vel-der KEERSH-tor-teh", cat: "pastries", desc: "Chocolate sponge layered with whipped cream and sour Morello cherries, soaked in Kirschwasser (cherry brandy). The pin-up girl of German cakes." },
  { de: "die Sachertorte", article: "die", en: "Sachertorte", pron: "ZAH-kher-tor-teh", cat: "pastries", desc: "Viennese chocolate cake with a thin layer of apricot jam under a dark chocolate glaze. Served with unsweetened whipped cream — the cream balances the dryness of the cake." },
  { de: "die Linzer Torte", article: "die", en: "Linzer Torte", pron: "LIN-tser TOR-teh", cat: "pastries", desc: "Lattice-topped tart with a buttery nut-and-spice crust and red-currant or raspberry jam filling. Said to be the world's oldest named cake." },
  { de: "der Bienenstich", article: "der", en: "'Bee-sting' cake", pron: "BEE-nen-shtikh", cat: "pastries", desc: "Yeast cake with a crackly honey-almond top and a vanilla-cream filling. Like a giant cream-filled doughnut crossed with a cake." },
  { de: "der Streuselkuchen", article: "der", en: "crumb cake", pron: "SHTROY-zel-koo-khen", cat: "pastries", desc: "Yeast cake covered in buttery streusel crumbs. Often with plum, apple, or cherry underneath." },
  { de: "die Brezel (süß)", article: "die", en: "sweet pretzel", pron: "BRETS-el", cat: "pastries" },
  { de: "der Mohnkuchen", article: "der", en: "poppy-seed cake", pron: "MOHN-koo-khen", cat: "pastries" },

  // ICE CREAM
  { de: "das Eis", article: "das", en: "ice cream", pron: "ice", cat: "icecream" },
  { de: "die Kugel", article: "die", en: "scoop", pron: "KOO-gel", cat: "icecream", desc: "Lit. 'ball' — how scoops are counted: 'zwei Kugeln' = two scoops." },
  { de: "das Spaghettieis", article: "das", en: "spaghetti ice cream", pron: "shpah-GET-tee-ice", cat: "icecream", desc: "Vanilla ice cream pressed through a potato ricer to look like spaghetti, then topped with strawberry sauce (marinara!) and white chocolate shavings (Parmesan). Invented in Mannheim. Looks like pasta, tastes amazing." },
  { de: "der Eisbecher", article: "der", en: "sundae", pron: "ICE-beh-kher", cat: "icecream", desc: "An ice-cream sundae served in a tall glass — many themed varieties (Bananensplit, Schwarzwald, Heiße Liebe = 'hot love' with hot raspberries)." },
  { de: "die Schlagsahne", article: "die", en: "whipped cream", pron: "SHLAHK-zah-neh", cat: "icecream" },
  { de: "die Vanille", article: "die", en: "vanilla", pron: "vah-NIL-yeh", cat: "icecream" },
  { de: "die Schokolade", article: "die", en: "chocolate", pron: "shoh-koh-LAH-deh", cat: "icecream" },
  { de: "die Erdbeere (Eis)", article: "die", en: "strawberry (ice cream)", pron: "AYRT-bear-eh", cat: "icecream" },
  { de: "die Pistazie", article: "die", en: "pistachio", pron: "pis-TAH-tsee-eh", cat: "icecream" },

  // COFFEE
  { de: "der Kaffee", article: "der", en: "coffee", pron: "KAH-fay", cat: "coffee" },
  { de: "der Espresso", article: "der", en: "espresso", pron: "es-PRES-soh", cat: "coffee" },
  { de: "der Cappuccino", article: "der", en: "cappuccino", pron: "kah-poo-CHEE-noh", cat: "coffee" },
  { de: "der Milchkaffee", article: "der", en: "café au lait", pron: "MILKH-kah-fay", cat: "coffee", desc: "Strong filter coffee with lots of hot milk, served in a big bowl-mug — the German café au lait." },
  { de: "die Melange", article: "die", en: "Wiener Melange", pron: "meh-LAHN-zheh", cat: "coffee", desc: "Vienna's flagship coffee: a single espresso topped up with hot milk and a foam crown. Roughly a cappuccino, in a porcelain cup with a glass of water alongside." },
  { de: "der Verlängerter", article: "der", en: "Viennese 'long' coffee", pron: "fer-LENG-ger-ter", cat: "coffee", desc: "An espresso 'lengthened' with hot water — like an Americano. Served with a small jug of cream on the side." },
  { de: "der Einspänner", article: "der", en: "Einspänner (Viennese coffee)", pron: "EIN-shpen-ner", cat: "coffee", desc: "Double espresso in a tall glass, crowned with a thick swirl of unsweetened whipped cream that you drink the coffee through." },
  { de: "der Kaffee mit Milch", article: "der", en: "coffee with milk", pron: "KAH-fay mit milkh", cat: "coffee" },
  { de: "der Zucker", article: "der", en: "sugar", pron: "TSOO-ker", cat: "coffee" },
  { de: "die Milch", article: "die", en: "milk", pron: "milkh", cat: "coffee" },
  { de: "der Latte Macchiato", article: "der", en: "latte macchiato", pron: "LAT-teh mah-kee-AH-toh", cat: "coffee" },

  // TEA
  { de: "der Tee", article: "der", en: "tea", pron: "tay", cat: "tea" },
  { de: "der Schwarztee", article: "der", en: "black tea", pron: "SHVARTS-tay", cat: "tea" },
  { de: "der Grüne Tee", article: "der", en: "green tea", pron: "GREW-neh tay", cat: "tea" },
  { de: "der Kräutertee", article: "der", en: "herbal tea", pron: "KROY-ter-tay", cat: "tea" },
  { de: "der Kamillentee", article: "der", en: "chamomile tea", pron: "kah-MIL-en-tay", cat: "tea" },
  { de: "der Pfefferminztee", article: "der", en: "peppermint tea", pron: "PFEF-fer-mints-tay", cat: "tea" },
  { de: "die heiße Schokolade", article: "die", en: "hot chocolate", pron: "HY-seh shoh-koh-LAH-deh", cat: "tea" },
  { de: "der Glühwein", article: "der", en: "mulled wine", pron: "GLEW-vine", cat: "tea", desc: "Hot spiced red wine served at Christmas markets — cinnamon, cloves, orange peel. 'Glühwein mit Schuss' adds a shot of rum or amaretto." },

  // WATER & SOFT
  { de: "das Wasser", article: "das", en: "water", pron: "VAH-ser", cat: "water" },
  { de: "das stille Wasser", article: "das", en: "still water", pron: "SHTIL-leh VAH-ser", cat: "water" },
  { de: "das Mineralwasser", article: "das", en: "mineral water", pron: "min-er-AHL-vah-ser", cat: "water", desc: "By default in Germany this means SPARKLING. Specify 'still' if you want flat water. Tap water ('Leitungswasser') is rarely offered." },
  { de: "das Wasser mit Kohlensäure", article: "das", en: "sparkling water", pron: "VAH-ser mit KOH-len-zoy-reh", cat: "water" },
  { de: "das Sprudelwasser", article: "das", en: "sparkling water (alt.)", pron: "SHPROO-del-vah-ser", cat: "water" },
  { de: "das Leitungswasser", article: "das", en: "tap water", pron: "LY-toongs-vah-ser", cat: "water", desc: "Tap water — possible to ask for, but unusual and sometimes met with reluctance. Free if given." },
  { de: "die Limonade", article: "die", en: "lemonade / soft drink", pron: "lee-moh-NAH-deh", cat: "water", desc: "Sweet carbonated soft drink in lemon, orange, or other fruit flavors. Less sour than American lemonade." },
  { de: "die Cola", article: "die", en: "cola", pron: "KOH-lah", cat: "water" },
  { de: "die Spezi", article: "die", en: "cola-orange mix", pron: "SHPETS-ee", cat: "water", desc: "Half cola, half orange soda — a Bavarian/Austrian fixture. Refreshing and slightly grown-up." },
  { de: "die Schorle", article: "die", en: "fruit juice + sparkling water", pron: "SHOR-leh", cat: "water", desc: "Juice cut with sparkling water — typically apple ('Apfelschorle'), the unofficial national soft drink. Way less sweet than soda." },

  // JUICE
  { de: "der Saft", article: "der", en: "juice", pron: "zahft", cat: "juice" },
  { de: "der Apfelsaft", article: "der", en: "apple juice", pron: "AHP-fel-zahft", cat: "juice" },
  { de: "der Orangensaft", article: "der", en: "orange juice", pron: "oh-RAHN-zhen-zahft", cat: "juice" },
  { de: "der Traubensaft", article: "der", en: "grape juice", pron: "TROW-ben-zahft", cat: "juice" },
  { de: "die Apfelschorle", article: "die", en: "apple juice spritzer", pron: "AHP-fel-shor-leh", cat: "juice", desc: "Apple juice cut 50/50 with sparkling water. Sweet-tart, fizzy, the default order for kids and drivers alike." },

  // BEER
  { de: "das Bier", article: "das", en: "beer", pron: "beer", cat: "beer" },
  { de: "das Pils", article: "das", en: "Pilsner", pron: "pilss", cat: "beer", desc: "Pilsner — pale, crisp, hoppy bitter lager. The most common northern German beer." },
  { de: "das Helles", article: "das", en: "Bavarian pale lager", pron: "HEL-les", cat: "beer", desc: "Bavarian pale lager — softer, maltier, less bitter than Pils. The default beer in Munich beer gardens." },
  { de: "das Dunkles", article: "das", en: "dark lager", pron: "DOON-kles", cat: "beer", desc: "Dark Bavarian lager — toasty, caramel-malty, but still smooth and easy-drinking, not heavy or sweet." },
  { de: "das Weißbier / Weizen", article: "das", en: "wheat beer", pron: "VICE-beer / VYE-tsen", cat: "beer", desc: "Cloudy unfiltered wheat beer, served in a tall vase-shaped glass. Banana-and-clove aroma from the yeast. Try it with Weißwurst at breakfast." },
  { de: "das Hefeweizen", article: "das", en: "wheat beer with yeast", pron: "HAY-feh-vye-tsen", cat: "beer", desc: "Same as Weißbier — the unfiltered, cloudy wheat beer style." },
  { de: "das Kristallweizen", article: "das", en: "filtered wheat beer", pron: "kris-TAHL-vye-tsen", cat: "beer", desc: "Filtered, crystal-clear wheat beer — same recipe as Hefeweizen but without the yeast cloudiness." },
  { de: "das Kölsch", article: "das", en: "Kölsch (Cologne pale ale)", pron: "kuhlsh", cat: "beer", desc: "Cologne's local beer — pale, delicate, top-fermented. Served only in small 0.2 L 'Stange' glasses; waiters keep refilling you until you put a coaster on top." },
  { de: "das Alt / Altbier", article: "das", en: "Altbier (Düsseldorf dark ale)", pron: "AHLT-beer", cat: "beer", desc: "Düsseldorf's local beer — copper-colored, top-fermented, malty with a bitter finish. Served in short straight glasses." },
  { de: "das Bock", article: "das", en: "bock beer", pron: "bok", cat: "beer", desc: "Strong, malty seasonal lager (around 6.5–7% ABV). 'Doppelbock' is even stronger and traditionally drunk by monks during Lent." },
  { de: "das Radler", article: "das", en: "Radler (beer + lemonade)", pron: "RAHD-ler", cat: "beer", desc: "Half lager, half lemon soda — the cyclist's drink. Light, low alcohol, made for hot days." },
  { de: "die Berliner Weiße", article: "die", en: "Berliner Weisse", pron: "behr-LEE-ner VICE-seh", cat: "beer", desc: "Tart, low-alcohol sour wheat beer from Berlin, traditionally sweetened with a shot of green woodruff or red raspberry syrup. Served in a wide bowl-glass." },
  { de: "vom Fass", article: null, en: "on tap / draft", pron: "fom fahss", cat: "beer" },
  { de: "die Halbe", article: "die", en: "half-liter (Bavarian)", pron: "HAHL-beh", cat: "beer", desc: "0.5 L of beer — the standard pour in Bavaria." },
  { de: "die Maß", article: "die", en: "one-liter (Bavarian)", pron: "mahss", cat: "beer", desc: "A full liter stein, the Oktoberfest pour. Hold by the handle with confidence — you'll see why after the first lift." },

  // WINE
  { de: "der Wein", article: "der", en: "wine", pron: "vine", cat: "wine" },
  { de: "der Rotwein", article: "der", en: "red wine", pron: "ROHT-vine", cat: "wine" },
  { de: "der Weißwein", article: "der", en: "white wine", pron: "VICE-vine", cat: "wine" },
  { de: "der Rosé", article: "der", en: "rosé", pron: "roh-ZAY", cat: "wine" },
  { de: "der Sekt", article: "der", en: "sparkling wine", pron: "zekt", cat: "wine", desc: "German sparkling wine, the local equivalent of Prosecco or Cava. Common as an aperitif." },
  { de: "der Riesling", article: "der", en: "Riesling", pron: "REES-ling", cat: "wine", desc: "Germany's signature white grape — bright, mineral, often slightly off-dry. Range goes from bone-dry ('trocken') to sweet dessert wines." },
  { de: "der Grüner Veltliner", article: "der", en: "Grüner Veltliner", pron: "GREW-ner FELT-lee-ner", cat: "wine", desc: "Austria's signature white — peppery, herbal, dry. Pairs beautifully with schnitzel." },
  { de: "der Spätburgunder", article: "der", en: "Pinot Noir", pron: "SHPAYT-boor-goon-der", cat: "wine", desc: "German Pinot Noir — Germany is one of the world's largest producers. Lighter and brighter than Burgundy." },
  { de: "der Dornfelder", article: "der", en: "Dornfelder", pron: "DORN-fel-der", cat: "wine", desc: "Deep red grape, dark fruit, often slightly off-dry. The friendly German red." },
  { de: "trocken", article: null, en: "dry", pron: "TROK-en", cat: "wine" },
  { de: "halbtrocken", article: null, en: "off-dry / semi-dry", pron: "HAHLP-trok-en", cat: "wine" },
  { de: "lieblich", article: null, en: "sweet (wine)", pron: "LEEP-likh", cat: "wine" },
  { de: "die Weinschorle", article: "die", en: "wine spritzer", pron: "VINE-shor-leh", cat: "wine", desc: "Wine cut with sparkling water — usually white wine. Light, refreshing, especially in summer." },
  { de: "das Glas Wein", article: "das", en: "glass of wine", pron: "glahss vine", cat: "wine" },
  { de: "die Flasche Wein", article: "die", en: "bottle of wine", pron: "FLAH-sheh vine", cat: "wine" },

  // SPIRITS
  { de: "der Schnaps", article: "der", en: "schnapps (clear fruit brandy)", pron: "shnahps", cat: "spirits", desc: "Clear, unsweetened fruit-distilled brandy — usually pear, plum, cherry, or quince. Sipped as a digestif, NOT the sweet syrupy 'peach schnapps' style." },
  { de: "der Obstler", article: "der", en: "fruit brandy (Obstler)", pron: "OHPST-ler", cat: "spirits", desc: "A clear brandy distilled from a mix of fruit (apples, pears). The everyday after-dinner Schnaps in the Alps." },
  { de: "der Kirschwasser", article: "der", en: "cherry brandy", pron: "KEERSH-vah-ser", cat: "spirits", desc: "Clear unsweetened cherry brandy from the Black Forest — used in Black Forest cake and sipped on its own." },
  { de: "der Korn", article: "der", en: "Korn (grain spirit)", pron: "korn", cat: "spirits", desc: "Clear grain spirit (rye or wheat), 32–38%. Often drunk as a chaser with beer in northern Germany — order 'ein Herrengedeck' for a beer + Korn combo." },
  { de: "der Jägermeister", article: "der", en: "Jägermeister", pron: "YAY-ger-my-ster", cat: "spirits", desc: "Bitter herbal liqueur from Lower Saxony — drunk cold as a digestif (not, traditionally, as a shot)." },
  { de: "der Apfelkorn", article: "der", en: "apple schnapps", pron: "AHP-fel-korn", cat: "spirits" },
  { de: "der Whisky", article: "der", en: "whiskey", pron: "VIS-kee", cat: "spirits" },
  { de: "der Gin", article: "der", en: "gin", pron: "djin", cat: "spirits" },
  { de: "der Wodka", article: "der", en: "vodka", pron: "VOT-kah", cat: "spirits" },
  { de: "der Rum", article: "der", en: "rum", pron: "room", cat: "spirits" },
  { de: "die Maß", article: "die", en: "shot / measure", pron: "mahss", cat: "spirits" },

  // COOKING METHODS
  { de: "gebraten", article: null, en: "fried / pan-fried", pron: "geh-BRAH-ten", cat: "cooking" },
  { de: "gegrillt", article: null, en: "grilled", pron: "geh-GRILT", cat: "cooking" },
  { de: "gebacken", article: null, en: "baked", pron: "geh-BAHK-en", cat: "cooking" },
  { de: "gekocht", article: null, en: "boiled / cooked", pron: "geh-KOKHT", cat: "cooking" },
  { de: "gedünstet", article: null, en: "steamed / stewed", pron: "geh-DEWNS-tet", cat: "cooking" },
  { de: "geräuchert", article: null, en: "smoked", pron: "geh-ROY-khert", cat: "cooking" },
  { de: "paniert", article: null, en: "breaded", pron: "pah-NEERT", cat: "cooking" },
  { de: "frittiert", article: null, en: "deep-fried", pron: "frit-TEERT", cat: "cooking" },
  { de: "überbacken", article: null, en: "gratinated (with melted cheese on top)", pron: "EW-ber-bahk-en", cat: "cooking" },
  { de: "roh", article: null, en: "raw", pron: "roh", cat: "cooking" },
  { de: "blutig", article: null, en: "rare (steak)", pron: "BLOO-tikh", cat: "cooking" },
  { de: "medium / rosa", article: null, en: "medium / pink", pron: "ROH-zah", cat: "cooking" },
  { de: "durch / durchgebraten", article: null, en: "well done", pron: "doorkh-geh-BRAH-ten", cat: "cooking" },

  // FLAVORS
  { de: "süß", article: null, en: "sweet", pron: "zewss", cat: "flavors" },
  { de: "salzig", article: null, en: "salty", pron: "ZAL-tsikh", cat: "flavors" },
  { de: "scharf", article: null, en: "spicy / hot", pron: "sharf", cat: "flavors" },
  { de: "sauer", article: null, en: "sour", pron: "ZOW-er", cat: "flavors" },
  { de: "bitter", article: null, en: "bitter", pron: "BIT-ter", cat: "flavors" },
  { de: "deftig", article: null, en: "hearty / rich", pron: "DEF-tikh", cat: "flavors", desc: "A useful menu word — 'hearty,' often meaning rich, savory, meat-and-potatoes food. The opposite of 'leicht' (light)." },
  { de: "leicht", article: null, en: "light", pron: "lykht", cat: "flavors" },
  { de: "frisch", article: null, en: "fresh", pron: "frish", cat: "flavors" },
  { de: "knusprig", article: null, en: "crispy / crunchy", pron: "K'NOOS-prikh", cat: "flavors" },
  { de: "zart", article: null, en: "tender", pron: "tsart", cat: "flavors" },
  { de: "cremig", article: null, en: "creamy", pron: "KREH-mikh", cat: "flavors" },
  { de: "würzig", article: null, en: "well-seasoned, savory", pron: "VEWR-tsikh", cat: "flavors" },

  // TABLEWARE
  { de: "der Teller", article: "der", en: "plate", pron: "TEL-ler", cat: "tableware" },
  { de: "das Glas", article: "das", en: "glass", pron: "glahss", cat: "tableware" },
  { de: "die Tasse", article: "die", en: "cup", pron: "TAH-seh", cat: "tableware" },
  { de: "die Schüssel", article: "die", en: "bowl", pron: "SHEW-sel", cat: "tableware" },
  { de: "die Gabel", article: "die", en: "fork", pron: "GAH-bel", cat: "tableware" },
  { de: "das Messer", article: "das", en: "knife", pron: "MES-ser", cat: "tableware" },
  { de: "der Löffel", article: "der", en: "spoon", pron: "LUH-fel", cat: "tableware" },
  { de: "die Serviette", article: "die", en: "napkin", pron: "zer-vee-ET-teh", cat: "tableware" },
  { de: "der Tisch", article: "der", en: "table", pron: "tish", cat: "tableware" },
  { de: "der Stuhl", article: "der", en: "chair", pron: "shtool", cat: "tableware" },
  { de: "die Rechnung", article: "die", en: "the bill / check", pron: "RECH-noong", cat: "tableware" },
  { de: "das Trinkgeld", article: "das", en: "tip", pron: "TRINK-gelt", cat: "tableware", desc: "Tip. In Germany/Austria you typically round up 5–10% — tell the server the total amount when paying, e.g. bill is €18.50, you say 'Zwanzig, bitte' (twenty, please)." },
  { de: "die Speisekarte", article: "die", en: "menu", pron: "SHPY-zeh-kar-teh", cat: "tableware" },

  // PEOPLE
  { de: "der Kellner", article: "der", en: "waiter", pron: "KEL-ner", cat: "people" },
  { de: "die Kellnerin", article: "die", en: "waitress", pron: "KEL-ner-in", cat: "people" },
  { de: "der Ober", article: "der", en: "headwaiter (old-fashioned)", pron: "OH-ber", cat: "people", desc: "Old-fashioned address for a waiter — still heard in traditional Viennese coffeehouses. Don't use 'Herr Ober!' in a casual modern restaurant." },
  { de: "der Koch / die Köchin", article: "der", en: "chef / cook (m / f)", pron: "kokh / KUH-khin", cat: "people" },
  { de: "der Gast", article: "der", en: "guest / customer", pron: "gahst", cat: "people" },
  { de: "der Wirt", article: "der", en: "innkeeper / pub owner", pron: "veert", cat: "people" },

  // NUMBERS (basic for prices)
  { de: "der Euro", article: "der", en: "euro", pron: "OY-roh", cat: "numbers" },
  { de: "der Cent", article: "der", en: "cent", pron: "tsent", cat: "numbers" },
  { de: "eins", article: null, en: "one", pron: "ines", cat: "numbers" },
  { de: "zwei", article: null, en: "two", pron: "tsvy", cat: "numbers" },
  { de: "drei", article: null, en: "three", pron: "dry", cat: "numbers" },
  { de: "vier", article: null, en: "four", pron: "feer", cat: "numbers" },
  { de: "fünf", article: null, en: "five", pron: "fewnf", cat: "numbers" },
  { de: "sechs", article: null, en: "six", pron: "zeks", cat: "numbers" },
  { de: "sieben", article: null, en: "seven", pron: "ZEE-ben", cat: "numbers" },
  { de: "acht", article: null, en: "eight", pron: "ahkht", cat: "numbers" },
  { de: "neun", article: null, en: "nine", pron: "noyn", cat: "numbers" },
  { de: "zehn", article: null, en: "ten", pron: "tsayn", cat: "numbers" },
  { de: "zwanzig", article: null, en: "twenty", pron: "TSVAHN-tsikh", cat: "numbers" },
  { de: "fünfzig", article: null, en: "fifty", pron: "FEWNF-tsikh", cat: "numbers" },
  { de: "hundert", article: null, en: "hundred", pron: "HOON-dert", cat: "numbers" }
];

const PHRASES = [
  // ARRIVAL
  {
    scene: "Arrival & greeting",
    lines: [
      { de: "Guten Tag!", en: "Good day! / Hello!", pron: "GOO-ten tahk", note: "Standard greeting from late morning to early evening." },
      { de: "Guten Abend!", en: "Good evening!", pron: "GOO-ten AH-bent" },
      { de: "Grüß Gott!", en: "Hello! (Bavaria/Austria)", pron: "grewss got", note: "Standard greeting in Bavaria, Austria, and South Tyrol — used at any time of day." },
      { de: "Grüezi!", en: "Hello! (Switzerland)", pron: "GREW-ehts-ee" },
      { de: "Servus!", en: "Hi / Bye (casual, Bavaria/Austria)", pron: "ZAYR-voos" },
      { de: "Einen Tisch für zwei, bitte.", en: "A table for two, please.", pron: "EYE-nen tish fewr tsvy, BIT-teh" },
      { de: "Ich habe eine Reservierung auf den Namen Schmidt.", en: "I have a reservation under the name Schmidt.", pron: "ikh HAH-beh EYE-neh reh-zer-VEE-roong owf dayn NAH-men shmit" },
      { de: "Haben Sie noch einen Tisch frei?", en: "Do you have a table available?", pron: "HAH-ben zee nokh EYE-nen tish fry" },
      { de: "Ist hier noch frei?", en: "Is this seat / spot free?", pron: "ist heer nokh fry", note: "Useful in beer gardens and busy traditional places where sharing tables is normal." },
      { de: "Können wir uns selbst setzen?", en: "Can we seat ourselves?", pron: "KUH-nen veer oons zelpst ZET-sen" },
      { de: "Drinnen oder draußen?", en: "Inside or outside?", pron: "DRIN-nen OH-der DROW-sen", note: "The server may ask you this — outside seating is hugely popular." },
      { de: "Lieber draußen, bitte.", en: "Outside, please.", pron: "LEE-ber DROW-sen, BIT-teh" }
    ]
  },
  // MENU & ASKING
  {
    scene: "Asking about the menu",
    lines: [
      { de: "Die Speisekarte, bitte.", en: "The menu, please.", pron: "dee SHPY-zeh-kar-teh, BIT-teh" },
      { de: "Was empfehlen Sie?", en: "What do you recommend?", pron: "vahss emp-FAY-len zee" },
      { de: "Was ist die Spezialität des Hauses?", en: "What's the house specialty?", pron: "vahss ist dee shpets-ee-ah-lee-TAYT des HOW-zes" },
      { de: "Was ist im … ?", en: "What's in the …?", pron: "vahss ist im", note: "e.g., 'Was ist im Sauerbraten?'" },
      { de: "Ist das scharf?", en: "Is it spicy?", pron: "ist dahss sharf" },
      { de: "Ist da Schweinefleisch drin?", en: "Does it contain pork?", pron: "ist dah SHVY-neh-flysh drin" },
      { de: "Gibt es das auch vegetarisch?", en: "Is there a vegetarian version?", pron: "gipt es dahss owkh veh-geh-TAH-rish" },
      { de: "Haben Sie eine vegane Auswahl?", en: "Do you have vegan options?", pron: "HAH-ben zee EYE-neh VEH-gah-neh OWS-vahl" },
      { de: "Ich habe eine Allergie gegen Nüsse.", en: "I'm allergic to nuts.", pron: "ikh HAH-beh EYE-neh ah-lehr-GEE GEH-gen NEW-seh" },
      { de: "Ich vertrage kein Gluten.", en: "I can't tolerate gluten.", pron: "ikh fer-TRAH-geh kine GLOO-ten" },
      { de: "Welche Beilagen gibt es?", en: "What side dishes are there?", pron: "VEL-kheh BY-lah-gen gipt es" },
      { de: "Ist das eine große Portion?", en: "Is that a big portion?", pron: "ist dahss EYE-neh GROH-seh por-tsee-OHN" }
    ]
  },
  // ORDERING
  {
    scene: "Ordering food & drinks",
    lines: [
      { de: "Ich hätte gern …", en: "I'd like …", pron: "ikh HET-teh gehrn", note: "The polite default. 'Ich hätte gern ein Bier, bitte.'" },
      { de: "Ich nehme …", en: "I'll have / I'll take …", pron: "ikh NEH-meh" },
      { de: "Für mich …", en: "For me …", pron: "fewr mikh", note: "Quick way to order in a group: 'Für mich das Schnitzel.'" },
      { de: "Einmal das Wiener Schnitzel, bitte.", en: "One Wiener Schnitzel, please.", pron: "EYE-n-mahl dahss VEE-ner SHNIT-tsel, BIT-teh", note: "'Einmal' (once) is how Germans count menu items at the table." },
      { de: "Zweimal das Tagesgericht, bitte.", en: "Two of the daily special, please.", pron: "TSVY-mahl dahss TAH-gehs-geh-richt, BIT-teh" },
      { de: "Als Vorspeise nehme ich …", en: "As a starter, I'll have …", pron: "ahlss FOR-shpy-zeh NEH-meh ikh" },
      { de: "Als Hauptgericht …", en: "As a main course …", pron: "ahlss HOWPT-geh-richt" },
      { de: "Zum Trinken …", en: "To drink …", pron: "tsoom TRING-ken" },
      { de: "Ein großes Bier, bitte.", en: "A large beer, please.", pron: "ine GROH-ses beer, BIT-teh", note: "'Großes' = ~0.5 L, 'Kleines' = ~0.3 L (~0.25 L in some places)." },
      { de: "Ein Glas Rotwein, bitte.", en: "A glass of red wine, please.", pron: "ine glahss ROHT-vine, BIT-teh" },
      { de: "Eine Apfelschorle, bitte.", en: "An apple-juice spritzer, please.", pron: "EYE-neh AHP-fel-shor-leh, BIT-teh" },
      { de: "Stilles Wasser oder mit Kohlensäure?", en: "Still or sparkling water?", pron: "SHTIL-les VAH-ser OH-der mit KOH-len-zoy-reh", note: "You'll be asked this. 'Still' = flat. 'Mit Kohlensäure' or 'mit Sprudel' = sparkling." },
      { de: "Mit Sprudel, bitte.", en: "Sparkling, please.", pron: "mit SHPROO-del, BIT-teh" },
      { de: "Das ist alles, danke.", en: "That's all, thank you.", pron: "dahss ist AHL-es, DAHN-keh" }
    ]
  },
  // DURING THE MEAL
  {
    scene: "During the meal",
    lines: [
      { de: "Guten Appetit!", en: "Enjoy your meal!", pron: "GOO-ten ah-peh-TEET", note: "Say it to your table before eating; the server may say it when bringing food." },
      { de: "Mahlzeit!", en: "Enjoy! (lunch greeting)", pron: "MAHL-tsite", note: "A quick greeting used around lunchtime, especially among colleagues — also a 'hello' between strangers in a cafeteria." },
      { de: "Prost!", en: "Cheers!", pron: "prohst", note: "Beer or casual drinks. Look the other person in the eye while clinking." },
      { de: "Zum Wohl!", en: "To your health!", pron: "tsoom vohl", note: "Wine or more formal toasts." },
      { de: "Schmeckt es Ihnen?", en: "Does it taste good?", pron: "shmekt es EE-nen", note: "The server may ask. Reply: 'Ja, sehr gut, danke!'" },
      { de: "Es schmeckt sehr gut, danke.", en: "It tastes very good, thank you.", pron: "es shmekt zair goot, DAHN-keh" },
      { de: "Können wir noch etwas Brot haben?", en: "Could we have some more bread?", pron: "KUH-nen veer nokh ET-vahss broht HAH-ben" },
      { de: "Noch ein Bier, bitte.", en: "Another beer, please.", pron: "nokh ine beer, BIT-teh" },
      { de: "Entschuldigung, das habe ich nicht bestellt.", en: "Excuse me, I didn't order this.", pron: "ent-SHOOL-dee-goong, dahss HAH-beh ikh nikht beh-SHTELT" },
      { de: "Das Fleisch ist mir zu durch / zu blutig.", en: "The meat is too well done / too rare for me.", pron: "dahss flysh ist meer tsoo doorkh / tsoo BLOO-tikh" },
      { de: "Könnten Sie das bitte aufwärmen?", en: "Could you reheat this, please?", pron: "KUHN-ten zee dahss BIT-teh OWF-vehr-men" },
      { de: "Wo ist die Toilette?", en: "Where's the restroom?", pron: "voh ist dee toy-LET-teh" }
    ]
  },
  // PAYING
  {
    scene: "Paying & tipping",
    lines: [
      { de: "Die Rechnung, bitte.", en: "The bill, please.", pron: "dee RECH-noong, BIT-teh" },
      { de: "Zahlen, bitte.", en: "I'd like to pay, please.", pron: "TSAH-len, BIT-teh", note: "A common short form — totally fine to use." },
      { de: "Zusammen oder getrennt?", en: "Together or separately?", pron: "tsoo-ZAH-men OH-der geh-TRENT", note: "The server will ask. Splitting is completely normal." },
      { de: "Zusammen, bitte.", en: "Together, please.", pron: "tsoo-ZAH-men, BIT-teh" },
      { de: "Getrennt, bitte.", en: "Separately, please.", pron: "geh-TRENT, BIT-teh" },
      { de: "Kann ich mit Karte zahlen?", en: "Can I pay by card?", pron: "kahn ikh mit KAR-teh TSAH-len", note: "Many small places are cash-only. Always carry euros." },
      { de: "Nur Bargeld?", en: "Cash only?", pron: "noor BAR-gelt" },
      { de: "Stimmt so.", en: "Keep the change.", pron: "shtimt zoh", note: "Standard way to leave a tip — say it as you hand over the cash." },
      { de: "Zwanzig, bitte.", en: "Twenty (euros), please.", pron: "TSVAHN-tsikh, BIT-teh", note: "If the bill is €18.50, say 'Zwanzig' to tip up to €20. Don't leave the tip on the table — tell the server the rounded-up amount." },
      { de: "Es war sehr lecker, danke!", en: "It was delicious, thank you!", pron: "es var zair LEK-er, DAHN-keh" },
      { de: "Auf Wiedersehen!", en: "Goodbye!", pron: "owf VEE-der-zay-en" },
      { de: "Tschüss!", en: "Bye! (casual)", pron: "chewss" }
    ]
  },
  // CAFÉ / BAKERY
  {
    scene: "At a café or bakery",
    lines: [
      { de: "Einen Kaffee, bitte.", en: "A coffee, please.", pron: "EYE-nen KAH-fay, BIT-teh" },
      { de: "Mit Milch und Zucker?", en: "With milk and sugar?", pron: "mit milkh oont TSOO-ker" },
      { de: "Schwarz, bitte.", en: "Black, please.", pron: "shvarts, BIT-teh" },
      { de: "Zum hier Trinken oder zum Mitnehmen?", en: "For here or to go?", pron: "tsoom heer TRING-ken OH-der tsoom MIT-nay-men" },
      { de: "Zum Mitnehmen, bitte.", en: "To go, please.", pron: "tsoom MIT-nay-men, BIT-teh" },
      { de: "Ein Stück Apfelstrudel, bitte.", en: "A piece of apple strudel, please.", pron: "ine shtewk AHP-fel-shtroo-del, BIT-teh" },
      { de: "Mit Schlagsahne?", en: "With whipped cream?", pron: "mit SHLAHK-zah-neh" },
      { de: "Ja, gern. / Nein, danke.", en: "Yes, please. / No, thanks.", pron: "yah, gehrn / nine, DAHN-keh" },
      { de: "Zwei Brötchen, bitte.", en: "Two bread rolls, please.", pron: "tsvy BRUHT-khen, BIT-teh" },
      { de: "Welche Sorten haben Sie?", en: "What kinds do you have?", pron: "VEL-kheh ZOR-ten HAH-ben zee" }
    ]
  },
  // BEER GARDEN / BAR
  {
    scene: "At a beer garden or bar",
    lines: [
      { de: "Eine Maß Helles, bitte.", en: "A liter of pale lager, please.", pron: "EYE-neh mahss HEL-les, BIT-teh", note: "A full liter — Oktoberfest territory." },
      { de: "Eine Halbe, bitte.", en: "A half-liter, please.", pron: "EYE-neh HAHL-beh, BIT-teh" },
      { de: "Ein Weizen, bitte.", en: "A wheat beer, please.", pron: "ine VYE-tsen, BIT-teh" },
      { de: "Ein Radler, bitte.", en: "A radler (beer + lemonade), please.", pron: "ine RAHD-ler, BIT-teh" },
      { de: "Welche Biere haben Sie vom Fass?", en: "What beers do you have on tap?", pron: "VEL-kheh BEE-reh HAH-ben zee fom fahss" },
      { de: "Gibt es eine Happy Hour?", en: "Is there a happy hour?", pron: "gipt es EYE-neh HAH-pee OW-er" },
      { de: "Einen Schnaps zum Abschluss?", en: "A digestif to finish?", pron: "EYE-nen shnahps tsoom AHP-shloos", note: "Often offered after a heavy meal — a tiny shot of fruit brandy 'helps digestion.'" },
      { de: "Auf einen Schnaps zum Verdauen.", en: "Here's to a digestif!", pron: "owf EYE-nen shnahps tsoom fer-DOW-en" },
      { de: "Noch eine Runde!", en: "Another round!", pron: "nokh EYE-neh ROON-deh" }
    ]
  },
  // SPECIAL REQUESTS
  {
    scene: "Special requests & complaints",
    lines: [
      { de: "Ohne Zwiebeln, bitte.", en: "Without onions, please.", pron: "OH-neh TSVEE-beln, BIT-teh" },
      { de: "Können Sie es bitte ohne … machen?", en: "Could you make it without …, please?", pron: "KUH-nen zee es BIT-teh OH-neh … MAH-khen" },
      { de: "Etwas weniger Salz, bitte.", en: "A little less salt, please.", pron: "ET-vahss VEH-nee-ger zahlts, BIT-teh" },
      { de: "Kann ich es einpacken lassen?", en: "Can I get it to go / a doggy bag?", pron: "kahn ikh es ine-PAH-ken LAH-sen", note: "Increasingly common, though some traditional places will look surprised." },
      { de: "Entschuldigung, das ist kalt.", en: "Excuse me, this is cold.", pron: "ent-SHOOL-dee-goong, dahss ist kahlt" },
      { de: "Das Glas ist nicht sauber.", en: "The glass isn't clean.", pron: "dahss glahss ist nikht ZOW-ber" },
      { de: "Können wir noch eine Karte sehen?", en: "Could we see the menu again?", pron: "KUH-nen veer nokh EYE-neh KAR-teh ZEH-en" },
      { de: "Wir würden gern noch einen Nachtisch.", en: "We'd like to order dessert.", pron: "veer VEWR-den gehrn nokh EYE-nen NAHKH-tish" }
    ]
  },
  // RESERVATIONS / PHONE
  {
    scene: "Reservations & phone",
    lines: [
      { de: "Ich möchte einen Tisch reservieren.", en: "I'd like to reserve a table.", pron: "ikh MUHKH-teh EYE-nen tish reh-zer-VEE-ren" },
      { de: "Für wie viele Personen?", en: "For how many people?", pron: "fewr vee FEE-leh per-ZOH-nen" },
      { de: "Für vier Personen, bitte.", en: "For four people, please.", pron: "fewr feer per-ZOH-nen, BIT-teh" },
      { de: "Um wie viel Uhr?", en: "At what time?", pron: "oom vee feel oor" },
      { de: "Um halb acht.", en: "At 7:30.", pron: "oom hahlp ahkht", note: "Tricky! 'Halb acht' = 'half to eight' = 7:30, not 8:30. Always interpret 'halb X' as 30 minutes BEFORE X." },
      { de: "Auf welchen Namen?", en: "Under what name?", pron: "owf VEL-khen NAH-men" },
      { de: "Wir kommen ein bisschen später.", en: "We'll be a little late.", pron: "veer KOM-men ine BIS-khen SHPAY-ter" },
      { de: "Können wir die Reservierung verschieben?", en: "Can we move the reservation?", pron: "KUH-nen veer dee reh-zer-VEE-roong fer-SHEE-ben" }
    ]
  }
];

const DIALOGUES = [
  {
    id: "restaurant-dinner",
    title: "Dinner at a traditional restaurant",
    context: "You arrive at a busy Wirtshaus for dinner with a friend. You have a reservation.",
    lines: [
      { who: "Kellner", role: "server", de: "Guten Abend! Haben Sie reserviert?", en: "Good evening! Do you have a reservation?", pron: "GOO-ten AH-bent. HAH-ben zee reh-zer-VEERT" },
      { who: "Gast", role: "guest", de: "Ja, auf den Namen Müller. Ein Tisch für zwei um neunzehn Uhr.", en: "Yes, under the name Müller. A table for two at 7 PM.", pron: "yah, owf dayn NAH-men MEW-ler. ine tish fewr tsvy oom NOYN-tsayn oor" },
      { who: "Kellner", role: "server", de: "Sehr gut. Bitte folgen Sie mir. Möchten Sie drinnen oder draußen sitzen?", en: "Very good. Please follow me. Would you like to sit inside or outside?", pron: "zair goot. BIT-teh FOL-gen zee meer. MUHKH-ten zee DRIN-nen OH-der DROW-sen ZIT-sen" },
      { who: "Gast", role: "guest", de: "Lieber draußen, bitte.", en: "Outside, please.", pron: "LEE-ber DROW-sen, BIT-teh" },
      { who: "Kellner", role: "server", de: "Hier ist die Speisekarte. Möchten Sie schon etwas zu trinken?", en: "Here's the menu. Would you like something to drink already?", pron: "heer ist dee SHPY-zeh-kar-teh. MUHKH-ten zee shohn ET-vahss tsoo TRING-ken" },
      { who: "Gast", role: "guest", de: "Ja, zwei große Helles, bitte.", en: "Yes, two large pale lagers, please.", pron: "yah, tsvy GROH-seh HEL-les, BIT-teh" },
      { who: "Kellner", role: "server", de: "Kommt sofort. Was darf es zu essen sein?", en: "Coming right up. What would you like to eat?", pron: "komt zoh-FORT. vahss darf es tsoo ES-sen zine" },
      { who: "Gast", role: "guest", de: "Ich nehme das Wiener Schnitzel. Was empfehlen Sie als Beilage?", en: "I'll have the Wiener Schnitzel. What do you recommend as a side?", pron: "ikh NEH-meh dahss VEE-ner SHNIT-tsel. vahss emp-FAY-len zee ahlss BY-lah-geh" },
      { who: "Kellner", role: "server", de: "Klassisch zum Schnitzel passt Petersilienkartoffeln oder ein Kartoffelsalat.", en: "Classically, parsley potatoes or potato salad go with the schnitzel.", pron: "KLAH-sish tsoom SHNIT-tsel pahst peh-ter-ZEEL-yen-kar-tof-eln OH-der ine kar-TOF-el-zah-LAHT" },
      { who: "Gast", role: "guest", de: "Dann nehme ich die Petersilienkartoffeln.", en: "Then I'll have the parsley potatoes.", pron: "dahn NEH-meh ikh dee peh-ter-ZEEL-yen-kar-tof-eln" },
      { who: "Kellner", role: "server", de: "Gerne. Und für Sie?", en: "Of course. And for you?", pron: "GAYR-neh. oont fewr zee" },
      { who: "Gast", role: "guest", de: "Für mich den Sauerbraten mit Rotkohl und Knödel.", en: "For me the Sauerbraten with red cabbage and dumpling.", pron: "fewr mikh dayn ZOW-er-brah-ten mit ROHT-kohl oont KNUH-del" },
      { who: "Kellner", role: "server", de: "Sehr gerne. Ich bringe die Getränke gleich.", en: "Very well. I'll bring the drinks right away.", pron: "zair GAYR-neh. ikh BRING-eh dee geh-TRENG-keh glykh" }
    ]
  },
  {
    id: "cafe-morning",
    title: "Breakfast at a café",
    context: "It's 9 AM and you walk into a small neighborhood café.",
    lines: [
      { who: "Bedienung", role: "server", de: "Guten Morgen! Setzen Sie sich, wo Sie möchten.", en: "Good morning! Sit wherever you'd like.", pron: "GOO-ten MOR-gen. ZET-sen zee zikh, voh zee MUHKH-ten" },
      { who: "Gast", role: "guest", de: "Danke. Kann ich die Karte sehen?", en: "Thanks. May I see the menu?", pron: "DAHN-keh. kahn ikh dee KAR-teh ZEH-en" },
      { who: "Bedienung", role: "server", de: "Selbstverständlich. Möchten Sie schon einen Kaffee?", en: "Of course. Would you like a coffee already?", pron: "ZELPST-fer-shtent-likh. MUHKH-ten zee shohn EYE-nen KAH-fay" },
      { who: "Gast", role: "guest", de: "Ja, einen Milchkaffee, bitte. Und ein Glas Wasser.", en: "Yes, a café au lait, please. And a glass of water.", pron: "yah, EYE-nen MILKH-kah-fay, BIT-teh. oont ine glahss VAH-ser" },
      { who: "Bedienung", role: "server", de: "Mit oder ohne Sprudel?", en: "With or without sparkling?", pron: "mit OH-der OH-neh SHPROO-del" },
      { who: "Gast", role: "guest", de: "Ohne Sprudel, bitte.", en: "Without sparkling, please.", pron: "OH-neh SHPROO-del, BIT-teh" },
      { who: "Bedienung", role: "server", de: "Möchten Sie auch etwas essen?", en: "Would you also like something to eat?", pron: "MUHKH-ten zee owkh ET-vahss ES-sen" },
      { who: "Gast", role: "guest", de: "Was empfehlen Sie zum Frühstück?", en: "What do you recommend for breakfast?", pron: "vahss emp-FAY-len zee tsoom FREW-shtook" },
      { who: "Bedienung", role: "server", de: "Unser Frühstücksteller ist sehr beliebt — mit Aufschnitt, Käse, Marmelade, einem Ei und frischen Brötchen.", en: "Our breakfast plate is very popular — with cold cuts, cheese, jam, an egg, and fresh rolls.", pron: "OON-zer FREW-shtooks-tel-er ist zair beh-LEEPT — mit OWF-shnit, KAY-zeh, mar-meh-LAH-deh, EYE-nem eye oont FRISH-en BRUHT-khen" },
      { who: "Gast", role: "guest", de: "Das klingt gut. Den nehme ich. Wie möchten Sie das Ei?", en: "That sounds good. I'll take it. How would you like the egg?", pron: "dahss klingt goot. dayn NEH-meh ikh" },
      { who: "Bedienung", role: "server", de: "Möchten Sie das Ei gekocht oder als Spiegelei?", en: "Would you like the egg boiled or sunny-side up?", pron: "MUHKH-ten zee dahss eye geh-KOKHT OH-der ahlss SHPEE-gel-eye" },
      { who: "Gast", role: "guest", de: "Bitte ein Spiegelei.", en: "A fried egg, please.", pron: "BIT-teh ine SHPEE-gel-eye" }
    ]
  },
  {
    id: "biergarten",
    title: "A beer garden in Munich",
    context: "A sunny afternoon in a busy Bavarian beer garden. The other end of the table is occupied.",
    lines: [
      { who: "Gast", role: "guest", de: "Entschuldigung, ist hier noch frei?", en: "Excuse me, are these seats free?", pron: "ent-SHOOL-dee-goong, ist heer nokh fry" },
      { who: "Andere", role: "server", de: "Ja, klar, setzen Sie sich!", en: "Yes, of course, have a seat!", pron: "yah, klar, ZET-sen zee zikh" },
      { who: "Gast", role: "guest", de: "Danke schön. Wo bestellt man hier?", en: "Thank you. Where do you order here?", pron: "DAHN-keh shuhn. voh beh-SHTELT mahn heer" },
      { who: "Andere", role: "server", de: "Drüben am Ausschank für Bier, und nebenan für Essen — das ist Selbstbedienung.", en: "Over there at the tap for beer, and next to it for food — it's self-service.", pron: "DREW-ben ahm OWS-shahnk fewr beer, oont NAY-ben-ahn fewr ES-sen — dahss ist ZELPST-beh-dee-noong" },
      { who: "Gast", role: "guest", de: "Aha — alles klar, danke!", en: "Aha — got it, thanks!", pron: "ah-HAH — AHL-es klar, DAHN-keh" },
      { who: "Kellner", role: "server", de: "Was darf's sein?", en: "What can I get you?", pron: "vahss darfs zine" },
      { who: "Gast", role: "guest", de: "Eine Maß Helles und eine Brezel mit Obatzda, bitte.", en: "A liter of pale lager and a pretzel with Obatzda, please.", pron: "EYE-neh mahss HEL-les oont EYE-neh BRETS-el mit OH-bahts-dah, BIT-teh" },
      { who: "Kellner", role: "server", de: "Macht zusammen zwölf Euro fünfzig.", en: "That's twelve fifty altogether.", pron: "mahkht tsoo-ZAH-men tsvuhlf OY-roh FEWNF-tsikh" },
      { who: "Gast", role: "guest", de: "Hier, dreizehn — stimmt so.", en: "Here, thirteen — keep the change.", pron: "heer, DRY-tsayn — shtimt zoh" },
      { who: "Kellner", role: "server", de: "Vielen Dank! Einen schönen Nachmittag.", en: "Thank you very much! Have a nice afternoon.", pron: "FEE-len dahnk. EYE-nen SHUH-nen NAHKH-mit-tahk" }
    ]
  },
  {
    id: "konditorei",
    title: "Choosing a cake at a Konditorei",
    context: "A traditional Viennese-style pastry shop with a glass case full of cakes.",
    lines: [
      { who: "Verkäufer", role: "server", de: "Grüß Gott! Was darf ich Ihnen geben?", en: "Hello! What can I get you?", pron: "grewss got. vahss darf ikh EE-nen GAY-ben" },
      { who: "Gast", role: "guest", de: "Was können Sie empfehlen?", en: "What can you recommend?", pron: "vahss KUH-nen zee emp-FAY-len" },
      { who: "Verkäufer", role: "server", de: "Heute frisch gemacht haben wir Sachertorte, Apfelstrudel und eine Schwarzwälder Kirschtorte.", en: "Today we have freshly made Sachertorte, apple strudel, and a Black Forest cake.", pron: "HOY-teh frish geh-MAHKHT HAH-ben veer ZAH-kher-tor-teh, AHP-fel-shtroo-del oont EYE-neh SHVARTS-vel-der KEERSH-tor-teh" },
      { who: "Gast", role: "guest", de: "Was ist im Apfelstrudel drin?", en: "What's in the apple strudel?", pron: "vahss ist im AHP-fel-shtroo-del drin" },
      { who: "Verkäufer", role: "server", de: "Äpfel, Rosinen, Zimt, Walnüsse und etwas Rum.", en: "Apples, raisins, cinnamon, walnuts, and a bit of rum.", pron: "EP-fel, roh-ZEE-nen, tsimt, VAHL-new-seh oont ET-vahss room" },
      { who: "Gast", role: "guest", de: "Ein Stück Apfelstrudel mit Vanillesoße, bitte. Und einen Verlängerten.", en: "A piece of apple strudel with vanilla sauce, please. And a Verlängerter.", pron: "ine shtewk AHP-fel-shtroo-del mit vah-NIL-leh-zoh-seh, BIT-teh. oont EYE-nen fer-LENG-ger-ten" },
      { who: "Verkäufer", role: "server", de: "Sehr gerne. Zum hier Essen oder zum Mitnehmen?", en: "Of course. To eat here or to go?", pron: "zair GAYR-neh. tsoom heer ES-sen OH-der tsoom MIT-nay-men" },
      { who: "Gast", role: "guest", de: "Zum hier Essen, bitte.", en: "To eat here, please.", pron: "tsoom heer ES-sen, BIT-teh" }
    ]
  },
  {
    id: "vegetarian",
    title: "Asking about vegetarian options",
    context: "A traditional restaurant where the menu looks meat-heavy.",
    lines: [
      { who: "Kellner", role: "server", de: "Haben Sie schon gewählt?", en: "Have you decided?", pron: "HAH-ben zee shohn geh-VAYLT" },
      { who: "Gast", role: "guest", de: "Ich esse vegetarisch. Was können Sie empfehlen?", en: "I eat vegetarian. What can you recommend?", pron: "ikh ES-seh veh-geh-TAH-rish. vahss KUH-nen zee emp-FAY-len" },
      { who: "Kellner", role: "server", de: "Wir haben Käsespätzle, gebackene Champignons, und einen großen Salatteller.", en: "We have cheese spätzle, fried mushrooms, and a large salad plate.", pron: "veer HAH-ben KAY-zeh-SHPETS-leh, geh-BAH-keh-neh shahm-pee-NYONGS, oont EYE-nen GROH-sen zah-LAHT-tel-er" },
      { who: "Gast", role: "guest", de: "Sind die Käsespätzle mit Speck oder ohne?", en: "Are the cheese spätzle with bacon or without?", pron: "zint dee KAY-zeh-SHPETS-leh mit shpek OH-der OH-neh" },
      { who: "Kellner", role: "server", de: "Standardmäßig mit Röstzwiebeln, ohne Speck — also vegetarisch.", en: "Standard with fried onions, no bacon — so vegetarian.", pron: "SHTAN-dahrt-may-sikh mit RUHST-tsvee-beln, OH-neh shpek — AHL-zoh veh-geh-TAH-rish" },
      { who: "Gast", role: "guest", de: "Super, dann nehme ich die Käsespätzle. Und einen grünen Salat dazu.", en: "Great, then I'll have the cheese spätzle. And a green salad with it.", pron: "ZOO-per, dahn NEH-meh ikh dee KAY-zeh-SHPETS-leh. oont EYE-nen GREW-nen zah-LAHT dah-TSOO" },
      { who: "Kellner", role: "server", de: "Sehr gerne. Und zum Trinken?", en: "Of course. And to drink?", pron: "zair GAYR-neh. oont tsoom TRING-ken" },
      { who: "Gast", role: "guest", de: "Eine Apfelschorle, bitte.", en: "An apple-juice spritzer, please.", pron: "EYE-neh AHP-fel-shor-leh, BIT-teh" }
    ]
  },
  {
    id: "paying",
    title: "Asking for the bill & paying",
    context: "End of dinner. You catch the server's eye.",
    lines: [
      { who: "Gast", role: "guest", de: "Entschuldigung, die Rechnung, bitte.", en: "Excuse me, the bill, please.", pron: "ent-SHOOL-dee-goong, dee RECH-noong, BIT-teh" },
      { who: "Kellner", role: "server", de: "Kommt sofort. Zusammen oder getrennt?", en: "Coming right up. Together or separately?", pron: "komt zoh-FORT. tsoo-ZAH-men OH-der geh-TRENT" },
      { who: "Gast", role: "guest", de: "Zusammen, bitte.", en: "Together, please.", pron: "tsoo-ZAH-men, BIT-teh" },
      { who: "Kellner", role: "server", de: "Das macht achtundvierzig Euro siebzig.", en: "That comes to forty-eight euros seventy.", pron: "dahss mahkht AHKHT-oont-feer-tsikh OY-roh ZEEP-tsikh" },
      { who: "Gast", role: "guest", de: "Kann ich mit Karte zahlen?", en: "Can I pay by card?", pron: "kahn ikh mit KAR-teh TSAH-len" },
      { who: "Kellner", role: "server", de: "Selbstverständlich. Einen Moment, ich hole das Gerät.", en: "Of course. One moment, I'll get the terminal.", pron: "ZELPST-fer-shtent-likh. EYE-nen moh-MENT, ikh HOH-leh dahss geh-RAYT" },
      { who: "Gast", role: "guest", de: "Können Sie bitte fünfzig Euro abbuchen? Stimmt so.", en: "Could you charge fifty euros, please? Keep the change.", pron: "KUH-nen zee BIT-teh FEWNF-tsikh OY-roh AHP-boo-khen? shtimt zoh" },
      { who: "Kellner", role: "server", de: "Vielen Dank! Einen schönen Abend noch.", en: "Thank you very much! Have a lovely evening.", pron: "FEE-len dahnk. EYE-nen SHUH-nen AH-bent nokh" },
      { who: "Gast", role: "guest", de: "Danke, Ihnen auch. Auf Wiedersehen!", en: "Thanks, you too. Goodbye!", pron: "DAHN-keh, EE-nen owkh. owf VEE-der-zay-en" }
    ]
  }
];

const PLACES = [
  {
    de: "Restaurant",
    en: "Restaurant",
    pron: "res-toh-RAHNG",
    desc: "Sit-down, full-service restaurant. Expect a server, table service, menus, and a bill at the end. Reservations are wise for dinner."
  },
  {
    de: "Gasthaus / Gasthof",
    en: "Inn / traditional restaurant",
    pron: "GAHST-howss / GAHST-hohf",
    desc: "Traditional countryside restaurant, often with rooms above. Hearty regional cooking — schnitzel, roast pork, dumplings — and local beer. Casual but service is full table service.",
    tips: [
      "Often family-run for generations.",
      "Watch for a 'Ruhetag' (closing day) sign — most close one weekday."
    ]
  },
  {
    de: "Wirtshaus",
    en: "Pub-restaurant (Bavaria/Austria)",
    pron: "VEERTS-howss",
    desc: "Bavarian/Austrian equivalent of Gasthaus. Wooden tables, dark beer-hall feel, big portions, big beers.",
    tips: [
      "Sharing tables ('Stammtisch' excluded) is normal.",
      "Greet your tablemates with 'Mahlzeit' or 'Grüß Gott'."
    ]
  },
  {
    de: "Biergarten",
    en: "Beer garden",
    pron: "BEER-gar-ten",
    desc: "Outdoor, chestnut-tree-shaded drinking and eating space, classic in Munich. Often self-service: order beer and food at counters, carry your tray to a long communal table.",
    tips: [
      "In a true Bavarian Biergarten you may bring your OWN food, but the beer must be bought there.",
      "Beer is served in 0.5 L (Halbe) or 1 L (Maß) glass mugs.",
      "Sharing the long benches is the norm. Don't sit at a 'Stammtisch' table — it's reserved for regulars."
    ]
  },
  {
    de: "Brauhaus",
    en: "Brewery pub",
    pron: "BROW-howss",
    desc: "A pub attached to its own brewery — fresh, often regional-only beer (Kölsch in Cologne, Alt in Düsseldorf). Hearty food matched to the beer.",
    tips: [
      "In Cologne and Düsseldorf, waiters carry round trays and refill your tiny glass automatically. Cover with a coaster to stop them."
    ]
  },
  {
    de: "Kneipe",
    en: "Neighborhood pub / bar",
    pron: "k'NY-peh",
    desc: "A casual drinking spot — equivalent of a British pub. Beer-focused, sometimes simple snacks (Brezel, Wurst), small kitchens.",
    tips: [
      "Service is more casual: you wave the server over.",
      "Cash often expected."
    ]
  },
  {
    de: "Café",
    en: "Café",
    pron: "kah-FAY",
    desc: "Coffee, cake, breakfast, often light lunch. Sit-down with table service. In Vienna, cafés are cultural institutions where you read newspapers for hours and no one rushes you.",
    tips: [
      "Order a coffee and they'll bring a small glass of water alongside (Viennese tradition).",
      "Cake portions are generous — one slice is enough."
    ]
  },
  {
    de: "Konditorei",
    en: "Pastry shop / patisserie",
    pron: "kon-dee-toh-RYE",
    desc: "Pastry and cake shop, often with an attached café. The masters of Torten — Black Forest, Sacher, Linzer — and small pastries.",
    tips: [
      "Point at the glass case to order; you can usually take cake home in a box ('Zum Mitnehmen').",
      "Many close on Mondays."
    ]
  },
  {
    de: "Bäckerei",
    en: "Bakery",
    pron: "beh-keh-RYE",
    desc: "Bread and roll shop. Many also serve coffee, small breakfast plates, and sandwiches to take away. Often opens very early (6 AM) and closes mid-afternoon.",
    tips: [
      "Sundays: many regular shops are closed, but bakeries often open for a few morning hours.",
      "Common breakfast: a Brötchen with cheese or ham + a Kaffee, eaten at a standing counter."
    ]
  },
  {
    de: "Imbiss",
    en: "Snack stand / fast food",
    pron: "IM-biss",
    desc: "Small stand-up window or kiosk serving fast eats: Bratwurst, Currywurst, Döner kebab, Pommes. Order at the counter, eat at a standing table.",
    tips: [
      "Cash usually expected.",
      "Currywurst with Pommes 'rot-weiß' (ketchup + mayo) is the canonical order."
    ]
  },
  {
    de: "Heuriger",
    en: "Viennese wine tavern",
    pron: "HOY-ri-ger",
    desc: "Austrian wine tavern serving the season's young wine ('Heuriger' = 'this year's'). Buffet-style cold cuts, cheeses, salads; bring your appetite for casual hours of eating and drinking under grapevines.",
    tips: [
      "Look for a green pine bough or 'Ausg'steckt is' sign at the gate — it means the tavern is open.",
      "Order the house wine by the 'Achterl' (1/8 liter) or 'Viertel' (1/4 liter)."
    ]
  },
  {
    de: "Weinstube",
    en: "Wine bar / wine tavern",
    pron: "VINE-shtoo-beh",
    desc: "Cozy wine-focused tavern, especially in wine regions (Rhine, Moselle, Franconia). Smaller than a restaurant, often serving simple local food alongside the wine.",
    tips: [
      "Try the local Riesling or Silvaner.",
      "Wine is usually ordered by the glass ('Viertel' = 0.25 L, 'Achtel' = 0.125 L)."
    ]
  },
  {
    de: "Eisdiele / Eiscafé",
    en: "Ice-cream parlor",
    pron: "ICE-dee-leh / ICE-kah-fay",
    desc: "Italian-style gelateria, very popular in Germany. Order by the scoop ('Kugel'), or try a fancy Eisbecher (sundae). Spaghettieis was invented here.",
    tips: [
      "Sundaes are an art form — flick through the picture menu.",
      "Cash often preferred."
    ]
  },
  {
    de: "Metzgerei / Fleischerei",
    en: "Butcher shop",
    pron: "mets-geh-RYE / fly-sheh-RYE",
    desc: "Butcher's shop — but also a lunch spot! Many sell hot food at midday: a Leberkäse roll, a piece of Schweinebraten with sauce, or a small bowl of soup. Cheap, fresh, and very local.",
    tips: [
      "'Mittagstisch' = lunch menu — usually one or two hot dishes available 11:30–14:00."
    ]
  }
];
