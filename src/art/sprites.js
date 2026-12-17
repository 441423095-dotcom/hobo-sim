// The characters and props of the street: the beggar, five passers-by, the
// bins and the small things lying around. Each is a pixel matrix painted at 2x
// so one matrix pixel is a 2x2 block in the world.

import { pixelTexture } from './pixel.js';
import {
  PAL_PLAYER,
  PAL_SUIT,
  PAL_LADY,
  PAL_DRUNK,
  PAL_RICH,
  PAL_GANG,
  PAL_OLD,
  PAL_SUN,
  PAL_VEG,
  PAL_SNACK,
  PAL_WIRE,
  PAL_STICK,
  PAL_BRICK,
  PAL_BATTERY,
  PAL_CUP,
  PAL_FLYER,
  PAL_RECEIPT,
  PAL_CLOTH,
  PAL_WINE,
  PAL_WATER,
  PAL_PIPE,
  PAL_WALLET,
  PAL_PHONE,
  PAL_CIGS,
  PAL_SNACKBAR,
  PAL_GLOVE,
  PAL_BLADE,
  PAL_BOOZE,
  PAL_PERFUME,
  PAL_BIN,
  PAL_CAN,
  PAL_BOTTLE,
  PAL_CARD,
  PAL_NEWS,
  PAL_COIN,
  PAL_BOWL,
  PAL_PATROL,
  PAL_TOOL,
  PAL_GUARD,
  PAL_BATON,
  PAL_CRAFT,
  PAL_PLAYER_SHIRT,
  PAL_PLAYER_SUIT,
  PAL_PLAYER_COAT,
  PAL_ITEM_SHIRT,
  PAL_ITEM_SUIT,
  PAL_ITEM_COAT,
  PAL_ITEM_DRUG,
  PAL_ITEM_BLUEPRINT,
  PAL_STUDENT,
  PAL_KID,
  PAL_OLDLADY,
  PAL_WORKER
} from './palette.js';

// Every figure on the street is drawn on the same 20 by 28 grid and painted at
// 2x, so one sprite is 40 by 56 world pixels: a head you can read at arm's
// length, eyes you can actually see, a coat with a lit side, hands, a belt and
// boots. The palette supplies the colours, so the same body becomes a banker,
// a sweeper or a beggar without redrawing anything.
//
// The letters are the ones palette.js documents: k outline, h/H hair, s/S skin,
// e eye, m mouth, a accent, c/C/d coat, p/P trousers, b boots, w light cloth.

const EMPTY = '....................';

// Standing, from the front. Feet on the last row. Hair catches a little light,
// the jaw carries a shade line, the belt is the accent, and the outer seam of
// each trouser leg is picked out so the legs do not read as one dark block.
const PLAYER_IDLE = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....khhhhhhhhk.....',
  '.....khsssssshk.....',
  '.....khessssehk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCCaaCCcdk....',
  '....kdcCCaaCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCddCCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// Sitting on the cardboard with the bowl in front: the same figure folded up,
// padded at the top so his feet still stand on the line a walker's do.
const PLAYER_SIT = [
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....khhhhhhhhk.....',
  '.....khsssssshk.....',
  '.....khessssehk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '.....kdCCCCCCdk.....',
  '.....kcCCaaCCck.....',
  '.....kcCCCCCCck.....',
  '.....kcccCCccck.....',
  '.....kppkkkkppk.....',
  '.....kppkkkkppk.....',
  '.....kppppppppk.....',
  '.....kbbbbbbbbk.....',
  '.....kkkkkkkkkk.....',
  EMPTY
];

// Flat out on the pavement: head to the left, boots to the right. Padded at the
// top like the others, so all three of his poses are the same height and he
// does not jump when he goes down.
const PLAYER_DOWN = [
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  '...kkkkkk...........',
  '..khhhhhhk..........',
  '..khsssshk..kkkkkkkk',
  '..kheesekkkddCCCCCCk',
  '..kdddddddCCCCCCCCCk',
  '...kbbbbbbbbbbbbbbk.',
  '....kkkkkkkkkkkkkk..',
  EMPTY,
  EMPTY,
  EMPTY
];

