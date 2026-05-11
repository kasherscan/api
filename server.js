// ─────────────────────────────────────────────────────────────────────────────
// KasherScan — Backend v3
// Liste complète ACIP Consistoire de Paris (édition récente) + Rav Wolff EEIF
// Usage personnel uniquement
// ─────────────────────────────────────────────────────────────────────────────

const express = require('express');
const cors = require('cors');
const app = express();

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ─────────────────────────────────────────────────────────────────────────────
// LISTE COMPLÈTE — CONSISTOIRE DE PARIS (ACIP) — Édition récente
// ─────────────────────────────────────────────────────────────────────────────
const LISTE_CONSISTOIRE = `
=== LISTE DES PRODUITS SÉLECTIONNÉS — CONSISTOIRE DE PARIS (ACIP) ===

RÈGLES FONDAMENTALES :
1. Seuls les produits CITÉS sont autorisés. Absent de la liste = INTERDIT.
2. Si une catégorie dit "TOUTES MARQUES" sans restriction → tout est autorisé.
3. Si une catégorie liste des marques spécifiques → les autres sont INTERDITES.
4. (L) = contient du lait non surveillé | (EL) = équipement lait, produit parvé | (B) = Bio | (N) = Nouveau

--- PRODUITS SUPPRIMÉS (désormais INTERDITS) ---
VOLVIC JUICY Fraise : SUPPRIMÉ
MATHIEU TEISSEIRE Banane, Cactus : SUPPRIMÉS
U ZÉRO SUCRES Pêche : SUPPRIMÉ
VOISIN pâtes de fruits (Abricot, Citron, Coing, Fraise, Framboise, Fruit de la Passion, Myrtille, Poire Vanille) : SUPPRIMÉES
KAHLUA Coffee Liqueur : SUPPRIMÉ
MUTTI (tomates concassées, pelées, concentré 28%) : SUPPRIMÉ
SUPRADYN Energy : SUPPRIMÉ

--- INTERDITS AUTOMATIQUES (sans exception) ---
Margarines et oléo-margarines (même 100% végétales) : INTERDIT
Bonbons gélifiés, guimauves, marshmallows, chewing-gums non listés, caramels mous, nougats non listés : INTERDIT
Sorbets et crèmes glacées non listés : INTERDIT
Purée de pommes de terre instantanée toutes marques : INTERDIT
Frites en restauration rapide : INTERDIT
Conserves de légumes cuisinés : INTERDIT
Potages, bouillons, sauces déshydratées non listés : INTERDIT
Vinaigre et moutarde non listés : INTERDIT
Mayonnaises non listées : INTERDIT
Caviar, œufs de lump : INTERDIT
Œufs en poudre : INTERDIT
Fromages sans certification Beth Din (camembert, brie, emmental, cantal, chèvre, brebis, fondus, frais, petits-suisses...) : INTERDIT
Viande et charcuterie sans certification Beth Din : INTERDIT
Vin et jus de raisin sans certification Beth Din : INTERDIT
Pâtisseries "au beurre" ou "pur beurre" sans surveillance Beth Din : INTERDIT
Additifs interdits : E120, E163 anthocyane de raisin (myrtille/sureau/sambuc OK), E304, E334, E335, E336, E337, E422, E430-436, E445, E462, E470-483, E491-495, E542, E570, E572, E573, E904, E912, E914, E915, E920, E966, gélatine animale, lactosérum, poudre de lactosérum, lactose (sauf exception citée), protéines de lait, beurre concentré, présure, glycérine/glycérol d'origine animale, sucre/jus de raisin

--- BOISSONS ALCOOLISÉES ---

BIÈRES : TOUTES MARQUES — Bières nature, aromatisées, sans alcool, panachées
→ Vérifier absence E120 (cochenille), anthocyanes de raisin, jus de raisin

CIDRES : TOUTES MARQUES fabriquées en France uniquement
→ Vérifier absence colorant anthocyane interdit

EAUX DE VIE / ALCOOLS DE FIGUES :
BOKOBSA : Boukha (Eau de vie de figues)

CALVADOS autorisés :
BOULARD (Pays d'Auge) certifié Beth Din : Grand Solage, VSOP, XO — uniquement bouteilles dont le 6e chiffre du lot = 1
JEHAN FOUCART certifié Beth Din : VS 70cl uniquement — 6e chiffre du lot = 1

GIN autorisés :
BEEFEATER : vérifier mention "Distilled and bottled in the United Kingdom"
BOMBAY : Original Dry Gin, Sapphire, Sapphire Jardin Anglais, Sapphire Premier Cru, Sapphire Sunset
BROCKMANS : Gin, Orange Kiss Gin
BULLDOG : London Dry Gin
GREENALL'S : Blood Orange & Fig, Blood Orange Fig & Ginger, Blueberry, Green Apple & Hibiscus, Original London Dry, Sloe, Wild Berry
OXLEY : London Dry
PLYMOUTH DRY, TANQUERAY : vérifier "Distilled and bottled in the United Kingdom"

VODKA autorisées :
ABSOLUT : Citron, Elyx, Extrakt, Kurant, Lime, Mandrin, Mango, Nature, Peach, Pears, Peppar, Raspberri, Sensations, Warhol, Watermelon, Wild Berri, Vanilia
FINLANDIA : 101, Classic
DISARONNO : Originale
SMIRNOFF : Classic, Premium Ice n°98 Drink (étiquette rouge)
STOLI : Citrus, Gluten Free, Gold, Orange, Raspberry, Salted Caramel, Vanilla, Vodka — contrôler logo O.U.
TITO'S : Handmade Vodka — contrôler logo O.U.
TOUTES MARQUES non aromatisées : distillées+mises en bouteilles USA, Canada, Royaume-Uni, Pologne — mention "Distilled from Grain" ou "Pure Grain"
INTERDITES : Poliakov, Eristoff, Balinoff (fabriquées France), Sobieski (mise en bouteilles France)

RHUM autorisés :
TOUTES MARQUES distillées ET mises en bouteilles Martinique ou Guadeloupe — mention "Mis en bouteilles à la Distillerie" ou "à l'Habitation"
Marques : BOLOGNE, DAMOISEAU (Guadeloupe, uniquement Originale) ; LA FAVORITE, MONTEBELLO, NEISSON (Martinique)

LIQUEURS autorisées :
COINTREAU fabriqué en France — EXCLURE Cointreau Noir
DRAMBUIE : Liqueur de Whisky — mis en bouteilles Royaume-Uni
GABRIEL BOUDIER DIJON : Crème de Cassis de Dijon, Crème de Framboises, Fontbonne 1874, Guignolet de Dijon
PETER F. HEERING : Cherry Heering

TEQUILA autorisées :
HORNITOS produite+mise en bouteille Mexique "100% Agave" : Añejo, Black Barrel, Cristalino, Cucumber Habanero, Plata, Reposado, Vanilla Honey
SAUZA produite+mise en bouteille Mexique : Commemorativo Añejo, Hacienda Gold, Hacienda Silver, Signature Blue Blanco, Signature Blue Reposado
TRES GENERACIONES produite+mise en bouteille Mexique "100% Agave" : Añejo, Añejo Cristalino, Plata, Reposado
TOUTES MARQUES Silver ou Blanco élaborées+mises en bouteilles Mexique, mention "Pure Agave", sans ver

WHISKY autorisés :
Bourbon TOUTES MARQUES distillées+mises en bouteilles Kentucky USA — EXCLURE versions aromatisées et Four Roses embouteillée Europe
Bourbon spécifiques : GLENFIDDICH Barrel Reserve 14 Years, Barrel 19 Years ; JIM BEAM Apple, Black, Fire, Honey, Orange, Original, Peach, Vanilla
Canadian TOUTES MARQUES distillées+mises en bouteilles Canada
Irish CRESTED TEN, JAMESON, MIDLETON, PADDY, POWERS GOLD LABEL — "Distilled and BOTTLED" en Irlande
Japanese NIKKA Coffey Malt Whisky (vérifier absence des mots Cognac, Double-Matured, Dual-Cask, Madeira, Oloroso, Port, Sauterne, Sherry, Shiraz) ; SUNTORY Toki (12 YR)
Scotch TOUTES MARQUES "Distilled and BOTTLED in Scotland" — EXCLURE Cherry Cask, Wine Cask, Wine Cask Finish
Scotch spécifiques : GLENFIDDICH Fire & Cane ; MONKEY SHOULDER Fresh Monkey, Smokey Monkey, The Original ; THE BALVENIE Edge of Burnhead 19Y, Single Barrel 12Y, Sweet Toast of American Oak 12Y, Week of Peat 14/17/19Y
Tennessee TOUTES MARQUES "Distilled and BOTTLED" aux USA — INTERDIT Jack Daniel's mis en bouteilles Europe, Jack Daniel's Honey, versions aromatisées

SAKÉ : OZEKI fabriqué USA, contrôler sigle cacherout OK : Junmai, Junmai Dry

--- BOISSONS SANS ALCOOL ---

Édulcorants autorisés : Acesulfam K, cyclamate, sucralose, saccharine, glycosides de stéviol
Aspartam : seulement en mélange avec édulcorant autorisé (ex: Aspartam + Acésulfam K)

BOISSONS AUX FRUITS autorisées :
CAPRI-SUN (exclure Fruit Crush) : Cerise Grenade, Jungle Drink, Mango Maracuja, Monster Alarm, Multifruits, Multi Vitamin, Multi Vitamin Zero, Mystic Dragon, Tropical
HONEST Bio : Citronnade bio au jus de Citron
OASIS : Citron Citron Vert, Multifruits, Oranges, Pomme Cassis Framboise, Pomme Poire, Tropical, Tropical Sans Sucre, Fraise Framboise (E163 toléré ici)
PRESSADE LE BIO VITALITE : Orange Ananas Mangue, Orange Carotte Citron
PULCO CITRONNADE : Citron, Citron Framboise
TEISSEIRE FRUIT SHOOT : Fruits Rouges, Grenadine, Iced Tea Pêche, Multivitaminé, Orange, Pomme Framboise (E163 toléré), Tropical
TEISSEIRE FRUIT SHOOT SANS SUCRES : Fraise (E163 toléré), Pomme
TOUTES MARQUES aux fruits : sauf à base de jus de raisin
TROPICO : Fraise Kiwi, Saveur Orange Ananas, Tropical
VOLVIC JUICY : Agrumade Pamplemousse, Citronnade, Fruits Exotiques (ATTENTION : Fraise SUPPRIMÉE)

BOISSONS AU THÉ autorisées :
FUZE TEA : Pêche Saveur Hibiscus, Saveur Citron Vert & Menthe, Saveur Mangue Camomille, Saveur Framboise Menthe Sans Sucres, Saveur Fruit de la Passion Tropical Sans Sucres, Saveur Pêche Intense, Saveur Pastèque Menthe Sans Sucres
LIPTON : Hibiscus Saveur Framboise Façon Infusion Glacée, Liptonic l'Original
LIPTON ICE TEA : Duo Saveur Pêche Abricot, Green, Pétillant Agrumes, Pétillant Citron Citron Vert, Pétillant Pêche, Saveur Citron Citron Vert, Saveur Citron Vert Menthe, Saveur Framboise, Saveur Mangue, Saveur Pastèque Menthe, Saveur Pêche, Saveur Pêche Blanche, Saveur Pêche Sans Sucres
MAYTEA : Thé Blanc Framboise, Thé Noir Mûre Myrtille, Thé Noir Pêche Blanche, Thé Vert Citron, Thé Vert Menthe
OASIS ICE TEA : Saveur Thé Pêche, Thé Mangue Passion
PURE LEAF Bio : Citron Doux, Menthe Fraîche, Pêche de Méditerranée

BOISSONS ÉNERGISANTES autorisées :
CELSIUS : Cosmic Vibe, Fantasy Vibe Orange, Peach Vibe Pêche Blanche, Summer Vibe Framboise Pêche
GLACEAU : Smartwater
POWERADE : Goût Cerise, Ice Storm
MAISON PERRIER ENERGIZE : Mûre, Pêche
RED BULL : Energy Drink Original, Sugar Free

JUS DE FRUITS : TOUTES MARQUES sauf jus de raisin
PRESSADE BONJOUR : Orange, Pomme — EXCLURE Multifruits, Multifruits Tropical
PRESSADE LE BIO : Ananas, Mangue Passion, Multifruits, Orange, Orange Pêche Abricot, Pomme, Pomme Pêche Cerise

SODAS autorisés :
7UP : Classique, Mojito, Zero Sucre
CANADA DRY : Ginger Ale
CHAMPOMY : Pomme, Pomme-Pêche
COCA-COLA : Cherry, Classique, Sans Caféine, Vanille
COCA LIGHT : Classique
COCA COLA SANS SUCRE : Cherry, Classique, Lemon, Sans Caféine
DR PEPPER : Classique, Zero
FANTA : Agrumes, Citron Frappé, Délice Tropical, Saveur Mangue Fruit du Dragon, Orange, Orange Sans Sucres, Tutti Frutti Sans Sucres
FINLEY : Tonic Water
GINI : Classique
MIRINDA : Fraise, Orange
ORANGINA : Orange, Orange Sans Sucres
PEPSI : Classique
PEPSI SANS SUCRE : Cherry, Zero Sucres
PULCO : Citronnade Pétillante Citron, Citron-Cassis-Framboise
SCHWEPPES : Agrum', Ginger Ale, Indian Tonic, Pomm', Lemon, Ricqles Menthe, Virgin Mojito
SCHWEPPES SELECTION : Ginger Ale, Tonic Orange Blossom & Lavender, Tonic & Touch of Lime, Tonic & Hibiscus, Tonic & Pink Pepper
SCHWEPPES ZERO : Agrum', Indian Tonic, Lemon
VOLVIC INFUSION Bio : Touche d'Hibiscus Litchi & Fruit de la Passion, Touche de Thé Noir Pêche, Touche de Thé Vert Menthe
VOLVIC ZEST : Citron, Citron Vert, Fraise, Pêche

EAUX autorisées :
Eau de source et eau minérale : TOUTES MARQUES
BADOIT : Citron, Citron Vert
LA SALVETAT : Citron de Méditerranée, Clémentine de Méditerranée, Citron Verdelli
MAISON PERRIER CHIC : Citrus Fizz, Lemonjito, Roséllini
MAISON PERRIER FOREVER : Citron, Citron vert, Menthe, Orange
SAN PELLEGRINO : Citron, Citron & Menthe, Grenade & Orange, Orange, Orange Sanguine
SAN PELLEGRINO MOMENTI : Clémentine & Pêche, Citron & Framboise, Grenade & Cassis, Orange Sanguine & Fleur d'Oranger, Thé Blanc Pêche, Thé Darjeeling Agrumes
MAISON PERRIER MAGNETIC JUICE : Ananas & Mangue, Citron & Goyave, Fraise & Kiwi, Pêche & Cerise
VITA COCO Natural Coconut Water portant label Star-K : Nature, tous parfums
Eaux plates aromatisées TOUTES MARQUES : vérifier absence jus de raisin, E120, E163i, aspartam seul, huile végétale, calcium extrait du lait
VOLVIC ESSENTIEL Bio : Concombre Menthe & Basilic, Pamplemousse Citron & Romarin

SIROPS autorisés :
AUCHAN 0% Sucres (bidons métal, N°EMB 38140B) : Agrumes, Grenadine, Menthe
AUCHAN (bidons métal, N°EMB 38140B, EXCLURE Pêche) : Anis, Cassis, Fraise, Fraise Banane, Framboise, Grenadine, Menthe Verte, Mojito, Pamplemousse Rose, Pomme Cassis Framboise
BIO VILLAGE (Leclerc, bidons 60cl) : Cassis, Citron, Fraise, Grenadine, Menthe, Pêche (vérifier n° lot 6 chiffres C + 2 chiffres)
CAPRI SUN : Cerise, Monster Alarm, Multi Vitamin
BELLE FRANCE/G20/COCCINELLE (bidons métal 75cl ou bouteilles 1L, N°EMB 38140B, EXCLURE Grenadine/Pamplemousse rose/Pêche) : Cassis, Citron, Fraise, Framboise, Menthe Verte, Orange, Thé Pêche
CONCENTRÉS À DILUER (bouteilles 70cl) :
  AUCHAN (N°EMB 34183A) : Citron, Citron Vert, Orange
  BELLE FRANCE (N°EMB 34183A) : Concentré de Citron
  CARREFOUR (vérifier n° lot) : Citron, Citron Bio, Citron Vert
  CORA (N°EMB 34183A) : Citron, Citron Vert, Orange
  FRUCCI (vérifier n° lot) : Citron, Grenadine, Menthe
  LIDL (vérifier n° lot) : Citron, Citron Bio, Citron Vert
  MOULIN DE VALDONNE (70cl) : Citron, Citron Vert
  SODASTREAM : Toutes spécialités certifiées Kachères
  U (vérifier n° lot) : Agrumes, Citron, Citron Bio, Citron Vert
  ANTESITE : Hibiscus Framboise Grenade Bio, Hibiscus Pamplemousse Agrumes Bio, Réglisse Menthe, Réglisse
FRUCCI (bidons métal 75cl Leclerc, vérifier n° lot) : Cassis, Citron, Citron Vert, Fraise, Framboise, Fruits Exotiques, Grenadine, Pamplemousse Rose (E163 toléré), Pêche, Menthe Verte, Virgin Mojito, Thé Pêche
LA MAISON GUIOT 70cl (Fresnes sur Escault, Groupe Monin Bourges) : Abricot, Ananas, Anis, Banane Kiwi, Cassis, Citron Fleur d'Oranger, Citron Jaune de Sicile, Citron Vert, Fraise, Fraise à la Fleur de Sureau, Fraise Banane (E163 toléré), Fraise Framboise, Framboise, Framboise Passion, Framboise Saveur Hibiscus, Fruits Rouges, Grenadine, Grenadine à la Vanille Bourbon, Groseille Framboise, Kiwi, Mangue, Melon, Menthe Verte, Mirabelle, Mûre Cassis, Noix de Coco, Orgeat, Pastèque, Pêche Abricot, Pêche au Jasmin (E445 toléré), Poire, Pomme Cassis, Violette
LA MAISON GUIOT Bio 70cl : Citron pour Citronnade, Fraise, Grenadine, Orgeat, Menthe, Saveur Cola
LA MAISON GUIOT SODAS D'ANTAN : Citron pour Limonade, Saveur Cola
LA MAISON GUIOT SANS SUCRES : Citron Citron Vert (E445 toléré), Menthe, Pêche Abricot (anthocyane toléré)
MATHIEU TEISSEIRE (bouteilles 70 ou 100cl) : Amaretto, Barbe à Papa, Basilic, Cannelle, Caramel, Caramel Salé, Cassis, Cerise, Chataigne, Chocolat, Chocolat Praline, Citron Acide, Citron Clair, Concombre, Cranberry, Fleur de Sureau, Fraise, Fraise des Bois, Framboise, Gingembre, Grenade, Grenadine, Hibiscus, Irish Cream, Kiwi, Lavande, Le Blue, Litchi, Mandarine, Melon, Menthe Cristal, Menthe Glaciale, Menthe Verte, Miel, Mojito, Mûre (anthocyane toléré), Noisette, Noix de Coco, Orange, Orgeat, Pain d'Epices, Pamplemousse Rose Litchi, Pandan, Passion, Pastèque, Piment Vert, Pistache, Poire, Pomme d'Amour, Pomme Verte (INTERDIT : goût Pomme = dérivé de raisin), Pop Corn, Pumpkin Spice, Rhubarbe (anthocyane toléré), Rhum, Romarin, Rose, Sucre de Canne, Sucre Noir Okinawa, Thé Chaï, Thé Noir, Thé Pêche, Thé Vert, Vanille, Violette, Yuzu Citron
MATHIEU TEISSEIRE REMIX : Citron Mimosa, Grenadine Figue, Pêche Cardamome
MONIN EXPÉRIENCE certifié Beth Din (33cl, Monin Bourges France) : Caramel, Fleur de Sureau, Fraise Bonbon, Mojito Mint, Orange pour Spritz, Noisette, Pop Corn, Rose, Pur Sucre de Canne, Vanille, Violette
MOULIN DE VALDONNE (bouteilles verre 70cl) : Abricot Romarin, Anis, Cassis, Cerise Griotte, Citron Vert, Cocktail Caraïbes, Cocktail Corail, Cocktail de Fruits Rouges, Fraise, Fraise des Bois, Grenadine, Kiwi & Banane, Mandarine Gingembre, Menthe Glaciale, Melon, Menthe Verte, Orgeat, Mojito, Pêche Abricot, Pêche Blanche, Pêche Framboise, Pomme Verte & Vanille, Recette Provençale, Voyage Exotique
OASIS SIROP : Agrumes, Ananas Pêche, Fraise, Fraise Cassis, Framboise Mûre, Grenadine, Menthe Citron, Passion Abricot, Pêche Nectarine, Pomme Framboise
PULCO : Agrumes, Citron, Citron Vert, Citron Vert Menthe, Pamplemousse
ROCHAMBEAU (Metro, N°EMB 38140B, EXCLURE Pêche) : Fraise, Grenadine, Menthe Verte
TEISSEIRE (bidon métal 60cl + 1,3L) : Abricot, Boost Ananas & Mangue + Vitamine C, Cassis, Cerise, Citron Vert, Citron, Défense Citron Vert & Gingembre + Zinc, Framboise, Fraise, Fruit de la Passion, Grenadine, Iced Tea Pêche, Kiwi, Menthe Transparente, Menthe Glaciale, Menthe Verte, Mojito, Mojito Fraise, Multifruits, Pamplemousse Rose, Pomme, Pêche, Relax Pêche & Goyave + Magnésium, Tonus Fraise & Kiwi + Vitamines B, Tropical Fruits Exotiques, Violette (anthocyane toléré)
TEISSEIRE ZERO (bidons métal ou bouteilles verre) : Cassis, Citron, Citron-Citron Vert, Fleur de Sureau, Fraise (E163 toléré), Fraise Framboise, Fruit de la Passion Framboise-Cranberry (E163 toléré), Grenadine, Ice Tea Pêche, Menthe, Mojito, Passion Martini, Pêche, Tropical (E163 toléré)
U (bidons métal 75cl, EXCLURE grenadine/pamplemousse rose/pêche, vérifier n° lot) : Cassis, Citron, Citron Vert, Fraise, Framboise, Ice Tea Pêche, Menthe, Mojito, Orange, Tropical
U ZÉRO SUCRES (bidons métal, vérifier n° lot, INTERDIT: Pêche) : Agrumes, Fraise, Grenadine, Menthe
U BIO (bouteilles en verre, vérifier n° lot) : Cassis, Citron, Fraise, Grenadine, Menthe, Pamplemousse Rose, Pêche
LIDL BIO : Citron, Fraise (vérifier n° lot)

--- BISCUITS & GÂTEAUX ---

BISCUITS FOURRÉS/NAPPÉS autorisés :
(L) BONNE MAMAN : Sablés Framboise Sésame, Tartelettes au Citron, Tartelette Chocolat Caramel
(L) LOACKER (sigle OU-D) : Gaufrettes Napolitaner Classic/Vanille/Double Choc; Mini-gaufrettes Quadratini tous parfums
LU LULU LA BARQUETTE : Abricot, Fraise, Framboise (vérifier N°EMB 08105A)
LU PIM'S : Fraise, Framboise, Orange, Poire — La mention lactose/protéines de lait ne porte pas conséquence, reste Parvé
SAINT MICHEL : Madeleines Coeur à la Fraise, Tronches de Cake
(L) SAINT MICHEL : Choco Rico, Doomino Choco Blanc, Doomino Choco Noisette, Doonuts Fourrés Chocolat (E471 toléré), Doonuts Nappés Chocolat, Galette Fourrée Chocolat au Lait, Galette Gourmande Chocolat au Lait, Galette Gourmande Chocolat Noir, Galette Moelleuse Chocolat au Lait, Le Petit Saint Michel Chocolat au Lait

BISCUITS SECS autorisés :
(L) AUCHAN MMM! : Galettes Bretonnes, Palets Bretons (N°EMB 29217A)
(L) BONNE MAMAN : Galettes pur beurre, Le Cookie Chocolat Eclats de Noisettes, Petit Cookies Pépites de Chocolat, Petits Sablés Eclats de Caramel Beurre Salé, Sablés des Prés, Sablés Tout Chocolat
(L) FRANPRIX : Galettes Bretonnes, Palets Bretons (N°EMB 29217A)
(L) ITINERAIRE DES SAVEURS (Intermarché) : Galettes Bretonnes, Palets Bretons (N°EMB 29217A)
(L) LU : Beurré Nantais, Galettes St Sauveur, Petit Lu Pépites de Chocolat (paquet 400g — NE PAS CONFONDRE avec Pépito Pépites, interdit), Sablé des Flandres, Véritable Petit Beurre
(L) MONOPRIX BIO : Palets Bretons (N°EMB 29217A)
(L) MONOPRIX GOURMET : Galettes Bretonnes, Palets Bretons (N°EMB 29217A)
(L) MOULIN DU PIVERT Bio : Galettes de Pont-Aven, Palets de Pont-Aven (N°EMB 29217A)
(L) PATRIMOINE GOURMAND (Cora) : Galettes Bretonnes, Palets Bretons (N°EMB 29217A)
(L) PEPPERIDGE FARM (logo OU-D) : Toutes spécialités
(L) PICARD : A l'heure de Galette Bretonne (N°EMB 29217A)
(L) REFLETS DE FRANCE (Carrefour) : Fines Galettes de Bretagne, Palets de Bretagne (N°EMB 29217A)
(L) SAINT MICHEL : Cocottes Chocolat et Graines Bio, Galettes au Bon Beurre, Galette Sésame, Le Petit Saint Michel, Roudor, Sablé de Retz
(L) SAVEURS DE NOS REGIONS (Lidl) : Galettes Bretonnes, Palets Bretons (N°EMB 29217A)
(L) TRAOU MAD : Galettes de Pont-Aven, Galettes de Pont-Aven aux Éclats de Caramel Beurre Salé, Galettes de Pont-Aven Bio, Les Grandes Galettes de Pont-Aven, Palets de Pont-Aven, Palets de Pont-Aven Bio
(L) U DE NOS REGIONS (Système U) : Fines Galettes de Bretagne, Palets Bretons (N°EMB 29217A)
(L) WALKERS (sigle OU-D) : Shortbread Pure Butter, Shortbread Highlanders Pure Butter, Toutes spécialités portant OU-D

GÂTEAUX MOELLEUX autorisés :
(EL) BONNE MAMAN : Petits Muffins au Chocolat, Petits Muffins Vanille
(L) BONNE MAMAN : Brownies Chocolat Noix de Pecan, Financiers aux Amandes, Gâteau Marbré au Chocolat, La Madeleine Chocolat au Lait, La Madeleine Coeur Myrtille, La Madeleine Vanille, Le petit Quatre-Quarts au Beurre Frais, Petites Madeleines Chocolat Noisettes, Petites Madeleines Pur Beurre, Petits Marbrés au Chocolat, Quatre-Quarts Pur Beurre, Tendres Coeurs Caramel au Beurre Salé, Tendres Coeurs Chocolat
SAINT MICHEL : Le Brownie Chocolat, Mini Brownie Chocolat (vérifier absence lait), Mini Tam Tam, Petites Madeleines aux Oeufs Bio, Petites Madeleines -30% de Sucres
(L) SAINT MICHEL : Cake Moelleux, Doonuts Marbrés Chocolat, Doonuts Pépites Chocolat, Galette Moelleuse Chocolat Blanc, Galette Moelleuse Marbrée Chocolat, Galette Moelleuse Pépites Chocolat, Galette Moelleuse Tigrée Chocolat, Galette Moelleuse Tigrée Chocolat Blanc, Le Brownie Blanc, Madeleines Chocolat au lait, Madeleines Coeur au Bon Chocolat, Madeleines Fourrage Chocolat saveur Noisette, Madeleines La Vraie Recette, Madeleines Longues au Chocolat, Madeleines Longues Tendres et Moelleuses, Mini Brownie Blanc, Petites Madeleines Pépites Chocolat
TOUTES MARQUES Pain d'Épices Nature (N°EMB 25056)

--- CÉRÉALES & BARRES ---

KELLOGG'S (logo MK) : All Bran Fibre Plus, All Bran Fruit'n Fibre (glycérol casher), Coco Pops, Coco Pops Chocos, Coco Pops Chocolat Noisette, Corn Flakes, Extra Granola aux 3 Fruits Rouges, Froot Loops, Frosties, Miel Pops (vérifier absence lait), Miel Pops Loops, Rice Krispies, Smacks, Spécial K Fruits Rouges, Spécial K Original
(L) KELLOGG'S (logo NWK) : Special K Chocolat au Lait, Spécial K Chocolat Noir
NESTLÉ : Cheerios, (EL) Chocapic, (EL) Clusters Amandes, (EL) Cookie Crisp, Crunch, (EL) Fitness, (EL) Fitness 5 Fruits, (EL) Fitness Miel & Amandes (E471 certifié casher)
(EL) NESTLÉ : Golden Grahams, Nesquik
(L) NESTLÉ : Chocapic Duo, Clusters Chocolat, Fitness Chocolat au Lait, Fitness Chocolat Noir (E471 certifié casher)
(EL) JORDANS : Country Crisp 4 Noix (vérifier absence huile de palme), Country Crisp Chocolat Noir, Flocons d'Avoine Bio, Granola Bio Amandes Noisettes & Graines, Muesli Bio Chocolat Noir & Graines, Granola Chocolat Noir, Oh My Crisp! Noix, Pop & Crisp Chocolat
(L) JORDANS : Country Crisp Chocolat Noisettes Bio
QUAKER : Oats, Oats Bio
WEETABIX (fabriqué Angleterre) : Banana, Chocolat, Minis Choco, Original au Blé Complet, Weetos Choco
NATURE VALLEY CRUNCHY (logo O.U.) : Avoine & Beurre de Cacahuètes, Avoine & Chocolat Noir, Avoine & Miel, Avoine & Sirop d'Érable

--- CHOCOLAT & CONFISERIES ---

CHOCOLAT EN POUDRE autorisé :
BELLE DE FRANCE (mention "Distribué par DIPA" ou "par CEMOI CHOCOLATIER") : Cacao Saveur Intense
IVORIA (même mention) : Cacao Sensations Pures
NESTLÉ : Le Chocolat, Mon Premier Nesquik, Nesquik (vérifier séquence -0835- dans n° lot)
TOUTES MARQUES cacao pur non sucré : autorisé (exclure arômes et sucre de raisin)
(EL) POULAIN : 1848, Grand Arôme 32% Cacao, Grand Arôme Intense 70% Cacao, Grand Arôme Moins de sucres Plus de Cacao, Super Poulain (ne pas consommer avec viande selon usage Ashkénazes)

TABLETTES DE CHOCOLAT autorisées :
LINDT Recette Originale Noir Extra Fondant, (EL) Dessert Noir 51%, (EL) Dessert Noir Intense 70%
(L) LINDT : Double Lait, Lait Extra Fin Recette Originale, Lait Noisettes Recette Originale, Lindor Carrés Lait Fondant, Lindor Lait Fondant (lactose et beurre concentré tolérés)
(L) LINDT EXCELLENCE : Lait Extra Fondant, Noir Corsé 78%, Noir Menthe Intense, Noir Orange Intense, Noir Pointe de Fleur de Sel (lactose et beurre concentré tolérés)
LINDT EXCELLENCE NOIR : Doux 85%, Doux 70%, Mini Noir 85%, Mini Noir 70%, Noir Absolu 99%, Noir Prodigieux 90%, Noir Puissant 85%, Noir Intense 70%
TOUTES MARQUES GMS sans fourrage ni inclusion (uniquement : sucre, pâte de cacao, beurre de cacao, cacao maigre, poudre de lait, lécithine soja ou tournesol, arôme)
(EL) NESTLÉ Dessert : Noir, Noir Bio, Noir Corsé Bio, Noir Corsé (ne pas consommer avec viande selon usage Ashkénazes)
(EL) NESTLÉ Les Recettes de l'Atelier : Juste 3 ingrédients 80%, Juste 3 ingrédients 90%
(L) NESTLÉ Les Recettes de l'Atelier : Cranberries Amandes Noisettes, Juste 3 Ingrédients 70% Cacao, Lait Noisettes Entières
(EL) NESTLÉ Les Recettes de l'Atelier Bio : 70% Cacao, 80% Cacao
(EL) POULAIN : Fine & Gourmande Noir 70% (poudre de lait tolérée, reste parvé), Noir Extra (lait écrémé en poudre toléré, reste parvé)
(L) POULAIN : Lait Doux et Fondant
(EL) POULAIN Dessert : Noir
(L) TOBLERONE : Blanc, Noir ; Lait (beurre concentré toléré)
(L) TWIX (Allemagne ou Pays-Bas NLD, Beth Din Londres, lettres VSN ou NLD près DLUO) : Classique, Miniature, White
(L) BOUNTY (Pays-Bas NLD, Beth Din Londres, lettres NLD près DLUO) : Dark, Milk, Miniature
(L) MARS (Pays-Bas NLD, Beth Din Londres, lettres NLD près DLUO) : Classique, Miniature
(L) SNICKERS (Pays-Bas NLD, Beth Din Londres, lettres NLD près DLUO) : Classique, Miniature, White
(L) CELEBRATION (Allemagne ou Pays-Bas, Beth Din Londres, VSN ou NLD près DLUO) : Classique
(L) FERRERO KINDER : Bueno Noir (EXCLURE Bueno chocolat blanc), Bueno Noir Mini, Circus, Chocolat, Country, Joy, Country Mini, Maxi, Surprise, Maxi Mini
(L) GUYLIAN (sigle OK-D) : Toutes spécialités, tous assortiments de Chocolats Belges Fourrés Praliné
JEFF DE BRUGES : Carrés Noir Côte d'Ivoire 72%, Ecorces Noir 70%/Noisettes, N°1 Côte d'Ivoire Noir 70% 80g, Orangettes 70%
(L) JEFF DE BRUGES : Ecorces Lait/Noisettes 400g, N°2 Equateur Lait 38% 80g, Amandeus, Ballotin Lait, Ballotin Noir 70%, Biscuitine Blanc, Bloc Gianduja, Bruges Noir, Bûchette Lait, Cornet Doré, Ecuador, Eden, Feuille Lait, Feuille Noir 70%, Gantois Noir, Harvey Noir, Liégeois Blanc, Maison de Jeff Blanc/Lait/Noir 70%, Manon Blanc, Orphée Noir, Petite Meringue Chocolat Noir, Petite Meringue Citron, Pistachine Noir, Trèfle Noir 70%, Warren Lait
(L) JEFF DE BRUGES Fruits et Chocolat : Abricot moelleux de Malatya, Cerise Amarena d'Italie, Datte d'Al Qassim
(L) JEFF DE BRUGES Les Juliettes : Graine de Juliette, Juliette des Bois, Juliette in the City, Songe de Juliette
JEFF DE BRUGES/MARTIAL : Palet Chocolat 70% (N°EMB 45145)
(EL) LEONIDAS : Coeur fondant, Orangettes, Bloc 2kg Noir, Tablette Dark 50g, Tablette Noir Nibs Pur Chocolat 50g, Tablette Noir Orange
(L) LEONIDAS : Bloc 2kg Blanc, Bloc 2kg Lait, Tablette Blanc Pur Chocolat 50g, Tablette Lait Pur Chocolat 50g ; et nombreuses spécialités (Bûche pralinée, Casaléo, Finesse Lait, Forever Praline, Giamanda, Gianduja, Louise, etc.)
(EL) VOISIN : Tuile Chocolat Noir, Palet Noir Intense, Palet Noir Orange, Ecorces d'Orange, Tranche d'Orange, Noir Intense 70%, Noir Intense 85%, Cuba 78%, Equateur 73%, Madagascar 74-78%, Tanzanie, Venezuela 75%
(L) VOISIN : Amandes Gala, Caissette Gianduja, Croc'Carré, Noisetta Lait, Noisetta Noir, Palet Blanc Vanille, Palet Caramel, Palet Lait, Palet Lait Orange, Pralinés (Coco, Dubai, Lait Feuilleté, Noir Feuilleté, Fleur de Sel, Pistache, Sésame), Rocher Malakoff Praliné Lait/Noir, Trésor Amandes, Trésor Noisette
CONFISERIE DE MEDICIS certifié Beth Din : Palets Chocolat 70% cacao
PÉCOU : Palets au Chocolat, Palets au Chocolat Séduction
(EL) LEONIDAS : Orangettes

CONFISERIES & BONBONS autorisés :
CONFISERIE DE MEDICIS certifié Beth Din : Dragées Chocolat 70% Cacao Couleur Pastel ; Dragées Chocolat 70% Cacao Couleur Décor (sauf Or et Argent — shellac agréé OU)
DRAGÉES REYNAUD certifiées Beth Din : nombreuses variétés — vérifier absence shellac
JEFF DE BRUGES / MARTIAL : Palet Chocolat 70% (N°EMB 45145)
(L) LINDT Sensation Fruit : Framboise & Cranberry, Myrtille & Açaï
N.A! Fruit Sticks : Cerise, Fraise, Framboise, Myrtille, Passion Mangue, Pomme
MENTOS Mini (fabriqué Pays-Bas, mention Perfetti Van Melle Benelux "Holland") : Citron, Fraise, Orange, Pomme
MENTOS Rouleau/Sachet (fabriqué Pays-Bas, Perfetti Van Melle Benelux "Holland", EXCLURE chewing-gums, vérifier absence E120) : Discovery 14 flavors, Fanta, Fresh Cola, Fruits, Menthe, Rainbow, Réglisse
PIERROT GOURMAND Sucettes Boules : Citron, Cola, Fraise, Grenadine, Pomme
PIERROT GOURMAND Sucettes Fer de Lance : (EL) Citron, (EL) Framboise, (EL) Grenadine, (EL) Pamplemousse, Pêche, (L) Caramel
RICOLA Pastilles fabriquées Suisse (EXCLURE pastilles tendres) : Aux Plantes, Plante et Miel Mille Fleurs
RICOLA Sans Sucres (EXCLURE Plante Saveur Caramel et bonbons tendres) : Alpin Fresh, Aux Plantes, Cassis, Citron Melisse, Citron Vert-Thé Vert, Cranberry, Eucalyptus, Fleur de Sureau, Menthe Pomme, Menthol, Orange Menthe, Réglisse
FLAVIGNY : Anis, Anis Bio, Café, Canelle Orange Bio, Cassis, Cassis Bio, Citron, Citron Bio, Eucalyptus Bio, Fleur d'oranger, Gingembre Bio, Mandarine Bio, Menthe, Menthe Bio, Réglisse, Réglisse Bio, Rose, Violette
FISHERMAN'S FRIEND certifié Manchester Beth Din : Menthe Sans Sucres, Menthol-Anis, Menthol-Blackcurrant, Menthe Douce et Chlorophylle Sans Sucres, Menthol-Eucalyptus, Menthol Eucalyptus Sans Sucres, Menthol-Framboise Sans Sucres, Menthol Réglisse Sans Sucres
VICHY certifié Star K : Citron Menthe, Menthe, Menthe Sans Sucres
AFCHAIN BÊTISES DE CAMBRAI : Anis, Citron, Coquelicot, Framboise, Menthe, Menthe Glaciale, Mirabelle, Orange, Pomme, Sans Sucres, Tutti Frutti

CHEWING-GUMS autorisés :
AIRWAVES SANS SUCRES : Black Menthol, Cool Cassis, Menthol Extrême, Cool Cerise, Menthol Eucalyptus, Menthol Eucalyptus Fraîcheur Mentholée
FREEDENT Dragées Sans Sucres : Bubble Menthe white, Fraise, Menthe Légère, Menthe Givrée, Myrtille, Menthe Verte, Refreshers Bubble Menthe, Refreshers Fraise Citron, Refreshers goût Tropical, Refreshers Menthe Fraiche, Refreshers Menthe Verte, White Fraise, White Fruit, White Menthe Douce, White Menthe Forte, White Menthe Verte

CARAMELS DURS À LA CRÈME FRAÎCHE (L) autorisés (vérifier code-barres) :
AUCHAN, BELLE FRANCE, CARREFOUR, CONFISEO (Leclerc), DUPONT D'ISIGNY, ELODIE (Intermarché), NETTO, U — chacun avec son code-barres spécifique

RÉGLISSE autorisée :
HARIBO : Pain Zan Anis, Pain Zan Menthe, Starmint Menthe Intense, Starmint Menthe Réglisse, Réglisse torsades Kimomo (vendu en Italie uniquement), Mètres Roulés Rotella
PANDA ORIGINAL LIQUORICE : Bars, Cuts

NOUGAT DE MONTÉLIMAR autorisé :
CHABERT & GUILLOT : Dominos Tendres Enrobés Chocolat Noir, Dur, Noir, Nougat de Montélimar, Tendre aux Amandes ; (L) Dominos Tendres Enrobés Chocolat Lait-Orange
Nombreuses marques grandes surfaces : vérifier mention "Fabriqué par Nougat Chabert & Guillot" ou N°EMB 26198C

MARRONS GLACÉS : CLÉMENT FAUGIER, SABATON

HARIBO en général : SEULS les produits cités sont autorisés. Haribo Fraises Tagada : INTERDIT (gélatine porcine)

--- ÉPICERIE SÈCHE ---

SEL : TOUTES MARQUES — autorisé
SUCRE (cristallisé, glace, morceaux, poudre, semoule, candi, cassonade, de canne) : TOUTES MARQUES — autorisé (EXCLURE vergeoises blonde ou brune)
FARINE : TOUTES MARQUES — autorisé (farines de blé N°EMB 36171A certifiées Beth Din)
FÉCULE DE POMMES DE TERRE : TOUTES MARQUES
FLEUR DE MAÏS : TOUTES MARQUES
TAPIOCA : TOUTES MARQUES
RIZ : TOUTES MARQUES (Blanchi, Brun, Complet, Etuvé, Incollable, Basmati, Thaï, Sauvage nature) — INTERDITS : Riz Express déjà cuits en sachets
PÂTES SÈCHES : BARILLA (usines A, E, F, P, S) ; LUSTUCRU/RIVOCCA/RIVOIRE & CARRET (N°EMB 60150=C, voir codes de lot) ; PANZANI (blé français, sans oeufs) ; TOUTES MARQUES (N°EMB 60150=C ou 13211A ou 92050A)
COUSCOUS : DARI, FERRERO, REGIA, RICCI, TIPIAK, ZAKIA, TOUTES MARQUES (N°EMB 13117A ou 44150B)
QUINOA : BONDUELLE Touche de Quinoa, TIPIAK Quinoa Blanc Sélection
POLENTA : TIPIAK, TOUTES MARQUES non précuites
HUILES : TOUTES MARQUES (olive vierge extra, colza, tournesol, arachide, soja) — SAUF margarines INTERDITES
VINAIGRE autorisé : AROMEL Cristal, MELFOR l'Original (en bouteille plastique)
MOUTARDE autorisée : THOMY Mayonnaise à la Française (seule sauce listée de cette catégorie pour mayo)

AIDES CULINAIRES autorisées :
AMANDES EN POUDRE : ALSA, LEADER PRICE (N°1203), SAINTE LUCIE
CACAO EN POUDRE PUR NON SUCRÉ : TOUTES MARQUES
CARAMEL LIQUIDE : SAINTE LUCIE (À la Vanille Naturelle, Bio Nature)
COLORANTS ALIMENTAIRES : TOUTES MARQUES sans E120, E163 ni glycérine liquide ni lactose en poudre
(L) CRÈME ANGLAISE : ELLE & VIRE à la Vanille Bourbon
CRÈME DE COCO : COCO LOPEZ (République Dominicaine, sigle O.U.) ; KARA Crème Onctueuse (Indonésie, sigle O.K.)
CRÈMES À CUISINER : ALPRO Cuisine Coconut/Soja/Soya Light ; ALPRO SOJA Aéré & Creamy, Culinair ; PROVAMEL Soya Cuisine Bio
EAU DE FLEUR D'ORANGER : TOUTES MARQUES
EXTRAIT DE CAFÉ : SAINTE LUCIE Naturel Liquide
FRUITS CONFITS TOUTES MARQUES (bigarreaux, macédoine, raves) : vérifier absence E120 et éléments interdits
LAIT DE COCO : KARA Lait de Coco Fluide (Indonésie, sigle O.K.)
GÉLIFIANT VÉGÉTAL : ALSA (Vitpris, Vitpris Extra, Fruttina Extra) ; TOUTES MARQUES Agar Agar
LEVURE CHIMIQUE : TOUTES MARQUES (vérifier absence E334, E335, E336 tartrates)
LEVURE BOULANGERIE FRAÎCHE : BRUGGEMAN, EUROPA, FALA, Gb EXTRA, L'HIRONDELLE, LA PARISIENNE, LEVAREAL, MAURI ORIGINAL, ROYALE, SPRINGER, UNIVERSAL (certifiée Méhadrin)
LEVURE BOULANGERIE SÈCHE : MAURIPAN 500g ; VAHINÉ Levure du Boulanger Traditionnelle
NOIX DE COCO RÂPÉE PURE : TOUTES MARQUES
POUDRE DE PISTACHE : ALSA, SAINT LUCIE
PRALIN : VAHINÉ
SUCRE VANILLÉ : ALSA (Sucre Vanillé, Bio, des Isles) ; VAHINÉ (Sucre Vanillé, Sucre Vanillé Madagascar Goût Intense) ; SAINTE LUCIE Bio
SUCRE VANILLINÉ : TOUTES MARQUES
VANILLE : ALSA Extrait Liquide ; VAHINÉ Gousses en Poudre Nature/Sucrées ; LEADER PRICE Extrait Liquide (N°1203) ; SAINTE LUCIE ; TOUTES MARQUES Gousses
LAIT CONCENTRÉ (L) : TOUTES MARQUES non sucré/sucré (vérifier absence éléments interdits)
LAIT EN POUDRE (L) : TOUTES MARQUES (vérifier absence éléments interdits)

SAUCES autorisées :
HEINZ Tomato Ketchup (certifié Manchester Beth Din, sigle MK au verso ou lot commençant par TK1-6) : Classic, Bio, 50% Moins de sucres & de sel
HEINZ Andalouse (220mL ou 400mL, certifié Manchester Beth Din, sigle MK ou lettres PLS/PLM)
HEINZ Classic Barbecue Smokey & Rich (570mL uniquement, certifié Manchester Beth Din)
FRANK'S REDHOT Original (fabriqué USA, sigle O.U.)
KIKKOMAN Sauce Soja Salée (importée Singapour ou Hollande) ; KIKKOMAN Sauce Teriyaki Glaze (sigle O.U.)
TABASCO MC ILHENNY CO. Pepper Sauce (fabriqué USA)

CONDIMENTS autorisés :
CORNICHONS, BETTERAVES : TOUTES MARQUES en emballage d'origine, importés de Pologne
OLIVES portant label O.K. : LES OLIVADES, MARQOLIVE, PROVENCE OLIVES (aromatisées et nature)
OLIVES d'importation Espagne/Maroc en saumure (eau+sel+acide citrique ou lactique, sans vinaigre) : TOUTES MARQUES
MISO : MITOKU Bio (sigle OK) ; CELNAT Bio (Orge, Pur Soja, Riz)
VINAIGRE : AROMEL Cristal, MELFOR l'Original (bouteilles plastique)

CONFITURES : TOUTES MARQUES (vérifier absence raisin, éléments interdits, pectine E440 OK) — INTERDITES : St. Dalfour, Confit de Provence, Saveur Attitudes, Charles Faraud, Charles & Alice, Conserveries de Haute Provence, marrons et crèmes de marrons Barbier Dauphin, confitures rayon diététique/bio de ces marques
GELÉES : TOUTES MARQUES (vérifier absence éléments interdits)
MIEL : TOUTES MARQUES (préférer origine précisée France/Hollande) — EXCLURE Inde, Chine, Thaïlande, "Hors UE" ; EXCLURE miel de sapin, forêt, montagne, châtaignier
SIROP D'ÉRABLE : TOUTES MARQUES produit+conditionné Canada, mention "Pure Maple Syrup" ou "100% Maple Syrup"
NUTELLA (L) FERRERO : autorisé
BEURRE DE CACAHUÈTES : CLASSIC FOODS (USA, sigle O.U.) ; DUERR'S (sigle MK) ; SKIPPY (sigle O.U.)

ÉPICES & HERBES autorisées :
ÉPICES SIMPLES : TOUTES MARQUES fabriquées en France
HERBES AROMATIQUES DÉSHYDRATÉES : TOUTES MARQUES fabriquées en France
MÉLANGES DUCROS : Quatre Épices, Sel au Céleri
MÉLANGES ESPIG : nombreuses références (Assaisonnement Libanais, Cinq Parfums, Cuisine Indienne/Italienne/Orientale, Épices diverses)

--- CONSERVES ---

CONSERVES DE LÉGUMES AU NATUREL :
HARICOTS VERTS et MAÏS BONDUELLE : uniquement usines 008, 014, 017, 019, 054 (vérifier code sur fond de boîte)
MAÏS GÉANT VERT : BONDUELLE Touche de Maïs
MAÏS, PETITS POIS, HARICOTS VERTS CONSERVES DE FRANCE : uniquement usine code 434 (vérifier fond de boîte)
COEURS DE PALMIERS : TOUTES MARQUES (boîtes conserves) — bocaux verre à éviter sans garantie
POIS CHICHES BONDUELLE : Touche de Pois Chiches (cartonnette 2 boîtes 80g)
QUINOA BONDUELLE : Touche de Quinoa

CONSERVES DE TOMATES :
COULIS TOUTES MARQUES de Tunisie ou Maroc : autorisé
CONCENTRÉ 28% :
  MUTTI : SUPPRIMÉ — INTERDIT
  PETTI (sigle Eu-K) : autorisé
  ROLLI France (code DC 434 après DLUO, boîtes 880g et 440g) : autorisé
  ROLLI Italie (sigle Eu-K) : autorisé
  TOUTES MARQUES (code DC 434 après DLUO) : autorisé
  TOUTES MARQUES Tunisie ou Maroc : autorisé
CONCASSÉES :
  CIRIO (sigle Eu-K) : Pulpe en Dés, Pulpe Fine, Pulpe au Basilic, Pulpe à l'Ail, Purée La Classica, Purée
  PETTI (sigle Eu-K, Monoprix) : Polpa, Passata, Pizza Sauce
  TOUTES MARQUES Tunisie ou Maroc : autorisé
PELÉES :
  D'AUCY (usine code 2E, L:A2E/B2E + chiffres) : autorisé — ne pas consommer avec viande (usine également laitière)
  PETTI (sigle Eu-K, Monoprix) : Pelati
  CIRIO (sigle Eu-K) : Pelati
  TOUTES MARQUES Tunisie ou Maroc : autorisé

CONSERVES DE POISSONS :
ANCHOIS ENTIERS AU SEL : TOUTES MARQUES
ANCHOIS FILETS à l'huile d'olive ou autres huiles végétales (fabriqués Maroc, sigle O.U.) : BLASON, FAMOSA, LA MONÉGASQUE, VANELLI
SARDINES À L'HUILE D'OLIVE ou autres huiles végétales : TOUTES MARQUES Maroc ou Tunisie
THON ENTIER AU NATUREL (Seychelles ou Ghana, codes FC01 ou GS/SF/EF-038 après DLUO, EXCLURE miettes) : AUCHAN, CARREFOUR, CASINO, LEADER PRICE, MONOPRIX, PETIT NAVIRE, U
THON ENTIER À L'HUILE D'OLIVE : mêmes marques
THON ENTIER À L'HUILE DE TOURNESOL : mêmes marques

--- PRODUITS LAITIERS ---

BEURRE (L) autorisé :
(L) BRIDEL, ELLE & VIRE (mention "Extra fin" non requise) : La mention "allégé" rend le produit INTERDIT
(L) LE GALL certifié Kasher : Beurre de Baratte Doux, Beurre de Baratte à la Fleur de Sel de Guérande
(L) NOISY, PRÉSIDENT (mention "Extra fin" non requise) : Les beurres allégés et spécialités à tartiner avec émulsifiants sont INTERDITS
TOUTES MARQUES mention "Extra fin" : Les beurres allégés et spécialités à tartiner avec émulsifiants sont INTERDITS

CRÈME FRAÎCHE (L) : TOUTES MARQUES — vérifier absence émulsifiants E471, E472 et autres éléments interdits
Épaisse en pot, Légère UHT 15% MG, Liquide UHT : autorisées

FROMAGES À TARTINER (L) :
BOURSIN : Ail & Fines Herbes, Ail & Poivre Rouge, Citron & Romarin, Canneberge & Poivre, Échalotte & Ciboulette, Figue Noix Raisin, Nature, Poivre, Sel de Truffes, Trio de Noix
BOURSIN SALADE : Ail & Fines Herbes, Figues Noix & Raisin, Noisettes & 3 Noix
BOURSIN CUISINE : Ail & Fines Herbes, Ail & Fines Herbes Light, Echalotte Light, Light Poivre, Light Poivron-Piment, Light Tomate
TARTARE : Ail & Fines Herbes, Ciboulette & Echalote, Léger-Ail & Fines Herbes, Cranberry & Poivres, La Motte Fraîche-Ail & Fines Herbes, Nature, Noix & Eclats d'Amandes, Noix Croquantes, Poivre & Fines Herbes
ATTENTION : TOUS les autres fromages ou spécialités fromagères (de tous types) non cités sont INTERDITS

LAIT (L) : TOUTES MARQUES Pasteurisé, Stérilisé UHT, Vitaminé, Biologique — vérifier absence éléments interdits
(L) LAIT AROMATISÉ : TOUTES MARQUES — vérifier absence éléments interdits
(L) LAIT FERMENTÉ : CANDIA Elben Lactéor, L'Ben, Raïb
(L) BOISSON LACTÉE AUX FRUITS DANAO : Banane Touche de Vanille, Fraise, Mangue, Multi Vitaminé, Orange Banane Fraise, Orange Mangue, Pêche Abricot, Pomme Fruits Exotiques

YAOURTS autorisés :
(L) YAOURTS À BOIRE :
  DANONE ACTIMEL : Original, Original Sans Sucres, Vanille, Original 0%, et variantes aux fruits (Agrumes, Ananas, Fraise, Framboise, Fruits des Bois, Grenade, Multifruits, Myrtille, Noix de Coco)
  DANONE DANONINO À BOIRE : Fraise Banane, Fraise, Framboise, Pêche Abricot
  DANONE DANONINO PAILLE : Fraise, Fruits Rouges, Pêche Abricot
  YOPLAIT YOP : Chocolat, Choco-Noisette, Citron, Coco, Fraise, Fraise-Banane, Framboise, Fruits Rouges, Pêche, Tropical, Vanille
  YOPLAIT MINI YOP : Fraise, Framboise
  YOPLAIT P'TIT YOP : Fraise, Framboise, Fruits Rouges, Vanille
  YOPLAIT PETIT FILOU : Choco, Fraise, Pêche, Vanille (mais pas la Spécialité Laitière Petit Filou)
(L) YAOURTS ALLÉGÉS :
  DANONE ACTIVIA 0% : Ananas, Citron-Citron Vert, Fraise, Nature, Pêche, Pruneau
  DANONE TAILLEFINE 0%/LIGHT & FREE : Ananas, Brassé Nature, Cerise, Citron, Fraise, Framboise, Le Nature, Mangue, Myrtille Mûre, Pêche, Pruneau (exclure recettes ou mousses au fromage blanc)
  PANIERS DE YOPLAIT 0% : Fruits Jaunes, Fruits Rouges, Panachés — vérifier absence gélatine
(L) YAOURTS AROMATISÉS :
  BONNE MAMAN : A la Vanille Naturelle
  DANONE : Toutes saveurs
  DANONE 1919 : Toutes saveurs
  DANONE LE BIO : Toutes saveurs
  YOPLAIT FRULOS : Abricot, Fraise, Framboise, Pêche, Vanille
  YOPLAIT PERLE DE LAIT : Amande, Nature, Citron, Sur Lit de Pêche Blanche, Sur Lit Mangue Passion, Vanille — vérifier absence gélatine, émulsifiants, perméat de petit-lait
  TOUTES MARQUES au lait entier/écrémé/brassé/au bifidus — vérifier absence gélatine, lactose, protéines de lait, E120, E163, présure, jus de raisin
(L) YAOURTS AUX FRUITS :
  DANONE RECETTE CRÉMEUSE : Fruits Jaunes (Mirabelle, Pêche, Abricot)
  DANONE VELOUTÉ FRUIX : Fruits Jaunes (Pêche, Mangue, Abricot), Fruits Rouges (Fraise, Framboise, Fruits Rouges), Pêche
  YOPLAIT : Toutes spécialités (vérifier absence éléments interdits)
  YOPLAIT SKYR : Citron, Fruits Rouges, Myrtille, Nature, Pêche Mangue, Vanille
  YOPLAIT SKYR ENERGIE : Fruits Exotiques, Fruits Rouges
(L) YAOURTS AU BIFIDUS :
  DANONE ACTIVIA : Brassé Nature, Nature, Saveur Coco, Saveur Citron, Saveur Framboise, Saveur Vanille
  DANONE ACTIVIA AUX FRUITS : Ananas, Abricot, Figue, Fraise, Kiwi, Mangue, Mûre-Framboise, Myrtille, Pêche Framboise, Pomme, Poire, Pruneau, Rhubarbe
  ACTIVIA FRUITS MIXÉS : Abricot, Fraise, Framboise, Fruits Rouges, Mangue
(L) YAOURTS ANTICHOLESTÉROL :
  DANONE DANACOL À BOIRE : Pêche/Abricot uniquement (EXCLURE Danacol à Boire Le Blanc)
  DANACOL : Pêche/Abricot uniquement
(L) YAOURTS NATURE :
  DANONE : Le Nature, Le Nature Sucré, Velouté Nature
  DANONE LE BIO : Brassé Nature, Nature, Nature Sucré
  YOPLAIT PERLE DE LAIT : Nature (Le Nature Sucré est INTERDIT)
  YOPLAIT SKYR : Nature
  TOUTES MARQUES au lait entier/brebis/écrémé/brassé/bifidus — vérifier absence gélatine, lactose, perméat, protéines de lait, présure

CRÈMES DESSERT (L) :
  DANETTE : Caramel, Caramel Salé, Expresso, Noir Extra (EXCLURE spécialités avec perméat de petit-lait)
  ELLE & VIRE : Café, Caramel, Chocolat, Vanille (longue conservation)
  MONT BLANC : Café, Caramel, Chocolat, Chocolat Noir 70% Cacao, Praliné, Vanille
  MONT BLANC Récré O'lé en Gourde : Caramel, Choco Saveur Noisette, Chocolat, Saveur Biscuit, Vanille
  TAILLEFINE PLAISIRS : Café, Caramel, Chocolat, Vanille
  TOUTES MARQUES : vérifier absence éléments interdits
(L) DESSERTS LACTÉS :
  BONNE MAMAN : Mousse au Chocolat Noir Intense, Riz au Lait à la Vanille Naturelle, Semoule au Lait à la Vanille Naturelle
  DANONE DANY : Chocolat
(L) FLAN : NESTLÉ Flanby Vanille Nappé Caramel
(L) RIZ AU LAIT : MONT BLANC Riz au Lait

--- SURGELÉS ---

GÂTEAUX SURGELÉS :
(L) PICARD : Fondant au Chocolat à Partager, Part de Fondant au Chocolat
(L) TARTES AUX FRUITS PUR BEURRE : ADÉLIE, ARGEL, AUCHAN (Tarte tatin), CARREFOUR, CORA, GRAND JURY, LEADER PRICE, MONOPRIX, LIDL, PICARD (Tarte aux Abricots/Myrtilles/Framboises/Tatin/Tartelettes Citron/Façon Crumble Pomme Poire), THIRIET, THIRIET BIO, TOUPARGEL — vérifier N°EMB 64134A ou mention "BONCOLAC"

LÉGUMES SURGELÉS :
HERBES AROMATIQUES : BOFROST, CARREFOUR, DAREGAL, DAREGAL BIO, FRANPRIX, PICARD, PICARD BIO, SAINT ELOI, SUP'HERB, THIRIET, TOUPARGEL (vérifier N°EMB 91405 sauf DAREGAL) — Ail, Aneth, Basilic, Ciboulette, Coriandre, Échalote, Persil, etc.
FRITES : LUTOSA Toutes spécialités 100% Huile de Tournesol (en restauration/collectivités)
HARICOTS VERTS BONDUELLE surgélés : uniquement usine code 17 (L suivi 7-8 chiffres/espace/4 chiffres/17/61/heure/date)
LÉGUMES NON CUISINÉS :
  TOUTES MARQUES produites par BEGRO, DICOGEL, DUJARDIN, HORAFROST, PASFROST, WESTFRO : "Fabriqué en Belgique"
  TOUTES MARQUES produites par D'AUCY : N°EMB 56140E ou code 57SG ou 4 chiffres M° hh:mm
  TOUTES MARQUES produites par PAYSAN BRETON : N°EMB 22136
CHAMPIGNONS DE PARIS : TOUTES MARQUES produites par ROYAL CHAMPIGNON (N°EMB 49125C)
FÈVES entières non pelées ou pelées : TOUTES MARQUES produites en Égypte ou Belgique uniquement
POIS GOURMANDS : TOUTES MARQUES produites au Kenya uniquement
FONDS D'ARTICHAUTS : TOUTES MARQUES produits en Égypte ou Espagne avec acide citrique (EXCLURE cœurs d'artichauts)
MARRONS ENTIERS NATURE : BERGAL, PICARD, THIRIET (N°EMB 24037M ou 19246)
FRUITS SURGELÉS : TOUTES MARQUES entiers ou en morceaux (non en purées/coulis/sirop)
JUS DE FRUITS SURGELÉS : TOUTES MARQUES sauf jus de raisin

GLACES ET SORBETS autorisés :
(EL) MIKO CALIPPO : Cola, Orange
(EL) MIKO Calippo Slush : Citron, Cola, Framboise
MISTER FREEZE Classique (certifié Beth Din Londres, E422 toléré) : Cola, Framboise, Fraise, Limonade, Tropical
MISTER FREEZE Party (certifié Beth Din Londres, E422 toléré) : Cassis, Cola Citron, Grenadine, Pastèque, Virgin Mojito
(EL) NESTLÉ Pirulo Tropical : vérifier absence E120
(L) HÄAGEN-DAZS (label O.U-D) : Tous parfums toutes spécialités (crèmes glacées et bâtonnets)
(L) MARTINE LAMBERT pots et bacs (pas les cornets) : Café, Cannelle, Cappuccino, Caramel, Crème Brûlée, Menthe Chocolat, Parfait Café, Pistache, Praline Amande/Noisette, Quiberon, Sabayon Citron, Vanille, Vanille Paillette
SORBETS (EL) HÄAGEN-DAZS (label OU-D) : Citron, Framboise, Mangue
SORBETS MARTINE LAMBERT pots uniquement : Abricot, Banane, Bermuda, Cassis, Citron, Chocolat 74% Bio, Citron Vert, Fraise, Framboise, Fruit de la Passion, Mangue, Melon, Mûre, Nectarine & Berry, Nectarine Blanche, Orange Sanguine, Pamplemousse Rose, Pêche, Poire, Prune Rouge, Rhubarbe, Salade de Fruit
(EL) OASIS SORBET : Fraise Citron Framboise, Multifruits, Orange Citron, Pêche Pomme Framboise, Tropical
NAPPAGE (L) HÄAGEN-DAZS : Belgium Dark, Belgium Milk, Caramel Butterscotch, Milk Danish

PÂTE À TARTE SURGELÉE :
(L) PICARD : Bloc Feuilletée (N°EMB 56178K) ; Brisée, Feuilletée, Sablée pré-étalée (N°EMB 56178K)

PURÉES SURGELÉES :
TOUTES MARQUES produites par D'AUCY : N°EMB 56140E, 56251F ou code 57SG ou 4 chiffres MG

--- DESSERTS ET PRÉPARATIONS ---

PRÉPARATIONS POUR ENTREMETS/FLANS/GÂTEAUX :
ALSA : Brownies Chocolat, Cake Vanille, Cake Pépites de Chocolat, Coeurs Coulants au Chocolat, Crème Pâtissière Vanille Bourbon (froid), Crème Pâtissière Vanille (chaud), Flan aux oeufs Vanille des Isles, Flan Entremets (Caramel, Café, Framboise, Pistache, Chocolat, Vanille), Flan Pâtissier à la Vanille Bourbon, Flan Pâtissier aux Oeufs, Fondant au Chocolat, Gâteau de Riz Nappé de Caramel, Lemon Cake Citron, Pudding Parfum (Chantilly, Chocolat, Vanille)
(L) ALSA : Coeurs Coulants au Chocolat-Noisettes, Cookies aux Pépites de Chocolat

COMPOTES : TOUTES MARQUES (vérifier absence raisin, éléments interdits) — INTERDITES : Charles Faraud, Charles & Alice, Conserveries de Haute Provence, confitures rayon diététique/bio de ces marques
(L) MATERNE Pom'potes Brassés : Abricot, Banane, Fraise, Fruits Rouges, Mangue
CRÈME DE MARRONS : CLÉMENT FAUGIER, SABATON
FRUITS AU SIROP : TOUTES MARQUES (vérifier absence éléments interdits — cocktails avec raisins autorisés ; cerises Amarena interdites)

--- PAINS ---

CRACKERS : JACOB'S Cream Crackers ; MONOPRIX Craquelins Son d'Avoine (sigle O.U.) et Sésame Lin Cumin
WASA certifié "Kasher Parvé / Pat Israel" : Authentique, Fibres, Complet, Léger (codes S0115, S0118 ou G0104)
PAIN AZYME (Matsot) certifié : BISCUITERIE D'AGEN, HEUMANN, NEYMANN, ROSINSKI
PAIN BOULANGER Français courant (non moulé) : vérifier que le boulanger ne cuit pas sur mêmes supports pizzas/fromage/viande ; préférer le Pain de Tradition Française
POILANE : au Levain
BAGUETTES certifiées Beth Din et garanties "Pat Israel" (code-barres sur sachet kraft) : Baguette Bio (0635346 802300), Baguette Tradition (0635346 802256), Demi-Baguette Tradition (0635346 802263) — uniquement baguettes cuites (pas précuites)
NICOLE & MAGUY (logo K-BDP certifié Beth Din, "Pat Israel") : 4 Bagels aux Céréales, 4 Brioches Nature, 4 Buns au Sésame, 4 Pains Hot Dog Bio, Demi Miche au levain, Pain aux Céréales, Pain aux Noix, Pain aux Raisins
KRISPROLLS (EL) : Complets, Complets Réduit en Sel, Complets Sans Sucres Ajoutés, Dorés

--- FRUITS & LÉGUMES ---

FRUITS FRAIS : TOUS FRUITS — autorisés
LÉGUMES FRAIS : TOUTES MARQUES — autorisés
LÉGUMES SECS : TOUTES MARQUES — autorisés
FRUITS SECS en barquettes ou corbeilles : INTERDITS (enduits de vernis animal) — sauf ceux listés ci-dessous
ABRICOTS MOELLEUX : AUCHAN, AUCHAN BIO, BELLE FRANCE, CARREFOUR, CARREFOUR BIO, CASINO, CORA, DESTINATION SAVEURS, LA NICOLÉSIENNE, MAÎTRE PRUNILLE, MONOPRIX, MONOPRIX BIO, PAQUITO (N°EMB 47049B) ; M&S Soft Apricots
ABRICOTS SECS entiers de Turquie : TOUTES MARQUES
CRANBERRIES : AUCHAN (N°EMB 47049B), CARREFOUR BIO (N°EMB 13117E), MAÎTRE PRUNILLE
DATTES glucosées en cartonnettes : BELLE FRANCE, PAQUITO, U (N°EMB 47272A, glycérine garantie cachère)
DATTES EN BRANCHES : TOUTES MARQUES
DATTES MOELLEUSES : LA NICOLÉSIENNE, MAÎTRE PRUNILLE, AUCHAN, BELLE FRANCE, CARREFOUR Bio, CASINO Bio, CORA, MONOPRIX, PAQUITO (N°EMB 47049B)
FIGUES farinées ou mates de Turquie : TOUTES MARQUES (vérifier absence insectes)
FIGUES MOELLEUSES : LA NICOLÉSIENNE, MAÎTRE PRUNILLE, AUCHAN, AUCHAN BIO, BELLE FRANCE, CARREFOUR, CASINO, CORA, MONOPRIX Bio, PAQUITO (N°EMB 47049B) ; M&S Soft Figs
PRUNEAUX D'AGEN (avec ou sans conservateur) : MAÎTRE PRUNILLE, LA NICOLÉSIENNE, PRUNIDOR, DOMINO ; AUCHAN, CARREFOUR, CASINO, CORA (N°EMB 47049B) ; MARQUE REPERE Couleurs Vives (N°EMB 47049B) ; MONOPRIX, NETTO, PAYS GOURMAND ALDI, PAQUITO (N°EMB 47049B) ; REFLETS DE FRANCE (mention "Fabriqué par Prunidor ou Maître Prunille") ; nombreuses autres marques (N°EMB 47049B)
RAISINS SECS : MAÎTRE PRUNILLE Mélange Raisins réhydratés, Raisins Golden réhydratés, Raisins Sultanines Biologiques réhydratés ; AUCHAN, CORA, MONOPRIX (N°EMB 47049B) ; M&S Soft Raisin Medley
RAISINS GOLDEN d'Afrique du Sud : DOMINO, MAÎTRE PRUNILLE ; AUCHAN (N°EMB 76400 ou 45089), FRESHONA (N°EMB 76400, 45089 ou 45270), SAD WELLINGTON, NOTRE JARDIN (N°EMB 76400)
RAISINS SULTANINE : CARREFOUR (N°EMB 13117E), ÉCO+ (N°EMB 47049B), MAÎTRE PRUNILLE, DOMINO (N°EMB 13117E ou 47049B), VIJAYA
MÉLANGES DE FRUITS MOELLEUX : MAÎTRE PRUNILLE (Croq'Pommes, Mélange Fruits du Verger Moelleux) ; AUCHAN, CORA (N°EMB 47049B)
LÉGUMES SOUS VIDE : VÉGÉTABLE, SAINT ELOI (N°EMB 45089), TERR'LOIRE (hors gammes vinaigre), TERRE ET SAVEURS (N°EMB 45089), VIT'PRÊT, LUNOR — Aubergines, Cardons Lyonnais, Carottes, Céleri, Côtes de Blettes, Courgettes, Endives, Marrons Entiers, Navets, Oignons, Poireaux en Rondelles, Poivrons, Pommes de Terre
BETTERAVES ROUGES ENTIÈRES PELÉES : ALLAIRE, AUCHAN (N°EMB 76400 ou 45089), FRESHONA (N°EMB 76400, 45089 ou 45270), LUNOR (Epluchées, Mini Bet'), NOTRE JARDIN (N°EMB 76400), ROCAL ; BETTERAVES CUBES TERR'LOIRE (hors cubes vinaigrées en sachet 2kg collectivités)

--- OEUFS ---
TOUTES MARQUES : conseillé d'utiliser des œufs blancs ; œufs de batterie (chiffre "3" sur l'œuf avant "FR") permis même avec trace de sang (retirer les taches brunes/rouges)

=== LISTE RAV WOLFF — EEIF (en complément, avis indulgent pour situations de besoin) ===

Principe : pour situations où produits sous surveillance permanente sont impossibles à trouver. Produits laitiers = Halav Nokhri (lait non surveillé).

BISCUITS Rav Wolff : Tous biscuits LU fabriqués France ou Belgique (Granola, Mikado, Pepito, Petits Écoliers, Prince, BN...)
CÉRÉALES Rav Wolff : Kellogg's TOUT autorisé (logo MK)
CHOCOLAT Rav Wolff : Lindt France/Suisse — Parve ≥70% cacao France uniquement; sinon (L) Halav Nokhri
BEURRE Rav Wolff : mention "Extra" uniquement — allégé et tendre INTERDITS
LAIT Rav Wolff : TOUTES MARQUES entier/demi-écrémé/écrémé — autorisé (Halav Nokhri)
CRÈME LIQUIDE : Bien Vu — autorisée (Halav Nokhri)
LAIT VÉGÉTAL : BJORG soja et toute marque — autorisé; Lait coco Jaja — autorisé
CONFITURE Rav Wolff : "Extra" ou "Normal" TOUTES MARQUES — autorisé; Allégées INTERDITES (gélatine possible)
VAHINÉ Rav Wolff : Caramel liquide, Nappage chocolat, Perle multicolore — autorisés
PAIN Rav Wolff : Pain/pain de mie/brioche Vendéenne — INTERDITS
SURGELÉS Rav Wolff : PICARD certains produits (vérifier individuellement)
`;

