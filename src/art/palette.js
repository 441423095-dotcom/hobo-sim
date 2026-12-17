// Palettes for the pixel sprites. One entry per character used in a matrix;
// anything the matrix writes that the palette does not define is left clear.
//
// Every character matrix uses the same letters, so a figure can be redrawn once
// and worn by anybody:
//   k outline   h hair      H hair light   s skin     S skin shade
//   e eye       m mouth     a accent       w light cloth
//   c coat      C coat light  d coat shade
//   p trousers  P trousers light   b boots
// `a` is the one accent each person gets — a tie, a headscarf, a cap band, a
// bandana, the reflective stripe on a hi-vis vest — and `g` is the wood of the
// walking stick. They are what make two people drawn from the same body read as
// two different people.

const SKIN = '#d9a67a';
const SKIN_SHADOW = '#b9805a';

export const PAL_PLAYER = {
  k: '#171310',
  h: '#3f2d20',
  H: '#5b4430',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#191410',
  m: '#a87b58',
  c: '#6b5236',
  C: '#87704c',
  d: '#4a3826',
  p: '#3a3630',
  P: '#4e4941',
  b: '#2a221a',
  w: '#cfc3a6',
  a: '#8a3f34'
};

export const PAL_SUIT = {
  k: '#171310',
  h: '#2a2118',
  H: '#3b3026',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#1a1512',
  m: '#ab7f5c',
  c: '#3d4a63',
  C: '#4e5d7a',
  d: '#2a3346',
  p: '#2c2d33',
  P: '#3c3e46',
  b: '#14161a',
  w: '#e6e0d2',
  a: '#8a3a3a'
};

export const PAL_LADY = {
  k: '#171310',
  h: '#cfc7bb',
  H: '#e2dbd0',
  s: '#e2b891',
  S: '#bd9068',
  e: '#1a1512',
  m: '#c58f6a',
  c: '#7b5b86',
  C: '#946f9f',
  d: '#5b4366',
  p: '#4b4551',
  P: '#5d5663',
  b: '#241f26',
  B: '#14101a',
  w: '#efe4cd',
  a: '#c8952f'
};

export const PAL_DRUNK = {
  k: '#171310',
  h: '#6b5535',
  H: '#857046',
  s: '#cf9a72',
  S: '#a8724f',
  e: '#20180f',
  m: '#8f5f42',
  c: '#6f7a3f',
  C: '#85904e',
  d: '#525c2e',
  p: '#454339',
  P: '#55534a',
  b: '#1d1c19',
  w: '#cfc6b2',
  a: '#8a6430'
};

// Old Zhou, who waits by the tent: white hair, a grey beard, a faded coat that
// has seen a dozen winters, and boots worn through at the toe.
export const PAL_OLD = {
  k: '#171310',
  h: '#d5d0c4',
  H: '#e8e3d8',
  s: '#c9a382',
  S: '#a87f5e',
  e: '#1a1512',
  m: '#8a6444',
  c: '#6a5a3e',
  C: '#7f6f4e',
  d: '#4e4230',
  p: '#3b3830',
  P: '#4a473d',
  b: '#1b1814',
  w: '#e0d6bc',
  a: '#8a6a3a',
  g: '#6b4a2e'
};

// 老孙, who watches the bus depot: a flat cap, a work jacket that was blue when
// it was new, and a face that has spent forty years in the wind of that yard.
export const PAL_SUN = {
  k: '#171310',
  h: '#2f3a46',
  H: '#41505f',
  s: '#c49a74',
  S: '#a07850',
  e: '#1a1512',
  m: '#8a6244',
  c: '#42566a',
  C: '#54697f',
  d: '#2f3f4e',
  p: '#33383c',
  P: '#42474c',
  b: '#1c1a17',
  w: '#d8d4c8',
  a: '#b04a2e'
};

// The moneyed crowd of the commercial district: a camel overcoat, a scarf that
// cost more than the coat, and shoes that have never touched a puddle.
export const PAL_RICH = {
  k: '#171310',
  h: '#2e2620',
  H: '#423830',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#1a1512',
  m: '#ab7f5c',
  c: '#7a6440',
  C: '#94805a',
  d: '#5a4a30',
  p: '#26262c',
  P: '#35353d',
  b: '#121214',
  w: '#e8dcc0',
  a: '#8a2f3a'
};

// A student with a backpack and a bright hoodie; a kid in a school jacket and
// shorts; an old woman in a faded cardigan under a headscarf; and a street
// sweeper in a hi-vis vest with a cap. Same body, different people.
export const PAL_STUDENT = {
  k: '#171310',
  h: '#2a2118',
  H: '#3b3026',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#1a1512',
  m: '#ab7f5c',
  c: '#4d7a8a',
  C: '#5f92a4',
  d: '#365a67',
  p: '#2d3a44',
  P: '#3c4b57',
  b: '#1a2630',
  w: '#e6e0d2',
  a: '#b98a4a'
};