// A passer-by: same body, with a bag strap running across the chest so the
// crowd never reads as a row of copies.
const PED = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....khhhhhhhhk.....',
  '.....khhssssshk.....',
  '.....kheesseehk.....',
  '.....khsssssshk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCaCCCCcdk....',
  '....kdcCCaCCCcdk....',
  '....kdcCCCaCCcdk....',
  '....kdcCCCCaCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// The auntie: a headscarf over the hair and a skirt instead of trousers, so she
// is recognisable from across the street and not just by her colours.
const PED_LADY = [
  '.......kkkkkk.......',
  '......kaaaaaak......',
  '.....kaaaaaaaak.....',
  '.....kaaaaaaaak.....',
  '.....kaassssaak.....',
  '.....kaeesseeak.....',
  '.....khsssssshk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCCCCCCcdk....',
  '....kdcCaCCCCcdk....',
  '....kdcCCaCCCcdk....',
  '....kdcCCCaCCcdk....',
  '....kdcCCCCaCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdCCCCCCCCdk....',
  '....kcCCCCCCCCck....',
  '....kcCCCCCCCCck....',
  '.....kcCCCCCCck.....',
  '.....kcCCCCCCck.....',
  '.....kccCCCCcck.....',
  '.....kbbkkkkbbk.....',
  '.....kBBkkkkBBk.....',
  '.....kkkkkkkkkk.....'
];

// The old woman: headscarf, a shawl over the shoulders, and the walking stick,
// which is the whole silhouette: it breaks the shape of a person standing up
// and reads at any distance.
const PED_OLDLADY = [
  '.......kkkkkk.......',
  '......kaaaaaak......',
  '.....kaaaaaaaak.....',
  '.....kaaaaaaaak.....',
  '.....kaassssaak.....',
  '.....kaeesseeak.....',
  '.....khsssssshk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kwwwwwwwwwwk....',
  '...gkwwawwwwawwk....',
  '...gkdcCCCCCCcdk....',
  '...gkdcCCCCCCcdk....',
  '...gksdCCCCCCdsk....',
  '...gksddddddddsk....',
  '...gkdCCCCCCCCdk....',
  '...gkcCCCCCCCCck....',
  '...gkcCCCCCCCCck....',
  '...gkcCCCCCCCCck....',
  '...g.kcCCCCCCck.....',
  '...g.kcCCCCCCck.....',
  '...g.kcCCCCCCck.....',
  '...g.kccCCCCcck.....',
  '...g.kbbkkkkbbk.....',
  '...g.kBBkkkkBBk.....',
  '...g.kkkkkkkkkk.....'
];

// Old Zhou: white hair running into a beard that swallows the mouth, a coat
// that has seen a dozen winters, and the stick he leans everything on.
const OLD_MAN = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....kHhhhhhhHk.....',
  '.....khsssssshk.....',
  '.....kheesseehk.....',
  '.....khsssssshk.....',
  '.....khsSssSshk.....',
  '.....khhhhhhhhk.....',
  '......khhhhhhk......',
  '........khhk........',
  '....kddCCCCCCddk....',
  '...gkdcCCCCCCcdk....',
  '...gkdcCCCCCCcdk....',
  '...gkdcCCCCCCcdk....',
  '...gkdcCCCCCCcdk....',
  '...gksdCCCCCCdsk....',
  '...gksddddddddsk....',
  '...gkdaaaaaaaadk....',
  '...g.kpppkkpppk.....',
  '...g.kpppkkpppk.....',
  '...g.kpppkkpppk.....',
  '...g.kpppkkpppk.....',
  '...g.kpppkkpppk.....',
  '...g.kpppkkpppk.....',
  '...g.kpppkkpppk.....',
  '...g.kbbbkkbbbk.....',
  '...g.kkkkkkkkkk.....'
];

// The street sweeper: a peaked cap and a hi-vis vest with a reflective band
// round the chest. The one person on the street who is always at work.
const PED_WORKER = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....kaaaaaaaak.....',
  '.....kkkkkkkkkk.....',
  '.....khsssssshk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCCwwCCcdk....',
  '....kdcCCwwCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCwwCCcdk....',
  '....kdcCCwwCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// The drunk: messy hair, three days of stubble, and a coat worn open over a
