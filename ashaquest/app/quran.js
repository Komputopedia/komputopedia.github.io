// The 114 surahs: Indonesian transliteration and number of ayat (total 6236).
export const SURAH = [
  ["Al-Fatihah", 7], ["Al-Baqarah", 286], ["Ali 'Imran", 200], ["An-Nisa'", 176], ["Al-Ma'idah", 120], ["Al-An'am", 165],
  ["Al-A'raf", 206], ["Al-Anfal", 75], ["At-Taubah", 129], ["Yunus", 109], ["Hud", 123], ["Yusuf", 111], ["Ar-Ra'd", 43],
  ["Ibrahim", 52], ["Al-Hijr", 99], ["An-Nahl", 128], ["Al-Isra'", 111], ["Al-Kahf", 110], ["Maryam", 98], ["Taha", 135],
  ["Al-Anbiya'", 112], ["Al-Hajj", 78], ["Al-Mu'minun", 118], ["An-Nur", 64], ["Al-Furqan", 77], ["Asy-Syu'ara'", 227],
  ["An-Naml", 93], ["Al-Qasas", 88], ["Al-'Ankabut", 69], ["Ar-Rum", 60], ["Luqman", 34], ["As-Sajdah", 30], ["Al-Ahzab", 73],
  ["Saba'", 54], ["Fatir", 45], ["Yasin", 83], ["As-Saffat", 182], ["Sad", 88], ["Az-Zumar", 75], ["Gafir", 85], ["Fussilat", 54],
  ["Asy-Syura", 53], ["Az-Zukhruf", 89], ["Ad-Dukhan", 59], ["Al-Jasiyah", 37], ["Al-Ahqaf", 35], ["Muhammad", 38], ["Al-Fath", 29],
  ["Al-Hujurat", 18], ["Qaf", 45], ["Az-Zariyat", 60], ["At-Tur", 49], ["An-Najm", 62], ["Al-Qamar", 55], ["Ar-Rahman", 78],
  ["Al-Waqi'ah", 96], ["Al-Hadid", 29], ["Al-Mujadalah", 22], ["Al-Hasyr", 24], ["Al-Mumtahanah", 13], ["As-Saff", 14],
  ["Al-Jumu'ah", 11], ["Al-Munafiqun", 11], ["At-Tagabun", 18], ["At-Talaq", 12], ["At-Tahrim", 12], ["Al-Mulk", 30], ["Al-Qalam", 52],
  ["Al-Haqqah", 52], ["Al-Ma'arij", 44], ["Nuh", 28], ["Al-Jinn", 28], ["Al-Muzzammil", 20], ["Al-Muddassir", 56], ["Al-Qiyamah", 40],
  ["Al-Insan", 31], ["Al-Mursalat", 50], ["An-Naba'", 40], ["An-Nazi'at", 46], ["'Abasa", 42], ["At-Takwir", 29], ["Al-Infitar", 19],
  ["Al-Mutaffifin", 36], ["Al-Insyiqaq", 25], ["Al-Buruj", 22], ["At-Tariq", 17], ["Al-A'la", 19], ["Al-Gasyiyah", 26], ["Al-Fajr", 30],
  ["Al-Balad", 20], ["Asy-Syams", 15], ["Al-Lail", 21], ["Ad-Duha", 11], ["Asy-Syarh", 8], ["At-Tin", 8], ["Al-'Alaq", 19], ["Al-Qadr", 5],
  ["Al-Bayyinah", 8], ["Az-Zalzalah", 8], ["Al-'Adiyat", 11], ["Al-Qari'ah", 11], ["At-Takasur", 8], ["Al-'Asr", 3], ["Al-Humazah", 9],
  ["Al-Fil", 5], ["Quraisy", 4], ["Al-Ma'un", 7], ["Al-Kausar", 3], ["Al-Kafirun", 6], ["An-Nasr", 3], ["Al-Lahab", 5], ["Al-Ikhlas", 4],
  ["Al-Falaq", 5], ["An-Nas", 6],
];
export const surahName = (n) => (SURAH[n - 1] || [""])[0];
export const ayatCount = (n) => (SURAH[n - 1] || [0, 0])[1];

const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
/** Surahs matching a name fragment ("mulk", "al mulk") or a number ("67"). */
export function searchSurah(q) {
  const t = plain(q);
  if (!t) return [];
  if (/^\d+$/.test(t)) { const n = Number(t); return n >= 1 && n <= 114 ? [n] : []; }
  return SURAH.map((s, i) => i + 1).filter((n) => plain(surahName(n)).includes(t) || plain(surahName(n).replace(/^(al|an|ar|as|asy|at|az|ad)-/i, "")).startsWith(t));
}

/** Where to continue after the last recorded position: the next ayat, or the next surah. */
export function nextPosition(last) {
  if (!last) return null;
  if (last.to < ayatCount(last.surah)) return { surah: last.surah, from: last.to + 1 };
  return last.surah < 114 ? { surah: last.surah + 1, from: 1 } : null;
}

export const JUZ_AMMA = Array.from({ length: 37 }, (_, i) => 78 + i); // 78-114

