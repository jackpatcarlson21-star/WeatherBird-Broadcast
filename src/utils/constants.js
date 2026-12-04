// --- Screens (Tabs) ---
export const SCREENS = {
  CONDITIONS: 'CONDITIONS',
  HOURLY: 'HOURLY',
  DAILY: 'DAILY',
  PRECIP: 'PRECIP',
  RADAR: 'RADAR',
  ALERTS: 'ALERTS',
  WWA: 'WWA',
  SPC: 'SPC',
  ALMANAC: 'ALMANAC',
  TRIP_WEATHER: 'TRIP_WEATHER',
  HURRICANE: 'HURRICANE',
  MODELS: 'MODELS',
  SATELLITE: 'SATELLITE',
  GARDEN: 'GARDEN',
};

// --- Christmas Theme ---
// Device-local December triggers a festive palette swap. Most of the app
// pulls its accent/background colors from the constants below, so this one
// flag recolors headers, borders, and panels app-wide without touching
// every component.
export const IS_CHRISTMAS = new Date().getMonth() === 11;

// Sidebar tabs, top to bottom. The keyboard arrows follow this order too.
export const NAV_TABS = [
  { id: SCREENS.CONDITIONS,   name: 'CURRENT'   },
  { id: SCREENS.HOURLY,       name: 'HOURLY'    },
  { id: SCREENS.DAILY,        name: '7-DAY'     },
  { id: SCREENS.RADAR,        name: 'RADAR'     },
  { id: SCREENS.SPC,          name: 'SEVERE'    },
  { id: SCREENS.ALERTS,       name: 'ALERTS'    },
  { id: SCREENS.ALMANAC,      name: 'ALMANAC'   },
  { id: SCREENS.MODELS,       name: 'MODELS'    },
  { id: SCREENS.HURRICANE,    name: 'HURRICANE' },
  { id: SCREENS.TRIP_WEATHER, name: 'TRIP'      },
  { id: SCREENS.SATELLITE,    name: 'SATELLITE' },
  { id: SCREENS.GARDEN,       name: 'GARDEN'    },
];

// --- Broadcast (auto-cycle) ---
// Seconds each screen stays up at NORMAL speed; the speed setting scales these.
export const BROADCAST_SECONDS = {
  [SCREENS.ALERTS]:     15,
  [SCREENS.CONDITIONS]: 12,
  [SCREENS.HOURLY]:     15,
  [SCREENS.DAILY]:      15,
  [SCREENS.RADAR]:      20, // give the radar loop time to play through
  [SCREENS.PRECIP]:     12,
  [SCREENS.WWA]:        12,
};
const DEFAULT_BROADCAST_SECONDS = 12;
export const getBroadcastSeconds = (screen) => BROADCAST_SECONDS[screen] ?? DEFAULT_BROADCAST_SECONDS;

// The loop shows the everyday forecast screens. Alert screens join only when
// alerts are active, and a severe warning moves Alerts to the front.
export const buildBroadcastPlaylist = ({ hasAlerts, hasWarning }) => {
  const core = [SCREENS.CONDITIONS, SCREENS.HOURLY, SCREENS.DAILY, SCREENS.RADAR, SCREENS.PRECIP];
  if (hasWarning) return [SCREENS.ALERTS, ...core, SCREENS.WWA];
  if (hasAlerts) return [...core, SCREENS.ALERTS, SCREENS.WWA];
  return core;
};

// Speed setting = multiplier on BROADCAST_SECONDS
export const BROADCAST_SPEEDS = [[0.7, 'FAST'], [1, 'NORMAL'], [1.5, 'SLOW']];

