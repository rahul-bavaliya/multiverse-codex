// Multiverse travel logs: crossings between universes, realms and time on screen and in the comics.
// Each stop is written as an original summary. `to` is a universe id from universes.ts.
export interface Stop { when: string; from: string; to: string; how: string; source: 'screen' | 'comics' }
type S = [when: string, from: string, to: string, how: string, source?: 'comics'];
const t = (rows: S[]): Stop[] => rows.map(([when, from, to, how, src]) => ({ when, from, to, how, source: src ?? 'screen' }));

export const travels: Record<string, Stop[]> = {
  'iron-man': t([
    ['1984', 'earth-616', 'battleworld', 'Taken by the Beyonder to fight on the first Battleworld in Secret Wars.', 'comics'],
    ['2015', 'earth-616', 'battleworld', 'His universe dies in the final incursion; a variant survives on Doom\'s Battleworld.', 'comics'],
    ['2023 (MCU)', 'earth-199999', 'quantum-realm', 'Rides the Quantum Realm to 2012 New York and 1970 New Jersey during the Time Heist.'],
    ['2023 (MCU)', 'quantum-realm', 'earth-199999', 'Returns with the Tesseract and Pym particles, then snaps Thanos\'s army away.'],
  ]),
  'captain-america': t([
    ['1984', 'earth-616', 'battleworld', 'Leads the heroes on the Beyonder\'s Battleworld.', 'comics'],
    ['2023 (MCU)', 'earth-199999', 'quantum-realm', 'Travels to 2012 for the Scepter and 1970 for the Tesseract.'],
    ['2023 (MCU)', 'quantum-realm', 'earth-199999', 'Returns every stone to its moment, then stays in the past with Peggy and comes back as an old man.'],
  ]),
  thor: t([
    ['1984', 'earth-616', 'battleworld', 'One of the heroes the Beyonder pulls to Battleworld.', 'comics'],
    ['2023 (MCU)', 'earth-199999', 'quantum-realm', 'Heads to Asgard in 2013 to take the Reality Stone and gets Mjolnir back.'],
    ['2026', 'earth-199999', 'earth-199999', 'Announced for Avengers: Doomsday, where heroes of several universes meet.'],
  ]),
  hulk: t([
    ['1984', 'earth-616', 'battleworld', 'Fights on the Beyonder\'s Battleworld and holds up a mountain range.', 'comics'],
    ['2023 (MCU)', 'earth-199999', 'quantum-realm', 'Visits 2012 New York and talks the Ancient One into lending the Time Stone.'],
  ]),
  'black-widow': t([['2023 (MCU)', 'earth-199999', 'quantum-realm', 'Travels with Clint to Vormir in 2014 and gives her life for the Soul Stone.']]),
  hawkeye: t([['2023 (MCU)', 'earth-199999', 'quantum-realm', 'Becomes the first human to test the time machine, then goes to Vormir.']]),
  'spider-man': t([
    ['1984', 'earth-616', 'battleworld', 'On Battleworld, finds the alien costume that becomes Venom.', 'comics'],
    ['2014', 'earth-616', 'spider-verse', 'Joins an army of Spider-People from across reality against the Inheritors.', 'comics'],
    ['2021 (MCU)', 'earth-96283', 'earth-199999', 'Strange\'s broken spell pulls in the Raimi-world Peter Parker and his villains.'],
    ['2021 (MCU)', 'earth-120703', 'earth-199999', 'The same spell brings the Amazing Spider-Man\'s Peter, who saves MJ this time.'],
    ['2021 (MCU)', 'earth-199999', 'earth-199999', 'MCU Peter has everyone forget him to seal the multiverse shut.'],
  ]),
  'miles-morales': t([
    ['2015', 'earth-1610', 'battleworld', 'Survives the collision of his universe with 616 and lands on Battleworld.', 'comics'],
    ['2015', 'battleworld', 'earth-616', 'Reborn into the prime universe, along with his family.', 'comics'],
    ['2018 (film)', 'earth-65', 'earth-1610', 'Spider-heroes from other dimensions crash into Miles\'s Brooklyn.'],
    ['2023 (film)', 'earth-1610', 'spider-verse', 'Follows Gwen to Nueva York and the Spider Society.'],
    ['2023 (film)', 'spider-verse', 'earth-42', 'Tries to go home and lands in the world the spider came from.'],
  ]),
  'spider-gwen': t([
    ['2014', 'earth-65', 'spider-verse', 'Recruited for the Spider-Verse war.', 'comics'],
    ['2018 (film)', 'earth-65', 'earth-1610', 'Pulled into Miles\'s world by Kingpin\'s collider.'],
    ['2023 (film)', 'earth-65', 'spider-verse', 'Joins the Spider Society, then leaves to help Miles.'],
  ]),
  'doctor-strange': t([
    ['2015', 'earth-616', 'battleworld', 'Becomes Doom\'s sheriff on Battleworld before turning against him.', 'comics'],
    ['2021 (MCU)', 'earth-199999', 'earth-199999', 'His memory spell goes wrong and opens the multiverse.'],
    ['2024 (MCU)', 'earth-199999', 'earth-838', 'Thrown with America Chavez into the Illuminati\'s universe.'],
    ['2024 (MCU)', 'earth-838', 'earth-199999', 'Dreamwalks through a dead variant and returns home with a third eye.'],
  ]),
  'scarlet-witch': t([
    ['2024 (MCU)', 'earth-199999', 'earth-838', 'Dreamwalks into her Earth-838 variant to reach her children.'],
    ['2024 (MCU)', 'earth-838', 'earth-199999', 'Lets go and destroys every copy of the Darkhold.'],
  ]),
  'black-panther': t([['2015', 'earth-616', 'battleworld', 'One of the Illuminati who watched the incursions end the multiverse.', 'comics']]),
  'captain-marvel': t([
    ['2015', 'earth-616', 'battleworld', 'Commands the Carol Corps on Battleworld.', 'comics'],
    ['2023 (MCU)', 'earth-199999', 'earth-199999', 'Her powers start entangling with Monica\'s and Kamala\'s; a jump point tear strands Monica in another universe.'],
  ]),
  'star-lord': t([['2015', 'earth-616', 'battleworld', 'Ends up on Battleworld and joins the resistance.', 'comics']]),
  gamora: t([['2023 (MCU)', 'earth-199999', 'earth-199999', 'The 2014 Gamora comes forward in time with Thanos and stays.']]),
  'ant-man': t([
    ['2018 (MCU)', 'earth-199999', 'quantum-realm', 'Stuck there during the Snap; five years pass in five hours.'],
    ['2023 (MCU)', 'quantum-realm', 'earth-199999', 'A rat steps on the van controls and frees him, sparking the Time Heist.'],
    ['2026 (MCU)', 'earth-199999', 'quantum-realm', 'Pulled in with his family, where he fights Kang.'],
  ]),
  wolverine: t([
    ['2014 (film)', 'earth-10005', 'earth-10005', 'Sends his mind back to 1973 to change the future.'],
    ['2024 (MCU)', 'earth-10005', 'sacred-timeline', 'Snatched from another world by Deadpool and taken to the TVA.'],
    ['2024 (MCU)', 'sacred-timeline', 'the-void', 'Pruned into the Void with Wade.'],
    ['2024 (MCU)', 'the-void', 'earth-10005', 'Ends up staying in Wade\'s world.'],
  ]),
  deadpool: t([
    ['2024 (MCU)', 'earth-10005', 'sacred-timeline', 'Captured by the TVA and offered a place in the MCU.'],
    ['2024 (MCU)', 'sacred-timeline', 'the-void', 'Pruned and meets Cassandra Nova and forgotten heroes.'],
    ['2024 (MCU)', 'the-void', 'earth-10005', 'Saves his world and his friends.'],
  ]),
  'professor-x': t([
    ['2022 (MCU)', 'earth-10005', 'earth-838', 'A variant who looks like the Fox Xavier sits on the Illuminati.'],
    ['2026', 'earth-10005', 'earth-199999', 'Patrick Stewart returns for Doomsday, implying the Fox X-Men cross into the MCU.'],
  ]),
  magneto: t([['2026', 'earth-10005', 'earth-199999', 'Ian McKellen returns for Doomsday alongside the Fox X-Men.']]),
  cyclops: t([['2026', 'earth-10005', 'earth-199999', 'James Marsden returns for Doomsday.']]),
  'mister-fantastic': t([
    ['2015', 'earth-616', 'battleworld', 'Survives the end of the multiverse in a life raft.', 'comics'],
    ['2015', 'battleworld', 'earth-616', 'Rebuilds the multiverse with his family after defeating Doom.', 'comics'],
    ['2022 (MCU)', 'earth-838', 'earth-838', 'His variant on the Illuminati is torn apart by Wanda.'],
    ['2026', 'earth-828', 'earth-199999', 'The First Family is set to leave its universe in Doomsday.'],
  ]),
  'invisible-woman': t([
    ['2015', 'earth-616', 'battleworld', 'Escapes the end of everything with Reed and the kids.', 'comics'],
    ['2026', 'earth-828', 'earth-199999', 'Joins the Doomsday crossover.'],
  ]),
  'human-torch': t([
    ['2024 (MCU)', 'other', 'the-void', 'A variant played by Chris Evans meets his end in the Void.'],
    ['2026', 'earth-828', 'earth-199999', 'Joins the Doomsday crossover.'],
  ]),
  thing: t([['2026', 'earth-828', 'earth-199999', 'Joins the Doomsday crossover.']]),
  loki: t([
    ['2012 (MCU)', 'earth-199999', 'sacred-timeline', 'Escapes with the Tesseract and is arrested by the TVA.'],
    ['2021 (MCU)', 'sacred-timeline', 'the-void', 'Pruned into the Void and meets his variants.'],
    ['2021 (MCU)', 'the-void', 'sacred-timeline', 'Reaches the Citadel at the End of Time.'],
    ['2023 (MCU)', 'sacred-timeline', 'sacred-timeline', 'Slips through time, then takes the throne to hold every branch together.'],
  ]),
  thanos: t([
    ['2023 (MCU)', 'earth-199999', 'quantum-realm', 'The 2014 Thanos follows Nebula\'s link to 2023.'],
    ['2023 (MCU)', 'quantum-realm', 'earth-199999', 'Arrives with his army and is erased by Tony\'s snap.'],
  ]),
  'doctor-doom': t([
    ['1984', 'earth-616', 'battleworld', 'Steals the Beyonder\'s power and briefly becomes a god.', 'comics'],
    ['2015', 'earth-616', 'battleworld', 'Builds Battleworld from dead universes and rules as God Emperor.', 'comics'],
    ['2026', 'earth-199999', 'earth-199999', 'Comes for the MCU in Avengers: Doomsday. Where he begins is not confirmed.'],
  ]),
  kang: t([
    ['MCU', 'quantum-realm', 'quantum-realm', 'Exiled into the Quantum Realm by his variants.'],
    ['2023 (MCU)', 'quantum-realm', 'quantum-realm', 'Defeated by the Lang family and lost there.'],
  ]),
  'he-who-remains': t([['Before time', 'sacred-timeline', 'sacred-timeline', 'Ends the multiversal war and prunes reality into one timeline.']]),
  galactus: t([
    ['The Big Bang', 'other', 'earth-616', 'Galan survives the death of the previous universe and is reborn as Galactus.', 'comics'],
    ['2025 (MCU)', 'earth-828', 'earth-828', 'Comes to devour Earth-828 and is pushed back.'],
  ]),
  'silver-surfer': t([['2025 (MCU)', 'earth-828', 'earth-828', 'Heralds Galactus to Earth-828 and then turns against him.']]),
  ultron: t([['What If...?', 'what-if', 'what-if', 'A variant takes the Infinity Stones and attacks other universes.']]),
  'green-goblin': t([
    ['2021 (MCU)', 'earth-96283', 'earth-199999', 'Pulled into the MCU by the spell.'],
    ['2021 (MCU)', 'earth-199999', 'earth-96283', 'Cured and sent home.'],
  ]),
  'doctor-octopus': t([
    ['2021 (MCU)', 'earth-96283', 'earth-199999', 'Pulled into the MCU by the spell.'],
    ['2021 (MCU)', 'earth-199999', 'earth-96283', 'Gets his inhibitor chip back and goes home.'],
  ]),
  venom: t([
    ['2021', 'sony-spider', 'earth-199999', 'The spell pulls Eddie and the symbiote into the MCU.'],
    ['2021', 'earth-199999', 'sony-spider', 'Sent home, leaving a piece of the symbiote behind.'],
  ]),
  blade: t([['2024 (MCU)', 'other', 'the-void', 'A forgotten Blade turns up among the pruned in the Void.']]),
  'shang-chi': t([['2026', 'earth-199999', 'earth-199999', 'Announced for Doomsday.']]),
};
