import { Link } from 'react-router-dom';
import { PageTitle } from '../components/ui';
import { useApp } from '../context/AppContext';

const GROUPS = ['protein', 'veg', 'fruit', 'grain', 'fat'];
const DAYS = ['water', 'plate', 'slow', 'sleep', 'flex', 'cook'];
const TEA_CARE = ['saojoao', 'alface', 'lavanda', 'tilia', 'kava', 'mulungu', 'lucialima', 'curcuma', 'louro', 'arruda'];
const MAPS = 'https://www.google.com/maps/search/?api=1&query=UBS';

function Mark({ children }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-bgTint text-magenta">
      {children}
    </span>
  );
}

function Glyph({ d }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const GLYPH = {
  protein: 'M8 4h8l1 6a5 5 0 0 1-10 0L8 4zM9 20h6',
  veg: 'M12 21V10M12 10c0-4 3-7 7-7-1 5-4 7-7 7zM12 12c0-3-3-6-7-6 1 4 4 6 7 6z',
  fruit: 'M12 8c2-3 5-3 6-2-2 1-3 3-3 5a5 5 0 1 1-6-4.8C8 5 10 4 12 3c0 2 .2 3.4 0 5z',
  grain: 'M12 21V4M8 8c2 1 2 3 0 4M16 8c-2 1-2 3 0 4M8 14c2 1 2 3 0 4M16 14c-2 1-2 3 0 4',
  fat: 'M12 21c4-3 6-6 6-9a6 6 0 0 0-12 0c0 3 2 6 6 9z',
};

export default function Dicas() {
  const { t } = useApp();
  return (
    <div>
      <PageTitle kicker={t('tips.k')} title={t('tips.t')} />
      <p className="mb-5 text-sm leading-6 text-coach">{t('tips.note')}</p>

      <h2 className="mb-3 font-display text-2xl">{t('tips.help')}</h2>
      <div className="grid gap-3 lg:grid-cols-2">
        {GROUPS.map((id) => (
          <article key={id} className="rounded-[24px] bg-white p-4 shadow-card">
            <div className="flex items-center gap-3">
              <Mark><Glyph d={GLYPH[id]} /></Mark>
              <h3 className="font-display text-xl leading-tight">{t(`tips.${id}.t`)}</h3>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {t(`tips.${id}.items`).split('|').map((item) => (
                <span key={item} className="rounded-full bg-bgTint px-3 py-1 text-xs font-medium text-carbon">{item}</span>
              ))}
            </div>
            <p className="mt-3 text-sm text-coach">{t(`tips.${id}.d`)}</p>
          </article>
        ))}
      </div>

      <section className="mt-6 rounded-[24px] bg-yellowSoft p-4 shadow-card">
        <h2 className="font-display text-2xl text-gold">{t('tips.cut')}</h2>
        <ul className="mt-3 grid gap-2">
          {[t('tips.cut1'), t('tips.cut2')].map((line) => (
            <li key={line} className="flex items-start gap-2 text-sm leading-6 text-carbon">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-gold">!</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <h2 className="mb-3 mt-6 font-display text-2xl">{t('tips.day')}</h2>
      <div className="grid gap-2">
        {DAYS.map((id) => (
          <article key={id} className="rounded-[24px] bg-white px-4 py-3 shadow-card">
            <p className="text-sm leading-6">{t(`tips.${id}`)}</p>
            {id === 'sleep' ? (
              <Link to="/bem-estar" className="mt-1 inline-block text-sm font-semibold text-magenta">{t('tips.sleepLink')}</Link>
            ) : null}
          </article>
        ))}
      </div>

      <section className="mt-6">
        <h2 className="font-display text-2xl">{t('tips.teaK')}</h2>
        <p className="mt-2 text-sm leading-6 text-coach">{t('tips.teaNote')}</p>
        <Link to="/bem-estar" className="mt-2 inline-block text-sm font-semibold text-magenta">{t('tips.teaLink')}</Link>
        <div className="mt-3 grid gap-2">
          {TEA_CARE.map((id) => (
            <article key={id} className="rounded-[24px] bg-yellowSoft px-4 py-3 shadow-card">
              <h3 className="font-display text-lg leading-tight text-gold">{t(`well.recipe.${id}`)}</h3>
              <p className="mt-1 text-sm leading-6">{t(`well.warn.${id}`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-[24px] border border-rosaCard bg-white p-4 shadow-card">
        <p className="text-sm leading-6">{t('tips.care')}</p>
        <a
          href={MAPS}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex rounded-full border border-magenta px-4 py-2 text-sm font-semibold text-magenta"
        >
          {t('tips.ubs')}
        </a>
        <p className="mt-4 text-xs text-gris">
          {t('tips.source')}{' '}
          <a href="https://www.tuasaude.com/" target="_blank" rel="noopener noreferrer" className="underline">Tua Saúde</a>
        </p>
      </section>
    </div>
  );
}