export const PAL_KID = {
  k: '#171310',
  h: '#1f1a16',
  H: '#322a22',
  s: '#e8bd97',
  S: '#c2946c',
  e: '#1a1512',
  m: '#b5835e',
  c: '#c86a4e',
  C: '#dd8567',
  d: '#9a4c36',
  p: '#3a4a6a',
  P: '#4a5b7f',
  b: '#241a16',
  w: '#e8d8b0',
  a: '#d8b048'
};

export const PAL_OLDLADY = {
  k: '#171310',
  h: '#d8d2c6',
  H: '#e8e2d8',
  s: '#dcb693',
  S: '#bb9169',
  e: '#1a1512',
  m: '#a87a58',
  c: '#7d6f5e',
  C: '#94856f',
  d: '#5f5446',
  p: '#4a443c',
  P: '#5a544a',
  b: '#221f1a',
  w: '#efe4cd',
  a: '#9a4a6a',
  g: '#6b4a2e'
};

export const PAL_WORKER = {
  k: '#171310',
  h: '#3a2f22',
  H: '#4c3e2e',
  s: '#cf9a72',
  S: '#a8724f',
  e: '#1a1512',
  m: '#8f5f42',
  c: '#d08a2a',
  C: '#e6a340',
  d: '#a86a1c',
  p: '#3c4038',
  P: '#4c5048',
  b: '#1c1a16',
  w: '#f0f0e8',
  a: '#2f3a4a'
};

// The gang members of the black street: a dark hood, a red bandana across the
// face, and eyes that are the only bright thing in it.
export const PAL_GANG = {
  k: '#141110',
  h: '#232028',
  H: '#33303c',
  s: '#c08f68',
  S: '#966a4a',
  e: '#f0e6d2',
  m: '#8a5f44',
  c: '#35363c',
  C: '#454750',
  d: '#26272c',
  p: '#2f2b28',
  P: '#3d3934',
  b: '#131211',
  w: '#cfc6b2',
  a: '#b03a2e'
};

export const PAL_BIN = {
  k: '#171310',
  g: '#3f5b46',
  G: '#54785a',
  m: '#8f8f8c',
  w: '#2a2a28'
};

export const PAL_CAN = {
  k: '#171310',
  m: '#b9bec4',
  M: '#e2e6ea',
  r: '#b8442f'
};

export const PAL_BOTTLE = {
  k: '#171310',
  g: '#4f7a55',
  G: '#7aa97e',
  C: '#c9c2b0',
  l: '#e8e0cd'
};

export const PAL_CARD = {
  k: '#171310',
  b: '#a07c4f',
  B: '#c19a68'
};

export const PAL_NEWS = {
  k: '#171310',
  w: '#d8d2c2',
  W: '#b3ac9c',
  l: '#6b6459'
};

export const PAL_COIN = {
  k: '#171310',
  y: '#d9a83c',
  Y: '#f2d27a'
};

export const PAL_BOWL = {
  k: '#171310',
  w: '#cfc6b2',
  W: '#8f8877'
};

export const PAL_PATROL = {
  k: '#141210',
  h: '#1a2233',
  H: '#26314a',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#1a1512',
  m: '#ab7f5c',
  c: '#2c3d5c',
  C: '#3a4f74',
  d: '#1f2c44',
  p: '#232a36',
  P: '#323a48',
  b: '#101214',
  w: '#cfc6b2',
  a: '#c9b04a'
};

export const PAL_TOOL = {
  k: '#141210',
  m: '#b8bcc2',
  M: '#e8ecf0',
  g: '#8a6a44',
  c: '#6a5236',
  d: '#4c3a26'
};

// The patrol guard: a peaked cap with a bright band, a badge on the breast, a
// belt, and boots that have chased people before.
export const PAL_GUARD = {
  k: '#0f1116',
  h: '#141c2c',
  H: '#1b2b4a',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#1a1512',
  m: '#ab7f5c',
  c: '#2c3d5c',
  C: '#3a4f74',
  d: '#1f2c44',
  p: '#232a36',
  P: '#323a48',
  b: '#0c0e12',
  w: '#cfc6b2',
  a: '#c9b04a',
  y: '#e0b040'
};

export const PAL_BATON = {
  k: '#141210',
  w: '#5a4632',
  W: '#7a6047',
  g: '#3a2f24'
};

