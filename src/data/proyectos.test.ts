import { describe, expect, it } from 'vitest';
import { openSource, proyectos, proyectosIA } from './proyectos';

describe('proyectos (destacados)', () => {
  it('tiene al menos 3 proyectos', () => {
    expect(proyectos.length).toBeGreaterThanOrEqual(3);
  });

  it('cada proyecto tiene los campos obligatorios completos', () => {
    for (const proyecto of proyectos) {
      expect(proyecto.id).toBeTruthy();
      expect(proyecto.nombre).toBeTruthy();
      expect(proyecto.descripcion).toBeTruthy();
      expect(proyecto.rol).toBeTruthy();
      expect(proyecto.impacto).toBeTruthy();
      expect(proyecto.enlace).toMatch(/^https?:\/\//);
      expect(proyecto.tecnologias.length).toBeGreaterThan(0);
      expect(proyecto.enfoque.length).toBeGreaterThan(0);
    }
  });

  it('si hay repositorio, apunta a un repo público específico (no al perfil)', () => {
    for (const proyecto of proyectos) {
      if (proyecto.repositorio) {
        expect(proyecto.repositorio).toMatch(/^https:\/\/github\.com\/Ariel-GonzAguer\/[\w.-]+$/);
      }
    }
  });

  it('los ids son únicos', () => {
    const ids = proyectos.map((proyecto) => proyecto.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('las imágenes apuntan a rutas públicas existentes', () => {
    for (const proyecto of proyectos) {
      expect(proyecto.img).toMatch(/^\/imagenes\//);
    }
  });
});

describe('proyectosIA', () => {
  it('incluye Mandarino, ai-code-reviewer, patchwork, crossdocq', () => {
    const ids = proyectosIA.map((proyecto) => proyecto.id);
    expect(ids).toContain('mandarino');
    expect(ids).toContain('ai-code-reviewer');
    expect(ids).toContain('patchwork');
    expect(ids).toContain('crossdocq');
  });

  it('cada entrada tiene tipo y tecnologías válidas', () => {
    for (const proyecto of proyectosIA) {
      expect(['Producto con IA', 'Chatbot LLM', 'Workflow de agentes']).toContain(proyecto.tipo);
      expect(proyecto.descripcion).toBeTruthy();
      expect(proyecto.tecnologias.length).toBeGreaterThan(0);
    }
  });

  it('los enlaces, si existen, son URLs públicas', () => {
    for (const proyecto of proyectosIA) {
      if (proyecto.enlace) {
        expect(proyecto.enlace).toMatch(/^https:\/\//);
      }
    }
  });

  it('ninguna entrada enlaza al perfil de GitHub como si fuera el código del proyecto', () => {
    for (const proyecto of [...proyectosIA, ...openSource]) {
      expect(proyecto.enlace).not.toBe('https://github.com/Ariel-GonzAguer');
    }
  });
});

describe('openSource', () => {
  it('incluye michi-router, ComidaEmergencia, miau-local-year y skills-and-agents', () => {
    const ids = openSource.map((repo) => repo.id);
    expect(ids).toContain('michi-router');
    expect(ids).toContain('comida-emergencia');
    expect(ids).toContain('miau-local-year');
    expect(ids).toContain('skills-and-agents');
  });

  it('todos los repos tienen enlace público real y descripción', () => {
    for (const repo of openSource) {
      expect(repo.nombre).toBeTruthy();
      expect(repo.descripcion).toBeTruthy();
      expect(repo.enlace).toMatch(
        /^https:\/\/github\.com\/Ariel-GonzAguer\/(michi-router|comidaEmergencia|miau-local-year|skills-and-agents)$/,
      );
      expect(repo.tecnologias.length).toBeGreaterThan(0);
    }
  });

  it('los tipos corresponden a las categorías permitidas', () => {
    const tiposPermitidos = [
      'Librería npm',
      'Aplicación open source',
      'Laboratorio de IA',
      'Skills y agentes',
    ];
    for (const repo of openSource) {
      expect(tiposPermitidos).toContain(repo.tipo);
    }
  });
});
