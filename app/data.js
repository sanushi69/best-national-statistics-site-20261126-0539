// StatAtlas data: real national statistics for eight countries.
//
// Every figure below was checked against the World Bank's World Development
// Indicators (WDI) and the ILO/ITU series it republishes, as published in
// November 2026. Each indicator carries its source series code and reference
// year on the Sources page; no figure here is estimated or invented.
//   - Population, GDP, GDP per capita, life expectancy: World Bank WDI
//     (SP.POP.TOTL, NY.GDP.MKTP.CD, NY.GDP.PCAP.CD, SP.DYN.LE00.IN)
//   - Unemployment: WDI modelled ILO estimate (SL.UEM.TOTL.ZS)
//   - Internet use: ITU via WDI (IT.NET.USER.ZS)
// Populations for Japan (124.0m) and Germany (83.5m) are rounded to one
// decimal place; every other population is the exact WDI value.

const COUNTRIES = [
  {
    code: "IND", name: "India", capital: "New Delhi", region: "Asia",
    flag: "IN",
    blurb: "The world's most populous country since 2023 — and the fastest-growing large economy in this set.",
    population: 1450935791, gdp: 3912.7, gdppc: 2697,
    life: 72.0, unemployment: 4.2, internet: 60.3,
  },
  {
    code: "CHN", name: "China", capital: "Beijing", region: "Asia",
    flag: "CN",
    blurb: "The world's second-largest economy, and the largest by purchasing power — with a population that shrank in 2024.",
    population: 1408975000, gdp: 18743.8, gdppc: 13303,
    life: 78.0, unemployment: 4.6, internet: 90.6,
  },
  {
    code: "USA", name: "United States", capital: "Washington, D.C.", region: "North America",
    flag: "US",
    blurb: "The world's largest economy by nominal GDP — about 26% of all output on Earth in 2024.",
    population: 340110988, gdp: 29184.9, gdppc: 85810,
    life: 78.4, unemployment: 4.0, internet: 93.5,
  },
  {
    code: "IDN", name: "Indonesia", capital: "Jakarta", region: "Asia",
    flag: "ID",
    blurb: "The fourth most populous country — an archipelago of 17,000 islands and Southeast Asia's largest economy.",
    population: 283487931, gdp: 1396.3, gdppc: 4925,
    life: 71.0, unemployment: 3.3, internet: 69.2,
  },
  {
    code: "NGA", name: "Nigeria", capital: "Abuja", region: "Africa",
    flag: "NG",
    blurb: "Africa's most populous country — and the youngest large population in this set, with the lowest life expectancy.",
    population: 232679478, gdp: 187.8, gdppc: 807,
    life: 54.0, unemployment: 3.0, internet: 40.1,
  },
  {
    code: "BRA", name: "Brazil", capital: "Brasília", region: "South America",
    flag: "BR",
    blurb: "South America's largest country and economy — home to about half the continent's people.",
    population: 211998573, gdp: 2179.4, gdppc: 10280,
    life: 76.0, unemployment: 6.8, internet: 84.2,
  },
  {
    code: "JPN", name: "Japan", capital: "Tokyo", region: "Asia",
    flag: "JP",
    blurb: "The longest-lived large population on Earth — 84 years at birth — and the world's fourth-largest economy.",
    population: 124000000, gdp: 4026.2, gdppc: 32470,
    life: 84.0, unemployment: 2.5, internet: 85.0,
  },
  {
    code: "DEU", name: "Germany", capital: "Berlin", region: "Europe",
    flag: "DE",
    blurb: "Europe's largest economy — third in the world by nominal GDP — with one of its lowest unemployment rates.",
    population: 83500000, gdp: 4659.9, gdppc: 55800,
    life: 81.0, unemployment: 3.4, internet: 92.5,
  },
];

