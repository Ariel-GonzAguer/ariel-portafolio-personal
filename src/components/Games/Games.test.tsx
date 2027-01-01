import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { proyectosGame } from '../../data/proyectos';
import Games from './Games';

/**
 * Escapa caracteres especiales de un texto para usarlo dentro de un RegExp.
 *
 * @example
 * new RegExp(escapeRegExp('Beer Car Race'))
 * // /Beer Car Race/
 *
 * @param value - Texto a escapar.
 * @returns El texto escapado, seguro para construir un RegExp.
 */
function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('Games', () => {
  it('renderiza la sección de juegos web', () => {
    render(<Games />);
    expect(screen.getByText('Juegos web')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /juegos y experiencias interactivas/i }),
    ).toBeInTheDocument();
  });

  it('renderiza cada juego de la sección', () => {
    render(<Games />);
    for (const juego of proyectosGame) {
      expect(
        screen.getByRole('heading', { name: new RegExp(escapeRegExp(juego.nombre), 'i') }),
      ).toBeInTheDocument();
    }
  });

  it('muestra la descripción y las tecnologías de cada juego', () => {
    render(<Games />);
    for (const juego of proyectosGame) {
      expect(screen.getByText(juego.descripcion)).toBeInTheDocument();
      const lista = screen.getByRole('list', { name: `Tecnologías de ${juego.nombre}` });
      for (const tech of juego.tecnologias) {
        expect(within(lista).getByText(tech)).toBeInTheDocument();
      }
    }
  });

  it('solo muestra enlaces en las entradas con enlace público', () => {
    render(<Games />);
    const conEnlace = proyectosGame.filter((juego) => Boolean(juego.enlace));
    const demos = screen.getAllByRole('link', { name: /^abrir /i });
    expect(demos).toHaveLength(conEnlace.length);
    for (const enlace of demos) {
      expect(enlace).toHaveAttribute('target', '_blank');
      expect(enlace).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('cada enlace apunta al enlace público del juego', () => {
    render(<Games />);
    for (const juego of proyectosGame.filter((j) => Boolean(j.enlace))) {
      expect(
        screen.getByRole('link', { name: new RegExp(`abrir ${escapeRegExp(juego.nombre)}`, 'i') }),
      ).toHaveAttribute('href', juego.enlace);
    }
  });
});
