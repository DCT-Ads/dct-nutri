import { useEffect, useMemo, useRef, useState } from 'react';
import { PageTitle } from '../components/ui';
import { useApp } from '../context/AppContext';
import { FILTERS, FUNCTIONAL, GUIDES, MOODS, NIGHT, PROTOCOLS, RECOMMENDED } from '../data/wellness';

function daysSince(start, today) {
  const from = new Date(`${start}T12:00:00`);
  const to = new Date(`${today}T12:00:00`);
  return Math.max(0, Math.round((to - from) / 86400000));
}

function doneDays(entry, tasks, length) {
  if (!entry?.start) return 0;
  let count = 0;
  for (let day = 0; day < length; day += 1) {
    if (tasks.every((task) => entry.checks?.[`${day}:${task}`])) count += 1;
  }
  return count;
}

export default function BemEstar() {
  const { wellness, setWellness, today, language, t } = useApp();
  const board = wellness || { checkin: '', protocols: {}, night: null };
  const [filter, setFilter] = useState('all');
  const [openRecipe, setOpenRecipe] = useState(null);
  const [packed, setPacked] = useState({});
  const [guideId, setGuideId] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const offset = useRef(0);
  const track = useRef(null);
  const audioRef = useRef(null);

  const recipes = FUNCTIONAL.filter((item) => filter === 'all' || item.tags.includes(filter));
  const activeGuide = GUIDES.find((item) => item.id === guideId);
  const cues = activeGuide ? activeGuide.cues[language] || activeGuide.cues.es : [];
  const cue = useMemo(() => {
    if (!cues.length) return '';
    const hit = [...cues].reverse().find((item) => item.at <= elapsed);
    return hit?.text || cues[0].text;
  }, [cues, elapsed]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !guideId) return undefined;
    const total = (GUIDES.find((item) => item.id === guideId)?.minutes || 5) * 60;
    const timer = setInterval(() => {
      const next = audio.currentTime || 0;
      setElapsed(next);
      if (audio.ended || next >= total - 0.3) {
        offset.current = 0;
        track.current = null;
        audio.pause();
        setElapsed(0);
        setGuideId(null);
      }
    }, 400);
    return () => clearInterval(timer);
  }, [guideId]);

  useEffect(() => () => audioRef.current?.pause(), []);

  function chooseMood(id) {
    setWellness((current) => ({ ...current, checkin: id, checkinDate: today }));
  }

  function startGuide(id) {
    const audio = audioRef.current;
    if (!audio) return;
    if (guideId === id) {
      offset.current = audio.currentTime || 0;
      audio.pause();
      setGuideId(null);
      return;
    }
    const same = track.current === id;
    if (!same) {
      offset.current = 0;
      setElapsed(0);
      track.current = id;
      audio.src = `/wellness/${id}.mp3?v=rain`;
    } else if (offset.current > 0) {
      try { audio.currentTime = offset.current; } catch { /* the file is still opening */ }
    }
    setGuideId(id);
    const pending = audio.play();
    if (pending) {
      pending.catch(() => setGuideId((current) => (current === id ? null : current)));
    }
  }

  function toggleTask(protocol, task) {
    setWellness((current) => {
      const prev = current.protocols?.[protocol.id] || { start: today, checks: {} };
      const start = prev.start || today;
      const day = Math.min(protocol.days - 1, daysSince(start, today));
      const key = `${day}:${task}`;
      return {
        ...current,
        protocols: {
          ...current.protocols,
          [protocol.id]: { start, checks: { ...prev.checks, [key]: !prev.checks?.[key] } },
        },
      };
    });
  }

  function toggleNight(id) {
    setWellness((current) => {
      const sameDay = current.night?.date === today;
      const checks = sameDay ? { ...(current.night.checks || {}) } : {};
      checks[id] = !checks[id];
      return { ...current, night: { date: today, checks } };
    });
  }

  const nightChecks = board.night?.date === today ? board.night.checks || {} : {};
  const recipe = FUNCTIONAL.find((item) => item.id === openRecipe);

  return (
    <div>
      <PageTitle kicker={t('well.k')} title={t('well.t')} />

      <section className="rounded-[28px] bg-white p-4 shadow-card">
        <h2 className="font-display text-2xl leading-tight">{t('well.ask')}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {MOODS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => chooseMood(id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${board.checkin === id ? 'bg-magenta text-white' : 'bg-bgTint text-carbon'}`}
            >
              {t(`well.mood.${id}`)}
            </button>
          ))}
        </div>
        {board.checkin ? <p className="mt-3 text-sm text-coach">{t(`well.tip.${board.checkin}`)}</p> : null}
      </section>

      <h2 className="mb-3 mt-6 font-display text-2xl">{t('well.protoK')}</h2>
      <div className="grid gap-3 lg:grid-cols-3">
        {PROTOCOLS.map((protocol) => {
          const entry = board.protocols?.[protocol.id];
          const currentDay = entry?.start ? Math.min(protocol.days, daysSince(entry.start, today) + 1) : 1;
          const index = entry?.start ? Math.min(protocol.days - 1, daysSince(entry.start, today)) : 0;
          const done = doneDays(entry, protocol.tasks, protocol.days);
          const hot = RECOMMENDED[board.checkin] === protocol.id;
          return (
            <article key={protocol.id} className={`rounded-[24px] border p-4 shadow-card ${hot ? 'border-magenta bg-rosaPill' : 'border-rosaCard bg-white'}`}>
              <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#6FCF97' }}>{t('well.days', { n: protocol.days })}</p>
              <h3 className="mt-1 font-display text-xl leading-tight">{t(`well.proto.${protocol.id}.t`)}</h3>
              <p className="mt-1 text-sm text-coach">{t(`well.proto.${protocol.id}.d`)}</p>
              <p className="mt-3 text-xs font-semibold text-magentaText">{t('well.dayLine', { n: currentDay, total: protocol.days })}</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-bgTint">
                <div className="h-full rounded-full bg-magenta" style={{ width: `${Math.min(100, (done / protocol.days) * 100)}%` }} />
              </div>
              <p className="mt-1 text-[11px] text-coach">{t('well.progress', { n: done, total: protocol.days })}</p>
              <div className="mt-3 grid gap-2">
                {protocol.tasks.map((task) => {
                  const on = Boolean(entry?.checks?.[`${index}:${task}`]);
                  return (
                    <button key={task} type="button" onClick={() => toggleTask(protocol, task)} className="flex items-center gap-2 text-left text-sm">
                      <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${on ? 'border-magenta bg-magenta text-white' : 'border-rosaCard bg-white'}`}>{on ? '✓' : ''}</span>
                      <span>{t(`well.task.${task}`)}</span>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      <h2 className="mb-3 mt-6 font-display text-2xl">{t('well.recipes')}</h2>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((id) => (
          <button key={id} type="button" onClick={() => setFilter(id)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${filter === id ? 'bg-magenta text-white' : 'bg-white text-carbon shadow-card'}`}>
            {t(`well.filter.${id}`)}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        {recipes.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-[24px] bg-white shadow-card">
            <img src={item.image} alt="" className="h-36 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-display text-xl leading-tight">{t(`well.recipe.${item.id}`)}</h3>
              <p className="mt-1 text-sm text-coach">{t('well.min', { n: item.minutes })} · {t(`well.benefit.${item.id}`)}</p>
              <button type="button" onClick={() => { setOpenRecipe(item.id); setPacked({}); }} className="mt-3 rounded-full bg-magenta px-4 py-2 text-sm font-semibold text-white">
                {t('well.open')}
              </button>
            </div>
          </article>
        ))}
      </div>
      {filter === 'all' || filter === 'tea' || filter === 'sleep' ? (
        <section className="mt-3 rounded-[24px] bg-white p-4 shadow-card">
          <h3 className="font-display text-xl">{t('well.brew')}</h3>
          <div className="mt-3 grid gap-2">
            {['time', 'infuse', 'sugar', 'caffeine'].map((id) => (
              <p key={id} className="rounded-2xl bg-bg px-3 py-3 text-sm leading-6">{t(`well.brew.${id}`)}</p>
            ))}
          </div>
        </section>
      ) : null}

      <audio ref={audioRef} preload="none" />
      <h2 className="mb-3 mt-6 font-display text-2xl">{t('well.tools')}</h2>
      <div className="grid gap-3 lg:grid-cols-2 lg:items-start">
        {GUIDES.map((item) => {
          const on = guideId === item.id;
          const left = Math.max(0, Math.ceil(item.minutes - elapsed / 60));
          return (
            <article key={item.id} className="flex items-center gap-3 rounded-[24px] bg-white p-4 shadow-card">
              <button
                type="button"
                aria-label={on ? t('well.pause') : t('well.play')}
                onClick={() => startGuide(item.id)}
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-magenta text-lg text-white shadow-cta"
              >
                {on ? '❚❚' : '▶'}
              </button>
              <div className="min-w-0">
                <h3 className="font-semibold leading-tight">{t(`well.guide.${item.id}`)}</h3>
                <p className="text-sm text-coach">{on ? cue : t(`well.guide.${item.id}D`)}</p>
                <p className="mt-1 text-xs text-gris">{on ? t('well.left', { n: left }) : t('well.min', { n: item.minutes })}</p>
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-3 rounded-[24px] bg-white p-4 shadow-card">
        <h3 className="font-display text-xl">{t('well.night')}</h3>
        <p className="mt-1 text-sm text-coach">{t('well.nightLead')}</p>
        <div className="mt-3 grid gap-2">
          {NIGHT.map((id) => {
            const on = Boolean(nightChecks[id]);
            return (
              <button key={id} type="button" onClick={() => toggleNight(id)} className="flex items-center gap-3 rounded-2xl bg-bg px-3 py-3 text-left">
                <span className={`grid h-6 w-6 place-items-center rounded-full border-2 ${on ? 'border-magenta bg-magenta text-xs text-white' : 'border-rosaCard bg-white'}`}>{on ? '✓' : ''}</span>
                <span className="text-sm font-medium">{t(`well.task.${id}`)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {recipe ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-8">
          <button type="button" className="absolute inset-0 bg-carbon/40" aria-label={t('close')} onClick={() => setOpenRecipe(null)} />
          <div className="relative max-h-[85%] w-full max-w-[430px] overflow-y-auto rounded-t-[28px] bg-bg p-5 lg:max-w-lg lg:rounded-[28px]">
            <img src={recipe.image} alt="" className="h-40 w-full rounded-[20px] object-cover" />
            <h2 className="mt-3 font-display text-2xl">{t(`well.recipe.${recipe.id}`)}</h2>
            <p className="text-sm text-coach">{t('well.min', { n: recipe.minutes })} · {t(`well.yield.${recipe.id}`)} · {t(`well.benefit.${recipe.id}`)}</p>
            {t(`well.help.${recipe.id}`) !== `well.help.${recipe.id}` ? (
              <p className="mt-3 text-sm leading-6"><span className="font-semibold">{t('well.helpLabel')}</span> {t(`well.help.${recipe.id}`)}</p>
            ) : null}
            {t(`well.taste.${recipe.id}`) !== `well.taste.${recipe.id}` ? (
              <p className="mt-1 text-sm leading-6 text-coach"><span className="font-semibold text-carbon">{t('well.tasteLabel')}</span> {t(`well.taste.${recipe.id}`)}</p>
            ) : null}
            <h3 className="mb-2 mt-4 font-semibold">{t('well.ingredients')}</h3>
            <div className="grid gap-2">
              {t(`well.ing.${recipe.id}`).split('·').map((line) => {
                const name = line.trim();
                const on = packed[name];
                return (
                  <button key={name} type="button" onClick={() => setPacked((current) => ({ ...current, [name]: !current[name] }))} className="flex items-center gap-3 rounded-2xl bg-white px-3 py-3 text-left shadow-card">
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${on ? 'border-magenta bg-magenta text-[10px] text-white' : 'border-rosaCard'}`}>{on ? '✓' : ''}</span>
                    <span className="text-sm">{name}</span>
                  </button>
                );
              })}
            </div>
            <h3 className="mb-2 mt-4 font-semibold">{t('well.method')}</h3>
            <ol className="grid gap-2">
              {t(`well.step.${recipe.id}`).split('|').map((line, index) => (
                <li key={line} className="flex gap-3 rounded-2xl bg-white px-3 py-3 text-sm leading-5 shadow-card">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rosaPill text-xs font-semibold text-magenta">{index + 1}</span>
                  <span>{line.trim()}</span>
                </li>
              ))}
            </ol>
            {t(`well.warn.${recipe.id}`) !== `well.warn.${recipe.id}` ? (
              <p className="mt-4 rounded-2xl bg-yellowSoft px-3 py-3 text-sm leading-6 text-carbon">
                <span className="font-semibold text-gold">{t('well.warnLabel')} </span>
                {t(`well.warn.${recipe.id}`)}
              </p>
            ) : null}
            <button type="button" onClick={() => setOpenRecipe(null)} className="mt-4 h-12 w-full rounded-full bg-magenta font-semibold text-white">{t('close')}</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
