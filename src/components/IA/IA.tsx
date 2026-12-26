import type { ProyectoIA } from '../../data/proyectos';
import { proyectosIA } from '../../data/proyectos';
import { focusClassName } from '../../utils/a11y/a11y';
import ViewTransitionBoundary from '../ViewTransitionBoundary';
import { Link } from 'waku';

/**
 * Tarjeta de proyecto/experiencia con IA.
 *
 * @example
 * <IACard proyecto={proyectosIA[0]} />
 */
function IACard({ proyecto }: { proyecto: ProyectoIA }) {
  return (
    <article className="flex h-full flex-col border border-white/12 bg-white/3 p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red-400">
        {proyecto.tipo}
      </p>
      {proyecto.id === 'ai-code-reviewer' ? (
        <ViewTransitionBoundary name="ai-code-reviewer-title" share="ai-review-share">
          <h3 className="mt-2 text-xl font-bold">{proyecto.nombre}</h3>
        </ViewTransitionBoundary>
      ) : (
        <h3 className="mt-2 text-xl font-bold">{proyecto.nombre}</h3>
      )}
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
          {proyecto.id !== 'ai-code-reviewer' && (
            <a
              href={proyecto.enlace}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir ${proyecto.nombre} en nueva pestaña`}
              className={`inline-block bg-red-400 px-4 py-3 text-sm font-bold text-black transition hover:bg-white ${focusClassName('red')} cursor-pointer!`}
            >
              {proyecto.enlace.includes('github.com') ? 'Ver Repo' : 'Ver demo'}
              <span className="sr-only cursor-default"> de {proyecto.nombre}</span>
            </a>
          )}
          {proyecto.id === 'ai-code-reviewer' && (
            <Link
              to="/review"
              className={`inline-block border border-white px-4 py-3 text-sm font-bold transition hover:bg-white hover:text-black ${focusClassName('white')} cursor-pointer!`}
            >
              Probar aquí
            </Link>
          )}
        </div>
      )}
    </article>
  );
}

/**
 * Sección dedicada a IA: productos con LLMs, chatbots y workflows de agentes.
 *
 * @example
 * <IA />
 */
export default function IA() {
  return (
    <section
      id="ia"
      className="scroll-mt-8 border-t border-white/10 px-6 py-20"
      aria-labelledby="seccion-ia"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-semibold uppercase tracking-[0.18em] text-red-400">
          IA aplicada a producto
        </p>
        <h2 id="seccion-ia" className="mt-3 text-3xl font-bold md:text-4xl">
          IA que aporta al producto
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gris-claro">
          Diseño e integro capacidades de IA con criterios de seguridad, evaluación y experiencia de
          usuario. Los proyectos de abajo muestran cómo las llevo a productos reales.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
        {proyectosIA.map((proyecto) => (
          <IACard key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>
    </section>
  );
}
