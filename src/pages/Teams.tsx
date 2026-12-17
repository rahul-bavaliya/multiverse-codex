import { teams } from '../content/teams';
import { characterById } from '../content/characters';
import { Emblem } from '../components/Emblem';
import { PageTitle, Reveal } from '../components/Reveal';

export default function Teams() {
  return (
    <>
      <PageTitle kicker={`${teams.length} rosters`} title="Teams">The groups that assemble, split up and reunite across every era.</PageTitle>
      <div className="wrap grid gap-5 md:grid-cols-2">
        {teams.map((t, i) => (
          <Reveal key={t.id} delay={(i % 2) * 0.08}>
            <article className="panel p-6 h-full relative overflow-hidden" style={{ background: `radial-gradient(circle at 100% 0%, ${t.color}30, transparent 55%), #150f11` }}>
              <p className="m-0 text-[14px] font-semibold" style={{ color: t.color }}>{t.founded}</p>
              <h2 className="text-[44px] m-0">{t.name}</h2>
              <p className="text-mute m-0 text-[14px]">Base: {t.base}</p>
              <p className="text-[16px]">{t.summary}</p>
              <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                {t.members.map(id => characterById[id]).filter(Boolean).map(c => (
                  <li key={c.id}><a href={`#c-${c.id}`} className="flex items-center gap-2 chip no-underline !pl-1"><Emblem name={c.name} color={c.color} size={28} />{c.name}</a></li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
