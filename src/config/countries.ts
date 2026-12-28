import type { RegionCode } from "@/config/regions";

/** Listed first in the delivery country menu. */
export const mainCountries = ["LK", "CA", "FR", "DE"] as const;

/** ISO 3166-1 alpha-2 codes, plus XK (Kosovo). Places with no permanent residents are left out. */
const codes =
  "AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" ");
const known = new Set(codes);

export function isCountryCode(value: unknown): value is string {
  return typeof value === "string" && known.has(value);
}

const names = new Intl.DisplayNames(["en"], { type: "region" });
export const countryName = (code: string) => names.of(code) ?? code;

export const otherCountries = codes
  .filter((c) => !(mainCountries as readonly string[]).includes(c))
  .sort((a, b) => countryName(a).localeCompare(countryName(b), "en"));

/** The market whose prices apply: Sri Lanka has its own, everywhere else uses Canada's. */
export const regionForCountry = (country: string): RegionCode => (country === "LK" ? "LK" : "CA");