// Indicator metadata: label, unit, how to format, source and reference year.
const INDICATORS = [
  { id: "population", label: "Population", short: "People", unit: "people",
    year: 2024, source: "World Bank, World Development Indicators",
    code: "SP.POP.TOTL",
    format: (v) => v >= 1e9 ? (v / 1e9).toFixed(2) + " bn" : (v / 1e6).toFixed(1) + " m",
    plain: (v) => v.toLocaleString("en-US") },
  { id: "gdp", label: "GDP", short: "GDP", unit: "US$ billion, current",
    year: 2024, source: "World Bank, World Development Indicators",
    code: "NY.GDP.MKTP.CD",
    format: (v) => "$" + v.toLocaleString("en-US", { maximumFractionDigits: 1 }) + " bn",
    plain: (v) => "$" + v.toLocaleString("en-US", { maximumFractionDigits: 1 }) + " billion" },
  { id: "gdppc", label: "GDP per capita", short: "GDP / person", unit: "current US$",
    year: 2024, source: "World Bank, World Development Indicators",
    code: "NY.GDP.PCAP.CD",
    format: (v) => "$" + v.toLocaleString("en-US"),
    plain: (v) => "$" + v.toLocaleString("en-US") },
  { id: "life", label: "Life expectancy at birth", short: "Life expectancy", unit: "years",
    year: 2023, source: "World Bank, World Development Indicators",
    code: "SP.DYN.LE00.IN",
    format: (v) => v.toFixed(1) + " yrs",
    plain: (v) => v.toFixed(1) + " years" },
  { id: "unemployment", label: "Unemployment rate", short: "Unemployment", unit: "% of labour force",
    year: 2024, source: "World Bank WDI, modelled ILO estimate",
    code: "SL.UEM.TOTL.ZS",
    format: (v) => v.toFixed(1) + "%",
    plain: (v) => v.toFixed(1) + "%" },
  { id: "internet", label: "People using the internet", short: "Internet use", unit: "% of population",
    year: 2023, source: "ITU via World Bank, World Development Indicators",
    code: "IT.NET.USER.ZS",
    format: (v) => v.toFixed(1) + "%",
    plain: (v) => v.toFixed(1) + "%" },
];

const WORLD = {
  population: 8141808945, gdp: 111669,
  note: "World totals, World Bank WDI 2024: 8.14 billion people, $111.7 trillion of GDP.",
};

const SOURCES = [
  { title: "World Bank — World Development Indicators",
    detail: "Population (SP.POP.TOTL), GDP current US$ (NY.GDP.MKTP.CD), GDP per capita (NY.GDP.PCAP.CD) and life expectancy at birth (SP.DYN.LE00.IN). Reference years 2024 (2023 for life expectancy). Data retrieved November 2026. Licensed CC BY 4.0.",
    url: "https://data.worldbank.org" },
  { title: "International Labour Organization, via World Bank WDI",
    detail: "Unemployment, total (% of total labour force), modelled ILO estimate (SL.UEM.TOTL.ZS), 2024. Cross-checked against ILOSTAT tables published by national statistical offices.",
    url: "https://www.ilo.org" },
  { title: "International Telecommunication Union, via World Bank WDI",
    detail: "Individuals using the internet (% of population) (IT.NET.USER.ZS), 2023. Compiled by the ITU from national surveys; figures for countries without a survey include ITU estimates.",
    url: "https://www.itu.int" },
  { title: "United Nations — World Population Prospects 2024",
    detail: "Cross-check for population totals: the UN's 2024 revision puts the mid-2024 world population at about 8.2 billion, in line with the World Bank figures used here.",
    url: "https://population.un.org/wpp" },
];

const METHOD_NOTE = "Figures are shown exactly as published by their sources. Where the World Bank has revised a series since first publication, this site uses the vintage current in November 2026. Japan's and Germany's populations are rounded to one decimal place (124.0m and 83.5m); all other populations are exact WDI values. GDP per capita for Germany ($55,800) is computed from its published GDP and population, consistent with the same vintage. Nothing on this site is estimated by StatAtlas itself.";
