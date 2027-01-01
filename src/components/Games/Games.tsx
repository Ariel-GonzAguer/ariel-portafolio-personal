import type { ProyectoGame } from '../../data/proyectos';
import { proyectosGame } from '../../data/proyectos';
import { focusClassName } from '../../utils/a11y/a11y';

/**
 * Tarjeta de juego con enlace a su demo pública.
 *
 * @example
 * <GameCard proyecto={proyectosGame[0]} />
 */
function GameCard({ proyecto }: { proyecto: ProyectoGame }) {
  return (
    <article className="flex h-full flex-col border border-white/12 bg-white/3 p-6">
      <h3 className="mt-2 text-xl font-bold">{proyecto.nombre}</h3>
      <p className="mt-3 text-gris-claro">{proyecto.descripcion}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Tecnologías de ${proyecto.nombre}`}>
        {proyecto.tecnologias.map((tech) => (
          <li key={tech} className="border border-white/15 px-2 py-1 text-xs text-white/90">
            {tech}
          </li>
        ))}
      </ul>
      {proyecto.enlace && (
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <a
            href={proyecto.enlace}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${proyecto.nombre} en nueva pestaña`}
            className={`inline-block bg-red-400 px-4 py-3 text-sm font-bold text-black transition hover:bg-white ${focusClassName('red')} cursor-pointer!`}
          >
            {proyecto.enlace.includes('github.com') ? 'Ver Repo' : 'Jugar'}
            <span className="sr-only cursor-default"> de {proyecto.nombre}</span>
          </a>
        </div>
      )}
    </article>
  );
}

/**
 * Sección de juegos web y experiencias interactivas.
 *
 * @example
 * <Games />
 */
export default function Games() {
  return (
    <section
      id="games"
      className="scroll-mt-8 border-t border-white/10 px-6 py-20"
      aria-labelledby="seccion-games"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-semibold uppercase tracking-[0.18em] text-red-400">Juegos web</p>
        <h2 id="seccion-games" className="mt-3 text-3xl font-bold md:text-4xl">
          Juegos y experiencias interactivas
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gris-claro">
          Experiencias interactivas y juegos web creadas con tecnologías modernas y en poco tiempo.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
        {proyectosGame.map((proyecto) => (
          <GameCard key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>
    </section>
  );
}
