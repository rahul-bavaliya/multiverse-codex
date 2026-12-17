import type { Comic, ReadingOrder } from './types';
export const comics: Comic[] = [
  { id: 'ff-1', title: 'The Fantastic Four #1', years: '1961', writer: 'Stan Lee', artist: 'Jack Kirby', why: 'The book that launched the Marvel age with a squabbling family instead of perfect heroes.', tags: ['Origins', 'Fantastic Four'] },
  { id: 'af-15', title: 'Amazing Fantasy #15', years: '1962', writer: 'Stan Lee', artist: 'Steve Ditko', why: 'Spider-Man\'s eleven-page debut, and the moral that power brings responsibility.', tags: ['Origins', 'Spider-Man'] },
  { id: 'galactus', title: 'The Galactus Trilogy (FF #48–50)', years: '1966', writer: 'Stan Lee', artist: 'Jack Kirby', why: 'Cosmic scale arrives: Galactus, the Silver Surfer and the Watcher.', tags: ['Cosmic', 'Fantastic Four'] },
  { id: 'kree-skrull', title: 'The Kree-Skrull War', years: '1971–72', writer: 'Roy Thomas', artist: 'Neal Adams, John & Sal Buscema', why: 'The first great Avengers space epic and the template for Secret Invasion.', tags: ['Cosmic', 'Avengers'] },
  { id: 'dark-phoenix', title: 'The Dark Phoenix Saga', years: '1980', writer: 'Chris Claremont', artist: 'John Byrne', why: 'The X-Men story that shows what absolute power does to someone you love.', tags: ['X-Men'] },
  { id: 'born-again', title: 'Daredevil: Born Again', years: '1986', writer: 'Frank Miller', artist: 'David Mazzucchelli', why: 'Kingpin learns Matt\'s identity and tears his life apart. The core of the 2025 series.', tags: ['Street level'] },
  { id: 'secret-wars-84', title: 'Secret Wars', years: '1984–85', writer: 'Jim Shooter', artist: 'Mike Zeck', why: 'Heroes and villains are abducted to Battleworld by the Beyonder. Doom steals godhood.', tags: ['Event', 'Doom'] },
  { id: 'infinity-gauntlet', title: 'The Infinity Gauntlet', years: '1991', writer: 'Jim Starlin', artist: 'George Pérez, Ron Lim', why: 'Thanos snaps away half of the universe, the blueprint for the MCU\'s Infinity War.', tags: ['Cosmic', 'Event'] },
  { id: 'ultimates', title: 'The Ultimates', years: '2002–04', writer: 'Mark Millar', artist: 'Bryan Hitch', why: 'Widescreen, modern Avengers whose look shaped the first MCU films.', tags: ['Ultimate', 'Avengers'] },
  { id: 'civil-war', title: 'Civil War', years: '2006–07', writer: 'Mark Millar', artist: 'Steve McNiven', why: 'Registration splits the heroes into two camps led by Cap and Iron Man.', tags: ['Event', 'Avengers'] },
  { id: 'annihilation', title: 'Annihilation', years: '2006', writer: 'Keith Giffen', artist: 'Various', why: 'Revives Marvel\'s cosmic line and sets up the modern Guardians.', tags: ['Cosmic'] },
  { id: 'hawkeye-fraction', title: 'Hawkeye', years: '2012–15', writer: 'Matt Fraction', artist: 'David Aja', why: 'Clint and Kate Bishop on their days off. The direct inspiration for the Disney+ series.', tags: ['Street level'] },
  { id: 'ms-marvel', title: 'Ms. Marvel: No Normal', years: '2014', writer: 'G. Willow Wilson', artist: 'Adrian Alphona', why: 'Kamala Khan\'s funny, warm and grounded debut.', tags: ['Origins'] },
  { id: 'secret-wars-15', title: 'Secret Wars', years: '2015–16', writer: 'Jonathan Hickman', artist: 'Esad Ribić', why: 'The multiverse dies and Doom builds Battleworld. Likely essential homework for the next Avengers films.', tags: ['Event', 'Doom', 'Multiverse'] },
  { id: 'spider-verse', title: 'Spider-Verse', years: '2014–15', writer: 'Dan Slott', artist: 'Olivier Coipel', why: 'Every Spider-hero teams up against the Inheritors.', tags: ['Multiverse', 'Spider-Man'] },
  { id: 'immortal-hulk', title: 'The Immortal Hulk', years: '2018–21', writer: 'Al Ewing', artist: 'Joe Bennett', why: 'A horror story about Banner\'s mind and death itself.', tags: ['Horror'] },
  { id: 'house-of-x', title: 'House of X / Powers of X', years: '2019', writer: 'Jonathan Hickman', artist: 'Pepe Larraz, R.B. Silva', why: 'Mutants build a nation on the living island of Krakoa.', tags: ['X-Men'] },
  { id: 'one-world-under-doom', title: 'One World Under Doom', years: '2025', writer: 'Ryan North', artist: 'R.B. Silva', why: 'Victor von Doom, now Sorcerer Supreme, declares himself ruler of Earth.', tags: ['Event', 'Doom'] },
];
export const readingOrders: ReadingOrder[] = [
  { id: 'doom', title: 'Road to Doomsday', blurb: 'Get to know Victor von Doom before the big screen version arrives.', steps: ['Fantastic Four #5 (1962)', 'Doctor Strange & Doctor Doom: Triumph and Torment (1989)', 'Books of Doom (2005)', 'Secret Wars (2015)', 'Infamous Iron Man (2016)', 'Blood Hunt (2024)', 'One World Under Doom (2025)'] },
  { id: 'cosmic', title: 'Infinity Primer', blurb: 'The cosmic arc the MCU\'s Infinity Saga was built on.', steps: ['Warlock (Starlin, 1975)', 'The Thanos Quest (1990)', 'The Infinity Gauntlet (1991)', 'The Infinity War (1992)', 'Infinity (Hickman, 2013)'] },
  { id: 'spidey', title: 'Spider-Man Essentials', blurb: 'From the bite to the multiverse.', steps: ['Amazing Fantasy #15', 'The Night Gwen Stacy Died', "Kraven's Last Hunt", 'Ultimate Spider-Man #1–13', 'Superior Spider-Man', 'Spider-Verse'] },
  { id: 'mutant', title: 'Mutant Starter', blurb: 'Five landmark runs for new X-Men readers.', steps: ['Giant-Size X-Men #1', 'The Dark Phoenix Saga', 'Days of Future Past', 'New X-Men (Morrison)', 'House of X / Powers of X'] },
];