// First ayat (counted 1..6236 through the whole Quran) of each page of the Madani mushaf, pages 1-604, plus an end marker.
// From quran-meta 7.0.0 (MIT, Huseyn Guliyev), Hafs PageList.
const PAGE_START = [1,8,13,24,32,37,45,56,65,69,77,84,91,96,101,109,113,120,127,134,142,149,153,161,171,177,184,189,194,198,204,210,218,223,227,232,238,241,245,253,256,260,264,267,272,277,282,289,290,294,303,309,316,323,331,339,346,355,364,371,377,385,394,402,409,415,426,434,442,447,451,459,467,474,480,488,494,500,505,508,513,517,520,527,531,538,545,553,559,568,573,580,585,588,595,599,607,615,621,628,634,641,648,656,664,669,672,675,679,683,687,693,701,706,711,715,720,727,734,740,746,752,759,765,773,778,783,790,798,808,817,825,834,842,849,858,863,871,880,884,891,900,908,914,921,927,932,936,941,947,955,966,977,985,992,998,1006,1012,1022,1028,1036,1042,1050,1059,1075,1085,1092,1098,1104,1110,1114,1118,1125,1133,1142,1150,1161,1169,1177,1186,1194,1201,1206,1213,1222,1230,1236,1242,1249,1256,1262,1267,1272,1276,1283,1290,1297,1304,1308,1315,1322,1329,1335,1342,1347,1353,1358,1365,1371,1379,1385,1390,1398,1407,1418,1426,1435,1443,1453,1462,1471,1479,1486,1493,1502,1511,1519,1527,1536,1545,1555,1562,1571,1582,1591,1601,1611,1619,1627,1634,1640,1649,1660,1666,1675,1683,1692,1700,1708,1713,1721,1726,1736,1742,1750,1756,1761,1769,1775,1784,1793,1803,1818,1834,1854,1873,1893,1908,1916,1928,1936,1944,1956,1966,1974,1981,1989,1995,2004,2012,2020,2030,2037,2047,2057,2068,2079,2088,2096,2105,2116,2126,2134,2145,2156,2161,2168,2175,2186,2194,2202,2215,2224,2238,2251,2262,2276,2289,2302,2315,2327,2346,2361,2386,2400,2413,2425,2436,2447,2462,2474,2484,2494,2508,2519,2528,2541,2556,2565,2574,2585,2596,2601,2611,2619,2626,2634,2642,2651,2660,2668,2674,2691,2701,2716,2733,2748,2763,2778,2792,2802,2812,2819,2823,2828,2835,2845,2850,2853,2858,2867,2876,2888,2899,2911,2923,2933,2952,2972,2993,3016,3044,3069,3092,3116,3139,3160,3173,3182,3195,3204,3215,3223,3236,3248,3258,3266,3274,3281,3288,3296,3303,3312,3323,3330,3337,3347,3355,3364,3371,3379,3386,3393,3404,3415,3425,3434,3442,3451,3460,3470,3481,3489,3498,3504,3515,3524,3534,3540,3549,3556,3564,3569,3577,3584,3588,3596,3607,3614,3621,3629,3638,3646,3655,3664,3672,3679,3691,3699,3705,3718,3733,3746,3760,3776,3789,3813,3840,3865,3891,3915,3942,3971,3987,3997,4013,4032,4054,4064,4069,4080,4090,4099,4106,4115,4126,4133,4141,4150,4159,4167,4174,4183,4192,4200,4211,4219,4230,4239,4248,4257,4265,4273,4283,4288,4295,4304,4317,4324,4336,4348,4359,4373,4386,4399,4415,4433,4454,4474,4487,4496,4506,4516,4525,4531,4539,4546,4557,4565,4575,4584,4593,4599,4607,4612,4617,4624,4631,4646,4666,4682,4706,4727,4750,4767,4785,4811,4829,4853,4874,4896,4918,4942,4969,4996,5030,5056,5079,5087,5094,5100,5105,5111,5116,5126,5130,5136,5143,5151,5156,5162,5169,5178,5186,5193,5200,5209,5218,5223,5230,5237,5242,5254,5268,5287,5314,5332,5358,5386,5415,5430,5448,5461,5476,5495,5513,5543,5571,5597,5617,5642,5673,5703,5728,5759,5801,5830,5855,5883,5910,5932,5964,5994,6017,6044,6073,6099,6126,6138,6156,6177,6194,6208,6222,6237];
const SURAH_START = SURAH.reduce((acc, s, i) => (acc.push(acc[i] + s[1]), acc), [1]); // ayat number of each surah's first ayat
const ayahId = (surah, ayah) => SURAH_START[surah - 1] + ayah - 1;
function pageOfId(id) { let lo = 0, hi = 603; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (PAGE_START[m] <= id) lo = m; else hi = m - 1; } return lo + 1; }

/** Mushaf page (1-604) an ayat is on. */
export const pageOf = (surah, ayah) => pageOfId(ayahId(surah, ayah));
/** Number of ayat in a recorded range. */
export const ayatIn = (q) => (q?.surah ? Math.max(0, q.to - q.from + 1) : 0);
/** Pages read for an ayat range: each page counts by the share of its ayat that were read. */
export function pagesRead(q) {
  if (!q?.surah) return 0;
  const a = ayahId(q.surah, q.from), b = ayahId(q.surah, q.to);
  let total = 0;
  for (let p = pageOfId(a); p <= pageOfId(b); p++) {
    const s = PAGE_START[p - 1], e = PAGE_START[p] - 1; // ayat on this page
    total += (Math.min(b, e) - Math.max(a, s) + 1) / (e - s + 1);
  }
  return total;
}
/** Round pages to the activity's step (1 or 0.5), at least one step. */
export const roundPages = (pages, step) => Math.max(step, Math.round(pages / step) * step);
