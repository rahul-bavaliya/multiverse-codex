import { characterById } from '../content/characters';
import { Emblem } from '../components/Emblem';
import { PageTitle, Reveal } from '../components/Reveal';
import { Countdown } from './Home';
import { readingOrders } from '../content/comics';
import { titleById } from '../content/titles';
import { Poster, Headshot } from '../components/Art';
import { hasTmdb } from '../lib/tmdb';

const cast: [string, string, string?][] = [
  ['Robert Downey Jr.', 'Victor von Doom', 'doctor-doom'], ['Chris Hemsworth', 'Thor', 'thor'], ['Anthony Mackie', 'Sam Wilson', 'falcon'],
  ['Sebastian Stan', 'Bucky Barnes', 'bucky'], ['Letitia Wright', 'Shuri', 'shuri'], ['Paul Rudd', 'Scott Lang', 'ant-man'],
  ['Florence Pugh', 'Yelena Belova', 'yelena'], ['Lewis Pullman', 'Bob Reynolds', 'sentry'], ['Simu Liu', 'Shang-Chi', 'shang-chi'],
  ['Tenoch Huerta Mejía', 'Namor', 'namor'], ['Tom Hiddleston', 'Loki', 'loki'], ['Pedro Pascal', 'Reed Richards', 'mister-fantastic'],
  ['Vanessa Kirby', 'Sue Storm', 'invisible-woman'], ['Joseph Quinn', 'Johnny Storm', 'human-torch'], ['Ebon Moss-Bachrach', 'Ben Grimm', 'thing'],
  ['Patrick Stewart', 'Charles Xavier', 'professor-x'], ['Ian McKellen', 'Magneto', 'magneto'], ['James Marsden', 'Cyclops', 'cyclops'],
  ['Rebecca Romijn', 'Mystique'], ['Alan Cumming', 'Nightcrawler'], ['Channing Tatum', 'Gambit'], ['Kelsey Grammer', 'Beast'],
  ['Wyatt Russell', 'John Walker'], ['David Harbour', 'Red Guardian'], ['Hannah John-Kamen', 'Ghost'], ['Danny Ramirez', 'Joaquin Torres'], ['Winston Duke', "M'Baku"],
];

const facts = [
  ['Release', 'December 18, 2026, in theaters'], ['Directors', 'Anthony and Joe Russo'], ['Writers', 'Stephen McFeely and Michael Waldron'],
  ['Villain', 'Doctor Doom, played by Robert Downey Jr.'], ['Saga', 'Multiverse Saga, Phase 6'], ['Followed by', 'Avengers: Secret Wars (December 17, 2027)'],
];

const theories = [
  ['Doom arrives from Earth-828', 'The First Steps post-credits scene with baby Franklin hints that Doom\'s story starts in the Fantastic Four\'s retro world before crossing into the MCU.'],
  ['Incursions return', 'Universes colliding, as warned about in Multiverse of Madness, could push heroes from the MCU, Earth-828 and the Fox X-Men world into one fight.'],
  ['A road to Battleworld', 'In the comics, Doom rebuilds a dying multiverse into Battleworld. Doomsday could end on that cliffhanger to set up Secret Wars.'],
  ['Why Doom wears a familiar face', 'Fans expect the film to explain why Doom looks like Tony Stark, whether as a variant, a mask, or something stranger.'],
];

const homework = ['endgame', 'nwh', 'loki2', 'mom', 'dpw', 'thunderbolts', 'ff', 'bnw'];