// greyish shirt, so he slouches even standing still.
const PED_DRUNK = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khHhhhHhhk.....',
  '.....khhhhhhhhk.....',
  '.....khsssssshk.....',
  '.....khessssehk.....',
  '.....kheesseehk.....',
  '.....khSsSmSshk.....',
  '......kSSssSSk......',
  '......kssssssk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCwwwwCcdk....',
  '....kdcCwwwwCcdk....',
  '....kdcCwwwwCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// The moneyed one: a hat with a brim, a shirt and tie under the coat, and a
// briefcase hanging at his side, so he reads across the whole street.
const PED_RICH = [
  '.......kkkkkk.......',
  '......kcccccck......',
  '.....kcccccccck.....',
  '...kcccccccccccck...',
  '.....khsssssshk.....',
  '.....khessssehk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCCwwCCcdk....',
  '....kdcCCaaCCcdk....',
  '....kdcCCaaCCcdk....',
  '....kdcCCaaCCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kpppkkpppkkkkkk',
  '.....kpppkkpppkkccck',
  '.....kpppkkpppkkccck',
  '.....kpppkkpppkkkkkk',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// The student: a hoodie with the hood down behind the shoulders and backpack
// straps pulled over the chest.
const PED_STUDENT = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....khhhhhhhhk.....',
  '.....khhssssshk.....',
  '.....kheesseehk.....',
  '.....khsssssshk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kdwCCCCCCwdk....',
  '....kdcCCCCCCcdk....',
  '....kdcdCCCCdcdk....',
  '....kdcdCCCCdcdk....',
  '....kddddddddddk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// The kid: the same head on a body that has not grown into it, shorts, bare
// shins and white socks, so he reads as small even before his colours.
const PED_KID = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....khhhhhhhhk.....',
  '.....khsssssshk.....',
  '.....khessssehk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '.....kdCCCCCCdk.....',
  '.....kcCCCCCCck.....',
  '.....kcaCCCCack.....',
  '.....kcCCCCCCck.....',
  '.....kdaaaaaadk.....',
  '.....kppppppppk.....',
  '.....kppkkkkppk.....',
  '.....ksskkkkssk.....',
  '.....ksskkkkssk.....',
  '.....ksskkkkssk.....',
  '.....ksskkkkssk.....',
  '.....ksskkkkssk.....',
  '.....kwwwkkwwwk.....',
  '.....kbbbkkbbbk.....',
  '.....kbbbkkbbbk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// 老孙: a flat cap with a brim over eyes that have watched that yard for
// forty years, and a work jacket with a pocket on the chest.
const SUN_MAN = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhhhhhk.....',
  '...khhhhhhhhhhhhk...',
  '.....kkkkkkkkkk.....',
  '.....khessssehk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCCCCCCcdk....',
  '....kdcCaaCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

// A patrol officer out of uniform: the same cap as the guard, a plain navy
// jacket and one bright badge, so two of them never read as one blob.
const PED_PATROL = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhhhhhk.....',
  '.....kHHHHHHHHk.....',
  '.....kkaaaaaakk.....',
  '.....khsssssshk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCaCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kPppkkppPk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];


// One of the boys sat against the wall with his knees up, and another flat out
// on the cardboard. Padded at the top like the sitting player, so both stand on
// the same line as a walker.
const GANG_SIT = [
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhhhhhk.....',
  '.....kheesseehk.....',
  '.....khaaaaaahk.....',
  '.....khaaaaaahk.....',
  '.....kdCCCCCCdk.....',
  '.....kcCCCCCCck.....',
  '.....kccCCCCcck.....',
  '.....kppkkkkppk.....',
  '.....kppkkkkppk.....',
  '.....kppppppppk.....',
  '.....kbbbbbbbbk.....',
  '.....kkkkkkkkkk.....',
  EMPTY,
  EMPTY
];

const GANG_LIE = [
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  EMPTY,
  '..kkkkkkkkkkkkkk....',
  '.khhhhhhhhhhhsssk...',
  '.khaaaaaaaaaakbbk...',
  '.kbbbbbbbbbbbbbbk...',
  '..kkkkkkkkkkkkkkk...',
  EMPTY,
  EMPTY,
  EMPTY
];

// A hooded figure with a bandana across the face: the gang of the black street.
// The hood swallows the hair, so the eyes are the only bright thing left.
const GANG = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhHhhhk.....',
  '.....khhhhhhhhk.....',
  '.....khhssssshk.....',
  '.....kheesseehk.....',
  '.....khaaaaaahk.....',
  '.....khaaaaaahk.....',
  '.....khsssssshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kddCCCCCCddk....',
  '....kdcCaCCCCcdk....',
  '....kdcCCaCCCcdk....',
  '....kdcCCCaCCcdk....',
  '....kdcCCCCaCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kdaaaaaaaadk....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

const BIN = [
  '..................',
  '.....kkkkkkkk.....',
  '....kmmmmmmmmk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kGgggggggk....',
  '....kGgggggggk....',
  '....kggggggggk....',
  '....kgggkkgggk....',
  '....kgggkkgggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '....kggggggggk....',
  '...kkggggggggkk...',
  '...kwkggggggkwk...',
  '...kwwkkkkkkwwk...',
  '....kkkkkkkkkk....'
];


const CAN = [
  '..kkkk..',
  '.kmmmmk.',
  '.kMMMMk.',
  '.kmmmmk.',
  '.krrrrk.',
  '.krrrrk.',
  '.kmmmmk.',
  '.kmmmmk.',
  '.kmmmmk.',
  '..kkkk..'
];

const BOTTLE = [
  '..kkkk..',
  '..kCCk..',
  '..kggk..',
  '..kggk..',
  '.kggGgk.',
  '.kggggk.',
  '.kllllk.',
  '.kllllk.',
  '.kggggk.',
  '.kgGggk.',
  '.kggggk.',
  '.kkkkkk.'
];

const CARD = [
  'kkkkkkkkkkkk',
  'kbbbbbbbbbbk',
  'kBbbbbbbbbbk',
  'kbbbbbbbbbbk',
  'kbbbbkkbbbbk',
  'kbbbbbbbbbbk',
  'kBBbbbbbbBBk',
  'kkkkkkkkkkkk'
];

const NEWS = [
  '.kkkkkkkk.',
  '.kwwwwwwk.',
  '.kwllllwk.',
  '.kwwwwwwk.',
  '.kwllllwk.',
  '.kwwwwwwk.',
  '.kwllllwk.',
  '.kwWwwWwk.',
  '.kwwwwwwk.',
  '.kkkkkkkk.'
];

// The junk that only turns up in one stretch of the street.
const VEG = [
  '............',
  '...kkkk.....',
  '..kggggk....',
  '.kggGGggk...',
  '.kgGGGGgk...',
  'kggGGGGggk..',
  'kgggGGgggk..',
  '.kgggggggk..',
  '..kgggggk...',
  '...kkkkk....',
  '............'
];

const SNACK = [
  '............',
  '..kkkkkkkk..',
  '.kwwwwwwwwk.',
  '.kwccccccwk.',
  '.kwcwwwwcwk.',
  '.kwcwwwwcwk.',
  '.kwcwwwwcwk.',
  '.kwccccccwk.',
  '.kwwwwwwwwk.',
  '..kkkkkkkk..',
  '............'
];

const WIRE = [
  '............',
  '..kkkkkkkk..',
  '.kcccccccck.',
  '.kCkkkkkkCk.',
  '.kcCCCCCCck.',
  '.kcccccccck.',
  '..kCCCCCCk..',
  '...kkkkkk...',
  '............'
];

const STICK = [
  '............',
  '..........kk',
  '.........kbk',
  '........kbk.',
  '.......kbk..',
  '......kbk...',
  '.....kbk....',
  '....kbk.....',
  '...kbk......',
  '..kbbk......',
  '...kk.......',
  '............'
];

const BRICK = [
  '............',
  '..rrrrrrrr..',
  '.rRRRRRRRRr.',
  '.rRrrrrrrRr.',
  '.rRrrrrrrRr.',
  '.rRRRRRRRRr.',
  '.rrrrrrrrrr.',
  '..kkkkkkkk..',
  '............'
];

const BATTERY = [
  '..........',
  '..kkkkkk..',
  '..kMMMMk..',
  '..kMmmMk..',
  '..kMmmMk..',
  '..kMyMyk..',
  '..kMmmMk..',
  '..kMMMMk..',
  '..kkkkkk..',
  '..........'
];

const CUP = [
  '............',
  '..kkkkkkkk..',
  '..kwwwwwwk..',
  '.kwwwwwwwwk.',
  '.kwwcwwcwwk.',
  '.kwwwwwwwwk.',
  '..kWWWWWWk..',
  '..kWWWWWWk..',
  '...kWWWWk...',
  '....kkkk....',
  '............'
];

// What turns up in a pocket rather than in the rubbish.
const WALLET = [
  '............',
  '.kkkkkkkkkk.',
  '.kbbbbbbbbk.',
  '.kbbbbbbBkk.',
  '.kbbbbbkkBk.',
  '.kbBBbBbbbk.',
  '.kbbbbbbbbk.',
  '.kkkkkkkkkk.',
  '............'
];

const PHONE = [
  '..........',
  '..kkkkkk..',
  '..kMMMMk..',
  '..kMCCMk..',
  '..kMCCMk..',
  '..kMCCMk..',
  '..kMMMMk..',
  '..kMmmMk..',
  '..kMMMMk..',
  '..kkkkkk..',
  '..........'
];

const CIGS = [
  '............',
  '.kkkkkkkkkk.',
  '.kwwwwwwwwk.',
  '.kwwwwwwwwk.',
  '.krrrrrrrrk.',
  '.kwwwwwwwwk.',
  '.kwwwwwwwwk.',
  '.kkkkkkkkkk.',
  '............'
];

const SNACKBAR = [
  '............',
  '..kkkkkkkk..',
  '.kwWWWWWWwk.',
  '.kwWccccWwk.',
  '.kwWccccWwk.',
  '.kwWWWWWWwk.',
  '..kkkkkkkk..',
  '............'
];

// A hand that has been doing this a while.
const GLOVE = [
  '............',
  '..kkkkkkkk..',
  '.kddddddddk.',
  '.kddddddddk.',
  '.kddddddddk.',
  '.kkkkkkkkkk.',
  '..kdkkkkdk..',
  '..kdk..kdk..',
  '..kkk..kkk..',
  '............'
];

const BLADE = [
  '............',
  '..kkkkkkkk..',
  '.kMMMMMMMMk.',
  '.kMmmmmmmMk.',
  '.kMMMMMMMMk.',
  '..kkkkkkkk..',
  '............',
  '............'
];

const COIN = [
  '..kkkk..',
  '.kyYYyk.',
  'kyYyyYyk',
  'kyyyyyyk',
  'kyyyyyyk',
  'kyYyyYyk',
  '.kyYYyk.',
  '..kkkk..'
];

const BOWL = [
  '..............',
  '.kkkkkkkkkkkk.',
  '.kwwwwwwwwwwk.',
  '.kWwwwwwwwwWk.',
  '..kWWWWWWWWk..',
  '...kkkkkkkk...',
  '..............',
  '..............'
];

const LOCKPICK = [
  '............',
  '....kkkk....',
  '...kmmmmk...',
  '...kmkkmk...',
  '....kmkk....',
  '....kmk.....',
  '...kmk......',
  '..kmk.......',
  '..kmk.......',
  '...kk.......',
  '............',
  '............'
];

const COAT = [
  '..............',
  '...kkkkkkkk...',
  '..kcccccccck..',
  '.kcccdddcccck.',
  '.kcccdddcccck.',
  'kccddddddddcck',
  'kccddddddddcck',
  '.kkddddddddkk.',
  '...kkkkkkkk...',
  '...kggggggk...',
  '...kkkkkkkk...',
  '..............'
];

// The patrol guard: peaked cap with a band and a bright badge, epaulettes on
// the shoulders, a belt with a buckle, and boots. The baton is a separate
// sprite so it can be held at an angle.
const GUARD = [
  '.......kkkkkk.......',
  '......khhhhhhk......',
  '.....khhhhhhhhk.....',
  '.....kHHHHHHHHk.....',
  '.....kkaayyaakk.....',
  '.....khsssssshk.....',
  '.....kheesseehk.....',
  '.....khsSssSshk.....',
  '.....khssmmsshk.....',
  '......kSssssSk......',
  '........kssk........',
  '....kdyCCCCCCydk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCyyCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....kdcCCCCCCcdk....',
  '....ksdCCCCCCdsk....',
  '....ksddddddddsk....',
  '....kddaaayyaadk....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kpppkkpppk.....',
  '.....kbbbkkbbbk.....',
  '.....kkkkkkkkkk.....'
];

const BATON = [
  'kkkk',
  'kwwk',
  'kWwk',
  'kwwk',
  'kwwk',
  'kwwk',
  'kwwk',
  'kwwk',
  'kwwk',
  'kwwk',
  'kwwk',
  'kwwk',
  'kggk',
  'kkkk'
];

const SCRAP = [
  '............',
  '..kkkkkkkk..',
  '.kmMMMMMmmk.',
  '.kmmMMmmmMk.',
  '.kmmmkkmmmk.',
  '.krmmmmkmmk.',
  '.krrkkkmmmk.',
  '.krrrrrkkrk.',
  '..kkkkkkkk..',
  '............'
];

const ROPE = [
  '..........',
  '..kkkkkk..',
  '.kwWwWwWk.',
  '.kWwWwWwk.',
  '.kwWwWwWk.',
  '.kWwWwWwk.',
  '.kwWwWwWk.',
  '.kWwWwWwk.',
  '.kwWwWwWk.',
  '..kkkkkk..',
  '..........',
  '..........'
];

const RAG = [
  '............',
  '..kkkkkkkk..',
  '.kwWWWWWWwk.',
  '.kwwWWWWwwk.',
  '.kwwwWwwwwk.',
  '.kwWWWWWWwk.',
  '.kwwwkkwwwk.',
  '..kwwwwwwk..',
  '...kkkkkk...',
  '............'
];

const KNIFE = [
  '................',
  '.kkkkkkkkkk.....',
  '.kMMMMMMMmmkkk..',
  '.kmmmmmmmmmkkkk.',
  '.kkkkkkkkkkkkkk.',
  '................',
  '................',
  '................'
];

const CROWBAR = [
  '..kk..',
  '.kMMk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMmk.',
  '.kMMk.',
  'kmmk..',
  'kkk...'
];

// A folded garment, used for every tier of clothing with its own palette.
const FOLD = [
  '............',
  '..kkkkkkkk..',
  '.kcccccccck.',
  '.kcccccccck.',
  '..kddddddk..',
  '..kcccccck..',
  '..kcccccck..',
  '...kkkkkk...',
  '............',
  '............'
];

const VIAL = [
  '..kkkk..',
  '..kMMk..',
  '..kCCk..',
  '.kCCCCk.',
  '.kCCCCk.',
  '.kCCCCk.',
  '.kCCCCk.',
  '.kCCCCk.',
  '.kCCCCk.',
  '..kCCk..',
  '..kkkk..',
  '........'
];

const SHEET = [
  '............',
  '..kkkkkkkk..',
  '.kMMMMMMMMk.',
  '.kMkkkkkkMk.',
  '.kMMMMMMMMk.',
  '.kMkkkkkkMk.',
  '.kMMMMMMMMk.',
  '.kMkkkkkkMk.',
  '..kMMMMMMk..',
  '..kkkkkkkk..'
];

export function buildSpriteArt(scene) {
  pixelTexture(scene, 'beggar-idle', PLAYER_IDLE, PAL_PLAYER);
  pixelTexture(scene, 'beggar-sit', PLAYER_SIT, PAL_PLAYER);
  pixelTexture(scene, 'beggar-down', PLAYER_DOWN, PAL_PLAYER);

  pixelTexture(scene, 'ped-suit', PED, PAL_SUIT);
  pixelTexture(scene, 'ped-lady', PED_LADY, PAL_LADY);
  pixelTexture(scene, 'ped-drunk', PED_DRUNK, PAL_DRUNK);
  pixelTexture(scene, 'ped-rich', PED_RICH, PAL_RICH);
  pixelTexture(scene, 'ped-student', PED_STUDENT, PAL_STUDENT);
  pixelTexture(scene, 'ped-kid', PED_KID, PAL_KID);
  pixelTexture(scene, 'ped-oldlady', PED_OLDLADY, PAL_OLDLADY);
  pixelTexture(scene, 'ped-worker', PED_WORKER, PAL_WORKER);
  pixelTexture(scene, 'ped-gang', GANG, PAL_GANG);
  pixelTexture(scene, 'gang-sit', GANG_SIT, PAL_GANG);
  pixelTexture(scene, 'gang-lie', GANG_LIE, PAL_GANG);
  pixelTexture(scene, 'ped-patrol', PED_PATROL, PAL_PATROL);
  pixelTexture(scene, 'guard', GUARD, PAL_GUARD);
  pixelTexture(scene, 'oldzhou', OLD_MAN, PAL_OLD);
  pixelTexture(scene, 'oldsun', SUN_MAN, PAL_SUN);
  pixelTexture(scene, 'baton', BATON, PAL_BATON);

  pixelTexture(scene, 'item-scrap', SCRAP, PAL_CRAFT);
  pixelTexture(scene, 'item-rope', ROPE, PAL_CRAFT);
  pixelTexture(scene, 'item-rag', RAG, PAL_CRAFT);
  pixelTexture(scene, 'item-knife', KNIFE, PAL_CRAFT);
  pixelTexture(scene, 'item-crowbar', CROWBAR, PAL_CRAFT);

  // The player in each set of clothes: same figure, cleaner palette.
  const outfits = [
    ['shirt', PAL_PLAYER_SHIRT],
    ['suit', PAL_PLAYER_SUIT],
    ['coat', PAL_PLAYER_COAT]
  ];

  for (const [id, palette] of outfits) {
    pixelTexture(scene, `beggar-idle-${id}`, PLAYER_IDLE, palette);
    pixelTexture(scene, `beggar-sit-${id}`, PLAYER_SIT, palette);
    pixelTexture(scene, `beggar-down-${id}`, PLAYER_DOWN, palette);
  }

  pixelTexture(scene, 'item-shirt', FOLD, PAL_ITEM_SHIRT);
  pixelTexture(scene, 'item-suitwear', FOLD, PAL_ITEM_SUIT);
  pixelTexture(scene, 'item-overcoat', FOLD, PAL_ITEM_COAT);
  pixelTexture(scene, 'item-drug', VIAL, PAL_ITEM_DRUG);
  pixelTexture(scene, 'item-blueprint', SHEET, PAL_ITEM_BLUEPRINT);

  pixelTexture(scene, 'item-lockpick', LOCKPICK, PAL_TOOL);
  pixelTexture(scene, 'item-coat', COAT, PAL_TOOL);

  pixelTexture(scene, 'bin', BIN, PAL_BIN);

  pixelTexture(scene, 'item-can', CAN, PAL_CAN);
  pixelTexture(scene, 'item-bottle', BOTTLE, PAL_BOTTLE);
  pixelTexture(scene, 'item-card', CARD, PAL_CARD);
  pixelTexture(scene, 'item-news', NEWS, PAL_NEWS);

  // One junk texture per district's litter.
  pixelTexture(scene, 'item-veg', VEG, PAL_VEG);
  pixelTexture(scene, 'item-flyer', NEWS, PAL_FLYER);
  pixelTexture(scene, 'item-snack', SNACK, PAL_SNACK);
  pixelTexture(scene, 'item-wire', WIRE, PAL_WIRE);
  pixelTexture(scene, 'item-cloth', RAG, PAL_CLOTH);
  pixelTexture(scene, 'item-wine', BOTTLE, PAL_WINE);
  pixelTexture(scene, 'item-water', BOTTLE, PAL_WATER);
  pixelTexture(scene, 'item-stick', STICK, PAL_STICK);
  pixelTexture(scene, 'item-brick', BRICK, PAL_BRICK);
  pixelTexture(scene, 'item-pipe', CROWBAR, PAL_PIPE);
  pixelTexture(scene, 'item-battery', BATTERY, PAL_BATTERY);
  pixelTexture(scene, 'item-receipt', NEWS, PAL_RECEIPT);
  pixelTexture(scene, 'item-cup', CUP, PAL_CUP);

  // Picked pockets.
  pixelTexture(scene, 'item-wallet', WALLET, PAL_WALLET);
  pixelTexture(scene, 'item-phone', PHONE, PAL_PHONE);
  pixelTexture(scene, 'item-cigarettes', CIGS, PAL_CIGS);
  pixelTexture(scene, 'item-snackbar', SNACKBAR, PAL_SNACKBAR);

  // The black market's kit for a steadier hand.
  pixelTexture(scene, 'item-glove', GLOVE, PAL_GLOVE);
  pixelTexture(scene, 'item-blade', BLADE, PAL_BLADE);
  pixelTexture(scene, 'item-booze', BOTTLE, PAL_BOOZE);
  pixelTexture(scene, 'item-perfume', VIAL, PAL_PERFUME);

  pixelTexture(scene, 'coin', COIN, PAL_COIN);
  pixelTexture(scene, 'bowl', BOWL, PAL_BOWL);
}
