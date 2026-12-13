/**
 * Bronvermelding voor geluiden van derden.
 *
 * CC-BY verplicht naamsvermelding; deze lijst is de plek waar SoundScout
 * daaraan voldoet. De colofonsectie op /over rendert hem.
 *
 * Bijwerken: de per-thema `BRONNEN.md` in `src/data/themes/{themeId}/` is de
 * werkbron tijdens het maken van een thema. Wat daar staat en publiek gaat,
 * hoort hier ook te staan — anders staat een CC-BY-geluid live zonder
 * naamsvermelding.
 */

export interface SoundCredit {
  /** Naam van het geluid zoals de maker het publiceerde */
  title: string;
  /** Makersnaam op Freesound */
  author: string;
  /** Korte licentienaam, bijv. 'CC BY 4.0' */
  license: string;
  /** Link naar de licentietekst */
  licenseUrl: string;
  /** Link naar het originele geluid */
  sourceUrl: string;
}

export interface ThemeCredits {
  /** themeId zoals in src/data/themes/ */
  themeId: string;
  /** i18n-sleutel voor de themanaam */
  nameKey: string;
  sounds: SoundCredit[];
}

const CC_BY_4 = { license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' };
const CC_BY_3 = { license: 'CC BY 3.0', licenseUrl: 'http://creativecommons.org/licenses/by/3.0/' };
const CC0 = { license: 'CC0 1.0', licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/' };

/** Thema Piraten — geluiden van Freesound (bron: docs/themes/piraten-BRONNEN.md) */
const PIRATEN_SOUNDS: SoundCredit[] = [
  { title: 'Bedroom wooden door close', author: 'MattRuthSound', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/MattRuthSound/sounds/381964/' },
  { title: 'Dice Set A', author: 'Phorgador', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Phorgador/sounds/678196/' },
  { title: 'Tin Whistle, Flutter, A', author: 'InspectorJ', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/InspectorJ/sounds/410406/' },
  { title: 'Plasticwaterjug BigBelly', author: 'DylanSmithSound', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/DylanSmithSound/sounds/547335/' },
  { title: 'bell3', author: 'juskiddink', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/juskiddink/sounds/59536/' },
  { title: 'wave sand beach 022', author: 'klankbeeld', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/klankbeeld/sounds/627803/' },
  { title: 'Creaking Metal Wire of Wooden Gate', author: 'qubodup', ...CC0, sourceUrl: 'https://freesound.org/people/qubodup/sounds/861827/' },
  { title: 'Boards Fall 1', author: 'AleXZavesa', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/AleXZavesa/sounds/853901/' },
  { title: 'seagull-toy-raw', author: 'freesound61476', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/freesound61476/sounds/62159/' },
  { title: 'Two Bells, Ship Time', author: 'Benboncan', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Benboncan/sounds/77699/' },
  { title: 'Hits on wood', author: 'Aiwha', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Aiwha/sounds/190027/' },
  { title: 'Sound of crickets at night', author: 'joanaseabra', ...CC0, sourceUrl: 'https://freesound.org/people/joanaseabra/sounds/424871/' },
  { title: 'woodland_kingfisher', author: 'soundbytez', ...CC_BY_3, sourceUrl: 'https://freesound.org/people/soundbytez/sounds/114450/' },
  { title: 'little waterfall', author: 'HelenaMRose', ...CC_BY_3, sourceUrl: 'https://freesound.org/people/HelenaMRose/sounds/515891/' },
  { title: 'Big Water Splash', author: 'qubodup', ...CC0, sourceUrl: 'https://freesound.org/people/qubodup/sounds/442773/' },
  { title: 'Cannon shot', author: 'SamsterBirdies', ...CC0, sourceUrl: 'https://freesound.org/people/SamsterBirdies/sounds/467883/' },
  { title: 'Ball bearing click 2', author: 'mattgirling', ...CC_BY_3, sourceUrl: 'https://freesound.org/people/mattgirling/sounds/493537/' },
  { title: 'Wind howling', author: 'paf60', ...CC0, sourceUrl: 'https://freesound.org/people/paf60/sounds/767148/' },
  { title: 'flag_flap_2', author: 'RichieMcMullen', ...CC0, sourceUrl: 'https://freesound.org/people/RichieMcMullen/sounds/386797/' },
  { title: 'Rattling Bones', author: 'spookymodem', ...CC0, sourceUrl: 'https://freesound.org/people/spookymodem/sounds/202102/' },
  { title: 'Dripping Water', author: 'spookymodem', ...CC0, sourceUrl: 'https://freesound.org/people/spookymodem/sounds/249806/' },
  { title: 'Gong-Cambodia', author: 'cdrk', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/cdrk/sounds/379865/' },
  { title: 'boiling bubbles 1', author: 'Jace', ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Jace/sounds/19841/' },
  { title: 'wind chimes - single 03', author: 'Anthousai', ...CC0, sourceUrl: 'https://freesound.org/people/Anthousai/sounds/398492/' },
];

/** Thema Sinterklaas — Freesound (bron: docs/themes/sinterklaas-BRONNEN.md) */
const SINTERKLAAS_SOUNDS: SoundCredit[] = [
  { title: "Steam Whistle", author: "Bidone", ...CC0, sourceUrl: 'https://freesound.org/people/Bidone/sounds/71778/' },
  { title: "Steam engine", author: "SamsterBirdies", ...CC0, sourceUrl: 'https://freesound.org/people/SamsterBirdies/sounds/558259/' },
  { title: "Water lapping on lake Pukaki,South Island,New Zealand", author: "laughatlantic", ...CC0, sourceUrl: 'https://freesound.org/people/laughatlantic/sounds/528067/' },
  { title: "Ship Bell Single Ring", author: "Sojan", ...CC0, sourceUrl: 'https://freesound.org/people/Sojan/sounds/353233/' },
  { title: "Children Cheering Inside School", author: "Moulaythami", ...CC0, sourceUrl: 'https://freesound.org/people/Moulaythami/sounds/640855/' },
  { title: "Big Water Splash", author: "qubodup", ...CC0, sourceUrl: 'https://freesound.org/people/qubodup/sounds/442773/' },
  { title: "SFX - Horse - Walk", author: "MrFizzywig", ...CC0, sourceUrl: 'https://freesound.org/people/MrFizzywig/sounds/581833/' },
  { title: "horse neigh shortened", author: "shadoWisp", ...CC0, sourceUrl: 'https://freesound.org/people/shadoWisp/sounds/269571/' },
  { title: "Wind", author: "egomassive", ...CC0, sourceUrl: 'https://freesound.org/people/egomassive/sounds/536776/' },
  { title: "Church Bell", author: "MVMTech", ...CC0, sourceUrl: 'https://freesound.org/people/MVMTech/sounds/569356/' },
  { title: "cat meow", author: "tuberatanka", ...CC0, sourceUrl: 'https://freesound.org/people/tuberatanka/sounds/110011/' },
  { title: "Paper Bag and Bottle Wrap Up FF390", author: "martinimeniscus", ...CC0, sourceUrl: 'https://freesound.org/people/martinimeniscus/sounds/199346/' },
  { title: "Ripping/unravelling packaging tape", author: "elle-trudgett", ...CC0, sourceUrl: 'https://freesound.org/people/elle-trudgett/sounds/151446/' },
  { title: "scissors cutting paper", author: "Kiyoshiakira", ...CC0, sourceUrl: 'https://freesound.org/people/Kiyoshiakira/sounds/436769/' },
  { title: "Animal Dog Bark 21", author: "abhisheky948", ...CC0, sourceUrl: 'https://freesound.org/people/abhisheky948/sounds/625496/' },
  { title: "Baking bread (SoundAction 052)", author: "alexarje", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/alexarje/sounds/721734/' },
  { title: "Nuts Drop Hazelnut", author: "EminYILDIRIM", ...CC0, sourceUrl: 'https://freesound.org/people/EminYILDIRIM/sounds/536089/' },
  { title: "Ringing bell - happy", author: "domrodrig", ...CC0, sourceUrl: 'https://freesound.org/people/domrodrig/sounds/116779/' },
  { title: "Crunchy cookie eating", author: "Morgan169", ...CC0, sourceUrl: 'https://freesound.org/people/Morgan169/sounds/362024/' },
  { title: "Sneeze, Single, B", author: "InspectorJ", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/InspectorJ/sounds/368804/' },
  { title: "KitchenAid Mixer 2.", author: "Tom_Kaszuba", ...CC0, sourceUrl: 'https://freesound.org/people/Tom_Kaszuba/sounds/658329/' },
  { title: "knocking - 3 quick knocks", author: "Tysto", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Tysto/sounds/861000/' },
  { title: "bel1", author: "eliasheuninck", ...CC0, sourceUrl: 'https://freesound.org/people/eliasheuninck/sounds/2539/' },
  { title: "fire-crackling", author: "jmehlferber", ...CC0, sourceUrl: 'https://freesound.org/people/jmehlferber/sounds/370938/' },
  { title: "footsteps_down_stairs_3", author: "sinatra314", ...CC_BY_3, sourceUrl: 'https://freesound.org/people/sinatra314/sounds/209474/' },
  { title: "Luggage Drop 3", author: "stephenbist", ...CC0, sourceUrl: 'https://freesound.org/people/stephenbist/sounds/434783/' },
  { title: "Old clock tick-tock", author: "Duasun", ...CC0, sourceUrl: 'https://freesound.org/people/Duasun/sounds/323626/' },
  { title: "Forge - Adding coal", author: "ldezem", ...CC0, sourceUrl: 'https://freesound.org/people/ldezem/sounds/386143/' },
  { title: "Film Camera Click Shutter", author: "drewtait", ...CC0, sourceUrl: 'https://freesound.org/people/drewtait/sounds/676375/' },
  { title: "Puppy Bark", author: "AntumDeluge", ...CC0, sourceUrl: 'https://freesound.org/people/AntumDeluge/sounds/583142/' },
  { title: "Squeak 001", author: "mjvilches", ...CC0, sourceUrl: 'https://freesound.org/people/mjvilches/sounds/362198/' },
  { title: "falling shoe boxes 2", author: "fresco", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/fresco/sounds/33798/' },
  { title: "Stretch - Medium", author: "NearTheAtmoshphere", ...CC0, sourceUrl: 'https://freesound.org/people/NearTheAtmoshphere/sounds/676987/' },
  { title: "boots on aluminum ladder 01", author: "Eelke", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Eelke/sounds/462598/' },
  { title: "tiles smashing", author: "ToaTom", ...CC0, sourceUrl: 'https://freesound.org/people/ToaTom/sounds/148036/' },
  { title: "Opening a window", author: "Caitlin_100", ...CC0, sourceUrl: 'https://freesound.org/people/Caitlin_100/sounds/365508/' },
  { title: "Papers Flapping; Intense", author: "RossBell", ...CC0, sourceUrl: 'https://freesound.org/people/RossBell/sounds/389440/' },
  { title: "Poof of Smoke", author: "Planman", ...CC0, sourceUrl: 'https://freesound.org/people/Planman/sounds/208111/' },
  { title: "paisaje-sonoro-uem-Pesas", author: "almalaut", ...CC0, sourceUrl: 'https://freesound.org/people/almalaut/sounds/377969/' },
  { title: "Toy Train Whistle3", author: "timgormly", ...CC0, sourceUrl: 'https://freesound.org/people/timgormly/sounds/162803/' },
  { title: "Creaking Wood 2", author: "Greg_Surr", ...CC0, sourceUrl: 'https://freesound.org/people/Greg_Surr/sounds/590153/' },
  { title: "Steam/hiss", author: "wubitog", ...CC0, sourceUrl: 'https://freesound.org/people/wubitog/sounds/234782/' },
  { title: "Vehicle Wheels Trolley Large Short 1", author: "Sheyvan", ...CC0, sourceUrl: 'https://freesound.org/people/Sheyvan/sounds/570094/' },
  { title: "tin_can1", author: "PhreaKsAccount", ...CC_BY_3, sourceUrl: 'https://freesound.org/people/PhreaKsAccount/sounds/46276/' },
  { title: "Mouse", author: "AntumDeluge", ...CC0, sourceUrl: 'https://freesound.org/people/AntumDeluge/sounds/188043/' },
  { title: "Oven door ", author: "edhutschek", ...CC0, sourceUrl: 'https://freesound.org/people/edhutschek/sounds/214355/' },
  { title: "Bag Of Flour Dropped On Counter Top", author: "bbrocer", ...CC0, sourceUrl: 'https://freesound.org/people/bbrocer/sounds/382642/' },
  { title: "Opening & closing the lid on a glass jar 2", author: "randbsoundbites", ...CC0, sourceUrl: 'https://freesound.org/people/randbsoundbites/sounds/829763/' },
  { title: "SNORE-03_44100", author: "stevielematt", ...CC0, sourceUrl: 'https://freesound.org/people/stevielematt/sounds/760036/' },
  { title: "tearing paper_03", author: "Dymewiz", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Dymewiz/sounds/111107/' },
  { title: "dog tripple bark", author: "crazymonke9", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/crazymonke9/sounds/418108/' },
  { title: "clock chime", author: "speakingmusic", ...CC0, sourceUrl: 'https://freesound.org/people/speakingmusic/sounds/586631/' },
  { title: "Cup Stir Making Tea", author: "Glitchedtones", ...CC0, sourceUrl: 'https://freesound.org/people/Glitchedtones/sounds/322393/' },
  { title: "Creaking Chair straining under stress long slow stress strain", author: "MattRuthSound", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/MattRuthSound/sounds/528986/' },
  { title: "Squeaky door opened quickly", author: "CastIronCarousel", ...CC0, sourceUrl: 'https://freesound.org/people/CastIronCarousel/sounds/216878/' },
];

/** Thema Kerst — Freesound (bron: docs/themes/kerst-BRONNEN.md). Twee eigen, gegenereerde geluiden staan er niet in. */
const KERST_SOUNDS: SoundCredit[] = [
  { title: "Metal hit_1(sword, hammer, blacksmith).wav", author: "o_ciz", ...CC0, sourceUrl: 'https://freesound.org/people/o_ciz/sounds/475416/' },
  { title: "bellows.wav", author: "lensson", ...CC0, sourceUrl: 'https://freesound.org/people/lensson/sounds/368498/' },
  { title: "crystal_glass.wav", author: "reinsamba", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/reinsamba/sounds/35631/' },
  { title: "Gate-Heavy-OpenClose-WAV.wav", author: "Omnisis", ...CC0, sourceUrl: 'https://freesound.org/people/Omnisis/sounds/336888/' },
  { title: "Squeaky door opened quickly.wav", author: "CastIronCarousel", ...CC0, sourceUrl: 'https://freesound.org/people/CastIronCarousel/sounds/216878/' },
  { title: "Firework Battery #1", author: "Kinoton", ...CC0, sourceUrl: 'https://freesound.org/people/Kinoton/sounds/455545/' },
  { title: "BF_slide the wall", author: "maatre", ...CC0, sourceUrl: 'https://freesound.org/people/maatre/sounds/735421/' },
  { title: "Fanfare short.wav", author: "vitovsky1", ...CC_BY_3, sourceUrl: 'https://freesound.org/people/vitovsky1/sounds/400163/' },
  { title: "BELLHand_Ringing Small Hand Bell_HvD_OwSFX", author: "Hano_van_Dalen", ...CC0, sourceUrl: 'https://freesound.org/people/Hano_van_Dalen/sounds/767307/' },
  { title: "Sledging (SoundAction 359)", author: "alexarje", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/alexarje/sounds/863338/' },
  { title: "Boards Fall 1", author: "AleXZavesa", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/AleXZavesa/sounds/853901/' },
  { title: "boots on aluminum ladder 01", author: "Eelke", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/Eelke/sounds/462598/' },
  { title: "falling shoe boxes 2.wav", author: "fresco", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/fresco/sounds/33798/' },
  { title: "Skates on Ice.wav", author: "Rehanjo", ...CC0, sourceUrl: 'https://freesound.org/people/Rehanjo/sounds/593623/' },
  { title: "sparkler_loop2", author: "funkysandwich", ...CC0, sourceUrl: 'https://freesound.org/people/funkysandwich/sounds/870292/' },
  { title: "Boiling Pot of Water", author: "monsterthing", ...CC0, sourceUrl: 'https://freesound.org/people/monsterthing/sounds/456382/' },
  { title: "crepe swoosh.wav", author: "tonikasan", ...CC0, sourceUrl: 'https://freesound.org/people/tonikasan/sounds/274499/' },
  { title: "Popcorn pop", author: "misjoc", ...CC0, sourceUrl: 'https://freesound.org/people/misjoc/sounds/399078/' },
  { title: "Light switch and startup", author: "Clagnar", ...CC0, sourceUrl: 'https://freesound.org/people/Clagnar/sounds/595787/' },
  { title: "Small Crack", author: "eben-frostey", ...CC0, sourceUrl: 'https://freesound.org/people/eben-frostey/sounds/608677/' },
  { title: "SnowBall", author: "Nicolas4677", ...CC0, sourceUrl: 'https://freesound.org/people/Nicolas4677/sounds/446606/' },
  { title: "Ringing bell - happy.wav", author: "domrodrig", ...CC0, sourceUrl: 'https://freesound.org/people/domrodrig/sounds/116779/' },
  { title: "16. Cash-register_closing.wav", author: "13GPanska_Jirova_Tereza", ...CC0, sourceUrl: 'https://freesound.org/people/13GPanska_Jirova_Tereza/sounds/378269/' },
  { title: "Balloon-Burst-02.wav", author: "Gniffelbaf", ...CC0, sourceUrl: 'https://freesound.org/people/Gniffelbaf/sounds/82112/' },
  { title: "Small dog bark", author: "giddster", ...CC0, sourceUrl: 'https://freesound.org/people/giddster/sounds/484297/' },
  { title: "fire-crackling.wav", author: "jmehlferber", ...CC0, sourceUrl: 'https://freesound.org/people/jmehlferber/sounds/370938/' },
  { title: "Church Bell.wav", author: "MVMTech", ...CC0, sourceUrl: 'https://freesound.org/people/MVMTech/sounds/569356/' },
  { title: "Single jingle bells shaking 041 - Weak - Short 7", author: "Wastefield", ...CC0, sourceUrl: 'https://freesound.org/people/Wastefield/sounds/691322/' },
  { title: "Sleigh Bell Mid 01.wav", author: "JoshuaPomeroy", ...CC0, sourceUrl: 'https://freesound.org/people/JoshuaPomeroy/sounds/541358/' },
  { title: "toy trumpet.wav", author: "wildebrasje", ...CC0, sourceUrl: 'https://freesound.org/people/wildebrasje/sounds/126409/' },
  { title: "Toy Train Whistle3.aif", author: "timgormly", ...CC0, sourceUrl: 'https://freesound.org/people/timgormly/sounds/162803/' },
  { title: "Wind Up Toy.wav", author: "lmbubec", ...CC0, sourceUrl: 'https://freesound.org/people/lmbubec/sounds/118816/' },
  { title: "WOOD_SAW_LONG_001.wav", author: "JoelAudio", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/JoelAudio/sounds/135860/' },
  { title: "Spray Paint Shake  Four.wav", author: "cbakos", ...CC0, sourceUrl: 'https://freesound.org/people/cbakos/sounds/200372/' },
  { title: "glissando_xylophone", author: "HappyPizzaBread", ...CC0, sourceUrl: 'https://freesound.org/people/HappyPizzaBread/sounds/823182/' },
  { title: "Horn Toy (Claun like sound) 3", author: "Matislav", ...CC0, sourceUrl: 'https://freesound.org/people/Matislav/sounds/564697/' },
  { title: "baby rattle sound effect", author: "deleted_user_7146007", ...CC0, sourceUrl: 'https://freesound.org/people/deleted_user_7146007/sounds/383234/' },
  { title: "steps", author: "manuelaurreaf", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/manuelaurreaf/sounds/490126/' },
  { title: "Paper Bag and Bottle Wrap Up FF390.aif", author: "martinimeniscus", ...CC0, sourceUrl: 'https://freesound.org/people/martinimeniscus/sounds/199346/' },
  { title: "Welding Electricity Sparks", author: "Wakerone", ...CC0, sourceUrl: 'https://freesound.org/people/Wakerone/sounds/393820/' },
  { title: "Comedic Spring Boing Doorstop", author: "Qvantor", ...CC0, sourceUrl: 'https://freesound.org/people/Qvantor/sounds/882274/' },
  { title: "Cuckoo Clock Chimes 12.aif", author: "DiArchangeli", ...CC0, sourceUrl: 'https://freesound.org/people/DiArchangeli/sounds/462930/' },
  { title: "some spinning tops by fresco.wav", author: "fresco", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/fresco/sounds/40811/' },
  { title: "whistling teapot.wav", author: "keweldog", ...CC0, sourceUrl: 'https://freesound.org/people/keweldog/sounds/181718/' },
  { title: "Horse_Hooves_Hard_Floor_Interior.wav", author: "bewagne", ...CC_BY_3, sourceUrl: 'https://freesound.org/people/bewagne/sounds/187610/' },
  { title: "Horse(snort)_3.wav", author: "o_ciz", ...CC0, sourceUrl: 'https://freesound.org/people/o_ciz/sounds/475483/' },
  { title: "Sleigh bells shaking 2", author: "ondrosik", ...CC0, sourceUrl: 'https://freesound.org/people/ondrosik/sounds/877658/' },
  { title: "Shoe polishing - constant wiping - 221098_AshtiHari_SD100_Term4.wav", author: "221098HariPotter", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/221098HariPotter/sounds/655643/' },
  { title: "bus_engine_from start to shutdown_outside.wav", author: "13FPanska_Sychra_Petr", ...CC0, sourceUrl: 'https://freesound.org/people/13FPanska_Sychra_Petr/sounds/379381/' },
  { title: "cat meow", author: "tuberatanka", ...CC0, sourceUrl: 'https://freesound.org/people/tuberatanka/sounds/110011/' },
  { title: "Owl Hooting with far away dog barking", author: "gfrog", ...CC0, sourceUrl: 'https://freesound.org/people/gfrog/sounds/159726/' },
  { title: "Tesla Tower Zap - Electric Zap Short - Game SFX", author: "el_boss", ...CC0, sourceUrl: 'https://freesound.org/people/el_boss/sounds/853286/' },
  { title: "little waterfall.m4a", author: "HelenaMRose", ...CC_BY_3, sourceUrl: 'https://freesound.org/people/HelenaMRose/sounds/515891/' },
  { title: "Bedroom wooden  door close mic-ed mono - Post Squeak no knocks.wav", author: "MattRuthSound", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/MattRuthSound/sounds/381964/' },
  { title: "Mouse", author: "AntumDeluge", ...CC0, sourceUrl: 'https://freesound.org/people/AntumDeluge/sounds/188043/' },
  { title: "10-1 Kicking a ball", author: "16GPanskaKomarkova_Marina", ...CC0, sourceUrl: 'https://freesound.org/people/16GPanskaKomarkova_Marina/sounds/496733/' },
  { title: "Broom Sweep Tile Floor.wav", author: "blwuens", ...CC0, sourceUrl: 'https://freesound.org/people/blwuens/sounds/515146/' },
  { title: "Old clock tick-tock", author: "Duasun", ...CC0, sourceUrl: 'https://freesound.org/people/Duasun/sounds/323626/' },
  { title: "Two Small Wine Glasses Clinking Sound", author: "olehenriksen", ...CC0, sourceUrl: 'https://freesound.org/people/olehenriksen/sounds/771254/' },
  { title: "partypopper.flac", author: "Streety", ...CC0, sourceUrl: 'https://freesound.org/people/Streety/sounds/26349/' },
  { title: "tiles smashing.mp3", author: "ToaTom", ...CC0, sourceUrl: 'https://freesound.org/people/ToaTom/sounds/148036/' },
  { title: "MorfarsKlocka5.wav", author: "mawiks", ...CC0, sourceUrl: 'https://freesound.org/people/mawiks/sounds/54636/' },
  { title: "Crowd laugh.wav", author: "deleted_user_2104797", ...CC0, sourceUrl: 'https://freesound.org/people/deleted_user_2104797/sounds/324894/' },
  { title: "fire crackling, fireplace, BBQ", author: "AlexanderChe", ...CC0, sourceUrl: 'https://freesound.org/people/AlexanderChe/sounds/410404/' },
  { title: "Cork pop", author: "dr19", ...CC0, sourceUrl: 'https://freesound.org/people/dr19/sounds/575527/' },
  { title: "Burp 8", author: "tehteho", ...CC0, sourceUrl: 'https://freesound.org/people/tehteho/sounds/399761/' },
  { title: "Scraping cutlery on a plate", author: "Luisa_Sanchez", ...CC0, sourceUrl: 'https://freesound.org/people/Luisa_Sanchez/sounds/813448/' },
  { title: "Parrots - Amazon; \"Is that Good?\"", author: "TheKingOfGeeks360", ...CC0, sourceUrl: 'https://freesound.org/people/TheKingOfGeeks360/sounds/849698/' },
  { title: "hotel bell", author: "iwanPlays", ...CC0, sourceUrl: 'https://freesound.org/people/iwanPlays/sounds/532751/' },
  { title: "stray dog.wav", author: "rsn267", ...CC0, sourceUrl: 'https://freesound.org/people/rsn267/sounds/276085/' },
  { title: "BellLittleMediumShake.wav", author: "HerbertBoland", ...CC_BY_4, sourceUrl: 'https://freesound.org/people/HerbertBoland/sounds/30153/' },
  { title: "glass_tinkling_211106-120037_pitch.wav", author: "genel", ...CC0, sourceUrl: 'https://freesound.org/people/genel/sounds/611674/' },
  { title: "sipping a coffee", author: "florianreichelt", ...CC0, sourceUrl: 'https://freesound.org/people/florianreichelt/sounds/447388/' },
];

export const THEME_CREDITS: ThemeCredits[] = [
  { themeId: 'piraten', nameKey: 'themes.piraten.name', sounds: PIRATEN_SOUNDS },
  { themeId: 'sinterklaas', nameKey: 'themes.sinterklaas.name', sounds: SINTERKLAAS_SOUNDS },
  { themeId: 'kerst', nameKey: 'themes.kerst.name', sounds: KERST_SOUNDS },
];

/** Alle vermelde geluiden, over thema's heen. */
export function getAllSoundCredits(): SoundCredit[] {
  return THEME_CREDITS.flatMap((theme) => theme.sounds);
}

/** Unieke makers, alfabetisch — voor een compacte samenvatting. */
export function getCreditedAuthors(): string[] {
  return [...new Set(getAllSoundCredits().map((s) => s.author))].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase())
  );
}
