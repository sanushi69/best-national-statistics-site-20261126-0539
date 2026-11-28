// Chart data for Ten Questions. Every number below comes from the public
// source named beside it, and the year is the year the figure refers to.
// Figures are rounded for readability; an approximate value is marked with
// an "approx" note where the chart is drawn, never silently.

export const CHARTS = {
  q1: {
    type: "bar",
    title: "The five most populous countries, 2024",
    unit: "million people",
    note: "United Nations, World Population Prospects 2024",
    rows: [
      ["India", 1451],
      ["China", 1419],
      ["United States", 345],
      ["Indonesia", 284],
      ["Pakistan", 251],
    ],
  },
  q2: {
    type: "line",
    title: "Life expectancy at birth, world, 1960–2023",
    unit: "years",
    note: "World Bank, World Development Indicators",
    points: [
      [1960, 52.6],
      [1970, 58.6],
      [1980, 63.2],
      [1990, 65.4],
      [2000, 66.8],
      [2010, 70.7],
      [2019, 72.8],
      [2023, 71.4],
    ],
  },
  q3: {
    type: "bar",
    title: "Share of humanity in extreme poverty, 1990–2024",
    unit: "% of world population",
    note: "World Bank, Poverty and Inequality Platform (line: $2.15 a day, 2017 PPP)",
    rows: [
      ["1990", 36],
      ["2000", 29],
      ["2010", 16],
      ["2019", 8.4],
      ["2024", 8.5],
    ],
  },
  q4: {
    type: "bar",
    title: "Who can read and write, 2023",
    unit: "% of age group",
    note: "UNESCO Institute for Statistics, 2023 (approximate)",
    rows: [
      ["Young people (15–24)", 93],
      ["Adults (15+)", 87],
    ],
  },
  q5: {
    type: "line",
    title: "People using the internet, 2005–2023",
    unit: "% of world population",
    note: "International Telecommunication Union, Facts and Figures 2023",
    points: [
      [2005, 16],
      [2010, 29],
      [2015, 40],
      [2020, 59],
      [2023, 67],
    ],
  },
  q6: {
    type: "bar",
    title: "People facing hunger, 2019–2023",
    unit: "million people",
    note: "FAO, State of Food Security and Nutrition in the World 2024",
    rows: [
      ["2019", 690],
      ["2020", 768],
      ["2021", 828],
      ["2022", 735],
      ["2023", 733],
    ],
  },
  q7: {
    type: "line",
    title: "Global unemployment rate, 2019–2024",
    unit: "% of the labour force",
    note: "International Labour Organization, modelled estimates 2024",
    points: [
      [2019, 5.4],
      [2020, 6.5],
      [2021, 6.1],
      [2022, 5.4],
      [2023, 5.1],
      [2024, 5.0],
    ],
  },
  q8: {
    type: "bar",
    title: "Energy-related CO2 emissions, 2000–2023",
    unit: "billion tonnes",
    note: "International Energy Agency, 2023",
    rows: [
      ["2000", 23.2],
      ["2010", 30.4],
      ["2015", 32.3],
      ["2020", 31.5],
      ["2023", 37.4],
    ],
  },
  q9: {
    type: "bar",
    title: "Share of humanity living in cities, 1960–2050",
    unit: "% of world population",
    note: "United Nations, World Urbanization Prospects (2050 is a projection)",
    rows: [
      ["1960", 34],
      ["1990", 43],
      ["2010", 52],
      ["2023", 57],
      ["2050", 68],
    ],
  },
  q10: {
    type: "line",
    title: "Median age of humanity, 1960–2024",
    unit: "years",
    note: "United Nations, World Population Prospects 2024",
    points: [
      [1960, 23.5],
      [1990, 24.5],
      [2010, 28.6],
      [2024, 30.4],
    ],
  },
};
