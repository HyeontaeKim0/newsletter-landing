import Pisa from "@/assets/card-pisa.png";
import Fallingwater from "@/assets/card-fallingwater.png";
import SagradaFamilia from "@/assets/card-sagrada-familia.png";
import SaintBasil from "@/assets/card-saint-basils.png";
import type { StaticImageData } from "next/image";

export type Continent = "All" | "Asia" | "Europe" | "America" | "Oceania";

export const CONTINENTS: Continent[] = [
  "All",
  "Asia",
  "Europe",
  "America",
  "Oceania",
];

export type Place = {
  id: string;
  title: string;
  year: number;
  continent: Continent;
  description: string;
  imageSrc: StaticImageData;
};

export const YEAR_RANGE = { min: 1000, max: 2000 };

export const places: Place[] = [
  {
    id: "pisa",
    title: "Leaning Tower of Pisa",
    year: 1173,
    continent: CONTINENTS[2],
    description:
      "The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation. The tower is one of three structures in the Pisa's Cathedral Square (Piazza del Duomo), which includes the cathedral and Pisa Baptistry.",
    imageSrc: Pisa,
  },

  {
    id: "fallingwater",
    title: "Fallingwater",
    year: 1935,
    continent: CONTINENTS[3],
    description:
      "Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, about 70 miles (110 km) southeast of Pittsburgh in the United States, it is built partly over a waterfall on the Bear Run river. The house was designed to serve as a weekend retreat for Liliane and Edgar J. Kaufmann, the owner of Pittsburgh's Kaufmann's Department Store.",
    imageSrc: Fallingwater,
  },
  {
    id: "sagrada-familia",
    title: "Sagrada Familia",
    year: 1882,
    continent: CONTINENTS[2],
    description:
      'The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Catholic church in the world. Designed by Catalan architect Antoni Gaudí (1852–1926), in 2005 his work on Sagrada Família was added to an existing (1984) UNESCO World Heritage Site, "Works of Antoni Gaudí". On 7 November 2010, Pope Benedict XVI consecrated the church and proclaimed it a minor basilica.',
    imageSrc: SagradaFamilia,
  },
  {
    id: "saint-basil",
    title: "Saint Basil's Cathedral",
    year: 1555,
    continent: CONTINENTS[2],
    description:
      "The Cathedral of Vasily the Blessed (Russian: Собор Василия Блаженного, romanized: Sobor Vasiliya Blazhennogo), known in English as Saint Basil's Cathedral, is an Orthodox church in Red Square of Moscow, and is one of the most popular cultural symbols of Russia.",
    imageSrc: SaintBasil,
  },
];