export const PAL_CRAFT = {
  k: '#141210',
  m: '#8a8f96',
  M: '#c6ccd4',
  r: '#9a5a3f',
  c: '#6a5236',
  d: '#4c3a26',
  w: '#cdc3ac',
  W: '#a89a80'
};

// The player in nicer clothes: same figure, cleaner palette.
export const PAL_PLAYER_SHIRT = {
  k: '#171310',
  h: '#4a3a2a',
  H: '#6a5236',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#191410',
  m: '#a87b58',
  c: '#8fb4d4',
  C: '#a8c8e2',
  d: '#6f92b0',
  p: '#3b4a5a',
  P: '#4c6070',
  b: '#2a2620',
  w: '#ece0cc',
  a: '#8a3f34'
};

export const PAL_PLAYER_SUIT = {
  k: '#171310',
  h: '#2a2118',
  H: '#3a2c1f',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#191410',
  m: '#a87b58',
  c: '#2f3a4a',
  C: '#40506a',
  d: '#222a36',
  p: '#26303c',
  P: '#33404f',
  b: '#141414',
  w: '#ece0cc',
  a: '#7a2f34'
};

export const PAL_PLAYER_COAT = {
  k: '#171310',
  h: '#5a3a2a',
  H: '#7a4a32',
  s: SKIN,
  S: SKIN_SHADOW,
  e: '#191410',
  m: '#a87b58',
  c: '#8a5a3f',
  C: '#a5714d',
  d: '#6a4230',
  p: '#3a332c',
  P: '#4a4238',
  b: '#1e1a16',
  w: '#d8c9a0',
  a: '#8a3f34'
};

export const PAL_ITEM_SHIRT = { k: '#141210', c: '#8fb4d4', d: '#5f7fa0' };
export const PAL_ITEM_SUIT = { k: '#141210', c: '#3a4658', d: '#26303c' };
export const PAL_ITEM_COAT = { k: '#141210', c: '#8a5a3f', d: '#6a4230' };
export const PAL_ITEM_DRUG = { k: '#141210', M: '#d8e6ea', C: '#9a7fd0' };
export const PAL_ITEM_BLUEPRINT = { k: '#141210', M: '#4a7fa0' };


// The district junk. Shapes that are close enough to an existing prop reuse
// its matrix with one of the recolours below; the rest have their own matrix.
export const PAL_VEG = { k: '#171310', g: '#4d6b32', G: '#7aa044' };
export const PAL_SNACK = { k: '#171310', w: '#e6d7b4', c: '#b8442f' };
export const PAL_WIRE = { k: '#171310', c: '#a8682e', C: '#d9a24f' };
export const PAL_STICK = { k: '#171310', b: '#6b5236' };
export const PAL_BRICK = { k: '#171310', r: '#8a4a3a', R: '#a8604a' };
export const PAL_BATTERY = { k: '#171310', M: '#5d6168', m: '#2f3236', y: '#d9a83c' };
export const PAL_CUP = { k: '#171310', w: '#efe8d8', W: '#c8bfa8', c: '#6b5a44' };

export const PAL_FLYER = { k: '#171310', w: '#f4efe2', W: '#ddd6c4', l: '#c0453a' };
export const PAL_RECEIPT = { k: '#171310', w: '#f7f3e8', W: '#ded8c8', l: '#8a8070' };
export const PAL_CLOTH = { k: '#141110', w: '#6b5a44', W: '#8a7659' };
export const PAL_WINE = { k: '#171310', C: '#8a6430', g: '#5a3f1e', G: '#7a5628', l: '#c99a52' };
export const PAL_WATER = { k: '#171310', C: '#7aa9c8', g: '#3f6a8a', G: '#5f8aa8', l: '#dce8f0' };
export const PAL_PIPE = { k: '#141210', M: '#9aa0a6', m: '#6b7178' };


// What the pickpocket brings back.
export const PAL_WALLET = { k: '#141210', b: '#6a4a30', B: '#c9a24f' };
export const PAL_PHONE = { k: '#141210', M: '#2a2d33', m: '#171a1f', C: '#6aa8c8' };
export const PAL_CIGS = { k: '#141210', w: '#f2efe6', r: '#b03a2e' };
export const PAL_SNACKBAR = { k: '#141210', w: '#c8b48a', W: '#e0cfa0', c: '#6b4a2a' };


// The black market's kit for a steadier hand.
export const PAL_GLOVE = { k: '#141210', d: '#4a3a28' };
export const PAL_BLADE = { k: '#141210', M: '#cfd6dc', m: '#9aa0a6' };
export const PAL_BOOZE = { k: '#141210', C: '#8a6430', g: '#7a2f22', G: '#9a4a30', l: '#d9a24f' };
export const PAL_PERFUME = { k: '#141210', M: '#e0c8dc', C: '#b05a9a' };