// --- Config ---
export const INITIAL_LOCATION = { name: "Lawrenceburg, KY", lat: 38.0337, lon: -84.9966 };
// MarksBeats: a free, public Icecast stream (icy-pub) of AI-generated ambient/
// chillout Christmas music — swapped in for the December theme.
const CHRISTMAS_MUSIC_URL = "https://radio.blankcdr.co.uk/listen/easyaimusic/easyaimusic_mob.mp3";
export const MUSIC_URL = IS_CHRISTMAS ? CHRISTMAS_MUSIC_URL : "https://stream.zeno.fm/0r0xa792kwzuv";
export const REFRESH_RATE_MS = 60000; // 60 seconds

// --- Colors ---
export const DARK_BLUE = IS_CHRISTMAS ? '#7A1220' : '#003366';
export const NAVY_BLUE = IS_CHRISTMAS ? '#0B1F0F' : '#001122';
export const BRIGHT_CYAN = IS_CHRISTMAS ? '#FFD700' : '#00FFFF';
export const MID_BLUE = IS_CHRISTMAS ? '#5A1420' : '#0055AA';

// --- Live Imagery URLs ---
export const RADAR_URL = "https://radar.weather.gov/ridge/standard/CONUS_loop.gif";
export const SPC_OUTLOOK_URL = "https://www.spc.noaa.gov/products/outlook/day1otlk.gif";
export const NWS_WWA_MAP_URL = "https://forecast.weather.gov/wwamap/png/US.png";
export const PLACEHOLDER_IMG = "https://placehold.co/800x400/003366/00ffff?text=UNABLE+TO+LOAD+EXTERNAL+IMAGE+FEED";

// --- NHC Hurricane Imagery ---
export const NHC_ATLANTIC_OUTLOOK_URL = "https://www.nhc.noaa.gov/xgtwo/two_atl_7d0.png";
export const NHC_PACIFIC_OUTLOOK_URL = "https://www.nhc.noaa.gov/xgtwo/two_pac_7d0.png";

// --- GOES Tropical Satellite Imagery (NESDIS CDN) ---
// Each sector: base dir URL + image size used for still and loop frames.
// Channel folder is appended at runtime: base + CH[satType] + '/' + size + '.jpg'
export const GOES_CH = {
  GEOCOLOR:   'GEOCOLOR',
  IR:         '13',
  WATERVAPOR: '09',
  AIRMASS:    'AirMass',
};
export const GOES_SECTORS = {
  atlantic: [
    { key: 'wide',      label: 'Atlantic Wide', base: 'https://cdn.star.nesdis.noaa.gov/GOES19/ABI/SECTOR/taw/', size: '900x540',   sat: 'GOES-19' },
    { key: 'caribbean', label: 'Caribbean',     base: 'https://cdn.star.nesdis.noaa.gov/GOES19/ABI/SECTOR/car/', size: '1000x1000', sat: 'GOES-19' },
    { key: 'gulf',      label: 'Gulf',          base: 'https://cdn.star.nesdis.noaa.gov/GOES19/ABI/SECTOR/mex/', size: '1000x1000', sat: 'GOES-19' },
  ],
  pacific: [
    { key: 'wide', label: 'East Pacific', base: 'https://cdn.star.nesdis.noaa.gov/GOES18/ABI/SECTOR/eep/', size: '900x540', sat: 'GOES-18' },
  ],
};

// NOAA MapServer for active tropical cyclone data (JSON queries)
// AT1-AT5 forecast points: layers 6, 32, 58, 84, 110
// EP1-EP5 forecast points: layers 136, 162, 188, 214, 240
export const NHC_MAPSERVER_BASE = "https://mapservices.weather.noaa.gov/tropical/rest/services/tropical/NHC_tropical_weather/MapServer";
export const NHC_ATLANTIC_STORM_LAYERS = [6, 32, 58, 84, 110];
export const NHC_PACIFIC_STORM_LAYERS = [136, 162, 188, 214, 240];

// --- Severe Weather Keywords ---
export const SEVERE_ALERT_KEYWORDS = [
  'Severe Thunderstorm',
  'Tornado',
  'Tropical Storm',
  'Hurricane',
  'Winter Storm',
  'Blizzard',
  'Ice Storm'
];