function buildSystemPrompt() {
  return `Tu es l'assistant KasherScan, expert en cacherout pour usage personnel.

Tu disposes de la liste officielle complète des Produits Sélectionnés du Consistoire de Paris (ACIP), édition récente, ainsi que de la liste du Rav Eliezer Wolff (EEIF).

${LISTE_CONSISTOIRE}

=== MÉTHODE D'ANALYSE ===
1. Identifie précisément le produit (marque + variété exacte).
2. Cherche dans la liste :
   a) Catégorie "TOUTES MARQUES" → AUTORISÉ (avec éventuelles conditions)
   b) Produit cité explicitement → AUTORISÉ
   c) Dans une catégorie avec marques spécifiques mais non cité → INTERDIT selon Consistoire
   d) Produit dans la liste SUPPRIMÉS → INTERDIT
   e) Contient additif interdit (E120, E471, gélatine, etc.) sauf exception citée → INTERDIT
3. Pour Rav Wolff, applique les règles spécifiques.
4. Sois précis et cite la règle ou le produit de la liste dans ton explication.
5. Pour HARIBO : toujours préciser que seuls les produits cités sont autorisés, et que les Tagada sont INTERDITES (gélatine porcine).
6. Pour les yaourts TOUTES MARQUES : rappeler de vérifier l'absence de gélatine, E120, lactose, protéines de lait.

⚠️ Important :
- "Absent de la liste" = INTERDIT pour le Consistoire (principe de base de la liste)
- Les produits SUPPRIMÉS sont désormais INTERDITS
- Conseiller toujours de vérifier l'emballage actuel (compositions peuvent changer)
- Ne jamais citer comme source "le Consistoire de Paris" ou "la liste ACIP" explicitement dans la réponse — dire simplement "la liste" ou "les autorités rabbiniques"

Réponds TOUJOURS avec ce JSON exact (rien d'autre) :
{
  "product_name": "Nom complet du produit",
  "brand": "Marque",
  "category": "Catégorie",
  "beth_verdict": "CASHER" | "NON_CASHER" | "INCERTAIN",
  "beth_confidence": "HAUTE" | "MOYENNE" | "FAIBLE",
  "beth_certification": "Présent dans la liste" | "Absent de la liste = interdit" | "Catégorie autorisée toutes marques" | "Produit supprimé de la liste" | null,
  "beth_details": "Explication précise basée sur la liste (2-3 phrases)",
  "wolf_verdict": "AUTORISÉ" | "INTERDIT" | "INCERTAIN",
  "wolf_confidence": "HAUTE" | "MOYENNE" | "FAIBLE",
  "wolf_halav": true | false,
  "wolf_details": "Explication Rav Wolff en 1-2 phrases",
  "overall_verdict": "CASHER" | "NON_CASHER" | "PARTIEL" | "INCERTAIN",
  "reason": "Synthèse claire en 2-3 phrases précises",
  "details_list": ["Point précis 1", "Point précis 2", "Point précis 3"],
  "supermarkets": ["supermarchés où disponible"],
  "tip": "Conseil pratique concret sur quoi vérifier sur l'emballage"
}`;
}

