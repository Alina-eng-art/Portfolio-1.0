import { projects } from '@/data/projects';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function Projects() {
  return projects.map((p, i) => {
    const num = String(i + 1).padStart(2, '0');
    return (
      <section key={p.id} className={`sec ${p.side}`} id={p.id} data-name={p.name} data-node={p.node} data-tag={`NODE_${num} · ${p.name.toUpperCase()}`}>
        <article className="card pcard">
          <p className="idx">
            <span>{num} / <span data-i18n="projects.label" /></span>
            <span className="pill">{p.category}</span>
          </p>
          <div className="cover" aria-hidden="true">
            <div className="cover-bar"><i /><i /><i /><span>{new URL(p.link).host}</span></div>
            <div className="cover-body">
              {p.image ? <img src={`${base}/img/${p.image}`} alt="" loading="lazy" /> : <b>{p.mark}</b>}
            </div>
          </div>
          <h2>{p.name}</h2>
          <p data-i18n={`projects.${p.id}`} />
          <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="actions">
            <a className="btn hot" href={p.link} target="_blank" rel="noopener noreferrer" data-i18n="projects.open" />
            <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} — GitHub`}>GitHub</a>
          </div>
        </article>
      </section>
    );
  });
}