export default function Doomsday() {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 h-[80vh] pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 10%, #3fae6a40, transparent 60%), radial-gradient(ellipse at 10% 30%, #1b5e2040, transparent 50%)' }} />
      <PageTitle kicker="Spotlight · In theaters December 18, 2026" title="Avengers: Doomsday">
        The next Avengers film brings heroes from several universes together against Victor von Doom. Facts are marked as confirmed; everything else is clearly labeled speculation.
      </PageTitle>
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.2fr] items-start">
        <Reveal className="panel !border-doom/40 p-6 grid gap-5">
          <Countdown big />
          <dl className="m-0 grid gap-3">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[110px_1fr] gap-3 border-b border-line pb-3"><dt className="text-mute text-[14px]">{k}</dt><dd className="m-0">{v}</dd></div>)}
          </dl>
          <p className="m-0 text-[13px] text-mute"><span className="text-doom font-semibold">Confirmed</span> via Marvel Studios announcements, including the March 2025 cast reveal.</p>
          <div className="flex flex-wrap gap-2">
            <a className="btn btn-red" href="https://www.youtube.com/results?search_query=Avengers+Doomsday+official+trailer" target="_blank" rel="noopener noreferrer">▶ Official trailers</a>
            <a className="btn btn-ghost" href="https://www.marvel.com/movies" target="_blank" rel="noopener noreferrer">Marvel.com</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="grid place-items-center relative">
          <div className="relative grid place-items-center">
            <div className="absolute size-[min(80vw,420px)] rounded-full animate-[spin_30s_linear_infinite] motion-reduce:animate-none" style={{ background: 'conic-gradient(from 0deg, transparent, #3fae6a66, transparent 30%, #3fae6a33, transparent 60%)' }} />
            {hasTmdb
              ? <div className="relative w-[min(70vw,300px)] rounded-[20px] overflow-hidden border border-doom/50" style={{ boxShadow: '0 30px 90px -20px #3fae6a99' }}>
                  <Poster t={titleById['doomsday']} className="w-full aspect-[2/3] object-cover" />
                </div>
              : <Emblem name="Victor von Doom" color="#3fae6a" size={300} />}
          </div>
          {hasTmdb && <p className="text-[12px] text-mute mt-2 mb-0">Official poster via TMDB.</p>}
          <a href="#c-doctor-doom" className="btn btn-ghost mt-4">Doctor Doom's full profile</a>
        </Reveal>
      </div>

      <section className="wrap mt-20" aria-labelledby="cast">
        <Reveal><h2 id="cast" className="text-[clamp(40px,6vw,72px)] m-0">Announced cast</h2><p className="text-mute">Names revealed by Marvel Studios. Teasers have also featured Chris Evans' Steve Rogers. Roles listed are the characters these actors have played before.</p></Reveal>
        <ul className="list-none m-0 p-0 grid gap-3 grid-cols-[repeat(auto-fill,minmax(min(100%,200px),1fr))] mt-6">
          {cast.map(([actor, role, id], i) => {
            const c = id ? characterById[id] : undefined;
            const body = <><Headshot name={actor} className="size-14" fallback={<Emblem name={role} color={c?.color ?? '#3fae6a'} size={44} />} /><span className="min-w-0"><strong className="block truncate">{actor}</strong><span className="text-mute text-[14px]">{role}</span></span></>;
            return (
              <Reveal key={actor} delay={(i % 4) * 0.04}>
                <li>{c ? <a href={`#c-${c.id}`} className="panel flex items-center gap-3 p-3 no-underline hover:border-doom">{body}</a> : <div className="panel flex items-center gap-3 p-3">{body}</div>}</li>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="wrap mt-20 grid gap-6 lg:grid-cols-2" aria-labelledby="th">
        <div>
          <Reveal><h2 id="th" className="text-[clamp(40px,6vw,64px)] m-0">Fan theories</h2>
            <p className="inline-flex items-center gap-2 rounded-full bg-gold/15 text-gold px-3 py-1 text-[13px] font-semibold">Speculation, not confirmed by Marvel</p></Reveal>
          <ul className="list-none m-0 p-0 grid gap-3 mt-4">
            {theories.map(([t, d]) => <Reveal key={t}><li className="panel p-5 border-dashed !border-gold/40"><h3 className="text-[26px] m-0">{t}</h3><p className="text-mute m-0 mt-1">{d}</p></li></Reveal>)}
          </ul>
        </div>
        <div>
          <Reveal><h2 className="text-[clamp(40px,6vw,64px)] m-0">Watch first</h2><p className="text-mute">The essentials for catching up before opening night.</p></Reveal>
          <ol className="list-none m-0 p-0 grid gap-2 mt-4">
            {homework.map((h, i) => titleById[h] && <li key={h}><a href={`#t-${h}`} className="panel flex gap-4 items-center p-4 no-underline hover:border-doom"><span className="display text-[30px] text-doom w-8">{i + 1}</span><span><strong>{titleById[h].title}</strong><span className="block text-mute text-[14px]">{titleById[h].year}</span></span></a></li>)}
          </ol>
          <Reveal className="panel p-5 mt-6"><h3 className="text-[26px] m-0">Read first: {readingOrders[0].title}</h3><p className="text-mute m-0 mt-1">{readingOrders[0].steps.join(' → ')}</p><a href="#comics" className="btn btn-ghost mt-3">All reading orders</a></Reveal>
        </div>
      </section>
    </div>
  );
}
