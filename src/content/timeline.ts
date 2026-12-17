import type { TimelineEvent } from './types';

type R = [year: string, title: string, text: string, era: string];
const pub: R[] = [
  ['1939', 'Marvel Comics #1', 'Timely Publications debuts the original Human Torch and Namor the Sub-Mariner.', 'Golden Age'],
  ['1941', 'Captain America punches a dictator', 'Simon and Kirby\'s patriotic hero arrives on the cover of his first issue, months before the US enters the war.', 'Golden Age'],
  ['1961', 'The Fantastic Four #1', 'Lee and Kirby launch a family of flawed, bickering heroes. The Marvel age begins.', 'Silver Age'],
  ['1962', 'Spider-Man, Hulk and Thor', 'A single year brings Amazing Fantasy #15, The Incredible Hulk #1 and Thor\'s debut in Journey into Mystery.', 'Silver Age'],
  ['1963', 'Avengers and X-Men assemble', 'Both teams debut in September, along with Iron Man and Doctor Strange earlier that year.', 'Silver Age'],
  ['1966', 'The Galactus Trilogy', 'Galactus and the Silver Surfer bring cosmic scale. Black Panther debuts months later.', 'Silver Age'],
  ['1973', 'Thanos and The Night Gwen Stacy Died', 'Jim Starlin introduces the Mad Titan, and a Spider-Man story ends the age of innocence.', 'Bronze Age'],
  ['1975', 'All-new, all-different X-Men', 'Giant-Size X-Men #1 introduces Storm, Nightcrawler and Colossus, with Wolverine at center.', 'Bronze Age'],
  ['1984', 'Secret Wars', 'The Beyonder abducts heroes and villains to Battleworld; Spider-Man returns with a black suit.', 'Modern Age'],
  ['1991', 'The Infinity Gauntlet', 'Thanos wipes out half the universe with a snap of his fingers.', 'Modern Age'],
  ['1996', 'Marvel files for bankruptcy', 'A collapse of the speculator market forces Marvel to license characters to film studios.', 'Modern Age'],
  ['2000', 'The Ultimate Universe', 'A modern reboot line launches with Ultimate Spider-Man.', 'Modern Age'],
  ['2006', 'Civil War', 'The Superhuman Registration Act splits the heroes.', 'Modern Age'],
  ['2009', 'Disney acquires Marvel', 'Disney buys Marvel Entertainment for about four billion dollars.', 'Modern Age'],
  ['2011', 'Miles Morales debuts', 'A new Spider-Man rises in the Ultimate Universe.', 'Modern Age'],
  ['2015', 'Secret Wars (2015)', 'The multiverse ends; Doom rules Battleworld before reality is restored.', 'Modern Age'],
  ['2019', 'House of X / Powers of X', 'Mutants form a nation on Krakoa. Disney completes its Fox acquisition.', 'Modern Age'],
  ['2023', 'Ultimate Invasion', 'The Maker builds a new Ultimate Universe, Earth-6160.', 'Modern Age'],
  ['2025', 'One World Under Doom', 'Doom, now Sorcerer Supreme, declares himself ruler of Earth.', 'Modern Age'],
  ['2026', 'Avengers: Doomsday', 'Doom steps onto the big screen, played by Robert Downey Jr.', 'Modern Age'],
];
const mcu: R[] = [
  ['~1 million BC', 'The Infinity Stones', 'Six singularities from before the universe are forged into concentrated ingots.', 'Cosmic past'],
  ['965 AD', 'Asgard vs. the Frost Giants', 'Odin defeats Laufey on Earth and takes the infant Loki.', 'Ancient'],
  ['1943–45', 'Captain America\'s war', 'Steve Rogers fights Hydra and disappears in the Arctic.', 'War era'],
  ['1995', 'Carol Danvers on Earth', 'Captain Marvel meets Nick Fury and the Skrulls; the Avengers Initiative is born.', 'Cold War to 1990s'],
  ['2010', 'Iron Man reveals himself', 'Tony Stark announces his identity to the world (set around 2010).', 'Infinity Saga'],
  ['2012', 'Battle of New York', 'The Avengers repel the Chitauri invasion led by Loki.', 'Infinity Saga'],
  ['2014', 'The fall of S.H.I.E.L.D.', 'Hydra is exposed; the Guardians save Xandar.', 'Infinity Saga'],
  ['2015', 'Sokovia falls from the sky', 'Ultron is destroyed and Vision is born.', 'Infinity Saga'],
  ['2016', 'The Sokovia Accords', 'The Avengers split over oversight; Black Panther and Spider-Man arrive.', 'Infinity Saga'],
  ['2018', 'The Snap', 'Thanos erases half of all life in the universe.', 'Infinity Saga'],
  ['2023', 'The Blip reversed', 'The time heist restores the vanished; Tony Stark dies.', 'Infinity Saga'],
  ['2023', 'He Who Remains falls', 'The Sacred Timeline branches into a multiverse (outside time).', 'Multiverse Saga'],
  ['2024', 'Doors open in the multiverse', 'Peter\'s spell pulls in visitors from other universes; America Chavez is hunted.', 'Multiverse Saga'],
  ['2025', 'Ross becomes the Red Hulk', 'The Celestial Island crisis tests Sam Wilson as Captain America.', 'Multiverse Saga'],
  ['2025', 'The New Avengers', 'The Thunderbolts are rebranded after stopping the Void.', 'Multiverse Saga'],
  ['2026', 'Fisk\'s New York', 'Mayor Fisk cracks down on vigilantes.', 'Multiverse Saga'],
  ['2026', 'Brand New Day', 'A forgotten Peter Parker carries on alone.', 'Multiverse Saga'],
  ['Earth-828', 'Galactus comes to Earth-828', 'The Fantastic Four repel the devourer in a parallel world.', 'Multiverse Saga'],
  ['2026+', 'Doomsday', 'A Doom-led threat brings heroes from several universes together. (Story unconfirmed.)', 'Multiverse Saga'],
  ['2027', 'Secret Wars', 'The Multiverse Saga concludes (scheduled December 2027).', 'Multiverse Saga'],
];

export const timeline: TimelineEvent[] = [
  ...pub.map(([year, title, text, era], i) => ({ year, title, text, era, track: 'publication' as const, order: i })),
  ...mcu.map(([year, title, text, era], i) => ({ year, title, text, era, track: 'mcu' as const, order: i })),
];