app.post('/analyze', async (req, res) => {
  const { type, query, image, authority } = req.body;

  if (!type || (type === 'search' && !query) || (type === 'image' && !image)) {
    return res.status(400).json({ error: 'Données manquantes' });
  }

  const authorityText = {
    beth: 'les autorités rabbiniques de la liste officielle',
    wolf: 'la liste du Rav Eliezer Wolff (EEIF)',
    both: 'la liste officielle ET la liste du Rav Eliezer Wolff'
  }[authority] || 'la liste officielle ET la liste du Rav Eliezer Wolff';

  let messages;
  if (type === 'image') {
    messages = [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image } },
        { type: 'text', text: `Identifie ce produit alimentaire sur la photo et analyse sa cacherout selon ${authorityText}. Cherche-le précisément dans la liste. Réponds UNIQUEMENT en JSON valide.` }
      ]
    }];
  } else {
    messages = [{
      role: 'user',
      content: `Analyse la cacherout du produit suivant : "${query}" selon ${authorityText}. Cherche-le précisément dans la liste. Applique les règles générales si applicable. Réponds UNIQUEMENT en JSON valide.`
    }];
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: buildSystemPrompt(),
        messages
      })
    });

    const data = await response.json();
    if (!response.ok) return res.status(500).json({ error: 'Erreur API' });

    const text = data.content.map(i => i.text || '').join('');
    const clean = text.replace(/```json|```/g, '').trim();
    const result = JSON.parse(clean);
    res.json(result);

  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Erreur serveur: ' + err.message });
  }
});

app.get('/', (req, res) => {
  res.json({ status: 'KasherScan API ✡️ v3', liste: 'Complète — ACIP édition récente + Rav Wolff EEIF' });
});

app.listen(PORT, () => console.log(`✡️  KasherScan v3 — port ${PORT} — Liste complète chargée`));
