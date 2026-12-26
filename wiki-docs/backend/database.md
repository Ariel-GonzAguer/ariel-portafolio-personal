# Modelos de datos y base de datos

## `src/data/proyectos.ts` — Single source of truth

Este archivo es la **única fuente de verdad** para los datos del portafolio. Los componentes solo consumen y renderizan; la lógica de negocio o persistencia no reside aquí.

### Interfaces definidas

#### `Proyecto` — Proyectos destacados (no IA)

```typescript
export interface Proyecto {
  id: string; // Identificador único (ej: 'superkeg', 'gluten-corp')
  nombre: string; // Nombre del proyecto
  descripcion: string; // Descripción corta
  tecnologias: string[]; // Tecnologías usadas (ej: ['React', 'Zustand', 'Firebase'])
  enlace: string; // URL de demo (siempre https://...)
  repositorio?: string; // URL del repositorio público (opcional, solo cuando código es público)
  rol: string; // Rol del autor (ej: 'Product Engineer', 'Frontend/Product Engineer')
  impacto: string; // Impacto real del proyecto
  enfoque: string[]; // Enfoques principales (ej: ['SaaS', 'Estado global', 'UX operativa'])
  img: string; // Ruta de imagen (/imagenes/proyectos/...)
  lang: 'es' | 'en'; // Idioma del proyecto
}
```

#### `ProyectoIA` — Experiencias con IA/LLM

```typescript
export interface ProyectoIA {
  id: string;
  nombre: string;
  tipo: 'Producto con IA' | 'Chatbot LLM' | 'Workflow de agentes';
  descripcion: string;
  tecnologias: string[];
  enlace?: string; // Solo si es público
}
```

#### `RepoOpenSource` — Repositorios públicos verificables

```typescript
export interface RepoOpenSource {
  id: string;
  nombre: string;
  tipo: 'Librería npm' | 'Aplicación open source' | 'Laboratorio de IA' | 'Skills y agentes';
  descripcion: string;
  tecnologias: string[];
  enlace: string;
  licencia?: string; // Ej: 'MIT + Commons Clause'
}
```

### Datos existentes

#### `proyectos` (7 productos reales)

| ID                   | Nombre             | Tecnologías                        | Enfoque                           | Impacto                                                                                                                   |
| -------------------- | ------------------ | ---------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `superkeg`           | SUPER KEG          | React, Zustand, Waku, Firebase     | SaaS, Estado global, UX operativa | Producto SaaS real en uso diario: dominio operativo complejo, inventario en tiempo real y flujos de estado avanzados.     |
| `gluten-corp`        | Gluten Corp        | React, Zustand, Sonner, Pocketbase | Flujo de compra, Estado global    | Arquitectura de estado compleja con flujo de compra completo e integración bidireccional con panel administrativo propio. |
| `shuttle506`         | Shuttle 506        | Astro, React, EmailJS              | SEO, Conversión, Performance      | Alta performance y flujo de conversión directo que genera contactos reales para el negocio.                               |
| `pasaporte`          | Pasaporte.app      | Waku, TailwindCSS, QRCode, Motion  | QR, Mobile-first, Eventos         | Producto físico-digital: integración QR y UX mobile-first pensada para miles de asistentes por evento.                    |
| `michicards`         | MichiCards         | Waku, React, Firebase, QR + WebRTC | PWA, P2P, Juego                   | Juego coleccionable en producción: transferencias P2P con QR y WebRTC DataChannel, límites diarios en Netlify Blobs y PWA.|
| `estado-de-la-birra` | Estado de la Birra | Waku, React, PocketBase, Tailwind  | Encuesta, PocketBase, Seguridad   | Producto para un gremio real: backend PocketBase en VPS propia con hooks de validación, consentimientos y control antiabuso.|
| `boucardi`           | Boucardi           | Waku, React, Firebase, Zustand     | SaaS, Multi-tenant, Realtime      | Producto SaaS en producción: datos en tiempo real con Firestore, roles por equipo, CLI de administración y backups automáticos.|

#### `proyectosIA` (7 experiencias con IA)

| ID                   | Nombre                        | Tipo                | Tecnologías                                 | Enlace                                                   |
| -------------------- | ----------------------------- | ------------------- | ------------------------------------------- | -------------------------------------------------------- |
| `monthly-cat-friend` | Monthly Cat Friend            | Producto con IA     | OpenAI SDK, Waku, Firebase, PWA             | (privado)                                                |
| `mandarino`          | Mandarino                     | Chatbot LLM         | OpenAI API, Netlify Functions, React        | https://gatorojolab.com                                  |
| `skills-agentes`     | Skills y workflows de agentes | Workflow de agentes | OpenCode, CommandCode, Skills, MCP          | https://github.com/Ariel-GonzAguer/skills-and-agents     |
| `ai-code-reviewer`   | AI Code Reviewer              | Producto con IA     | Infron, Waku, Netlify Functions, TypeScript | https://arielgonzaguer.gatorojolab.com/review            |
| `patchwork`          | Patchwork - WebMCP            | Producto con IA     | WebMCP, OpenAI, Google, Michi-Router        | https://patchwork-webmcp-challenge.netlify.app/          |
| `crossdocq`          | CrossDocQ                     | Producto con IA     | SubQ Savant, Waku, Hono, TypeScript         | https://github.com/Ariel-GonzAguer/CrossDocQ             |
| `gobernanza-agentes` | Gobernanza de agentes IA      | Workflow de agentes | TypeScript, Zod, Vitest, MCP               | https://github.com/Ariel-GonzAguer/gobernanza-agentes-ai |

#### `openSource` (4 repositorios públicos verificables)

| ID                       | Nombre                 | Tipo                   | Tecnologías                              | Licencia                                             |
| ------------------------ | ---------------------- | ---------------------- | ---------------------------------------- | ---------------------------------------------------- |
| `michi-router`           | michi-router           | Librería npm           | TypeScript, React, npm, Vitest           | Ver repo                                             |
| `comida-emergencia`      | ComidaEmergencia       | Aplicación open source | React, Zustand, Firebase, OpenAI, Vitest | MIT + Commons Clause                                 |
| `miau-local-year`        | miau-local-year        | Aplicación open source | TypeScript, Node, CLI, HTML              | MIT                                                  |
| `skills-and-agents`      | Skills & Agents        | Skills y agentes       | OpenCode, LLMs, Skills, Agentes, MCP     | https://github.com/Ariel-GonzAguer/skills-and-agents |

### Flujo de datos en la aplicación

```
Build time (SSG):
  src/data/proyectos.ts ──► index.tsx / IA.tsx / OpenSource.tsx
                                 │
                                 ▼
                        HTML estático servido por Netlify

Runtime (solo AI Code Reviewer):
  /review (estática) ──► ReviewWorkspace ──► POST /api/review (SSE)
```

1. **Build time**: `proyectos.ts` se lee y los datos se injectan en los componentes durante el build estático.
2. **Página de inicio** (`/`): `index.tsx` compone todas las secciones (Hero, Badge, Proyectos, IA, OpenSource, SobreMi, Certificados, Contacto).
3. **Sección Proyectos**: `Proyectos.tsx` mapea `proyectos` y renderiza `ProyectoCard` por cada uno.
4. **Sección IA**: `IA.tsx` mapea `proyectosIA` y renderiza `IACard` por cada uno.
5. **Sección Open Source**: `OpenSource.tsx` mapea `openSource` y renderiza cards de cada repositorio.

## Flujo de datos del AI Code Reviewer (estado del cliente)

El estado del hook `useReviewStream` (definido en `src/hooks/useReviewStream/types.ts`) tiene esta estructura:

```typescript
interface ReviewState {
  status: 'idle' | 'loading' | 'streaming' | 'done' | 'error';
  rawText: string; // Texto completo recibido del stream (JSON parseado al final)
  result: ReviewResponse | null; // Objeto JSON final (summary, findings, verdict)
  usage: ReviewUsage | null; // Tokens reportados por la API en el evento usage
  error: string | null; // Mensaje de error si falló
  code: ReviewErrorCode | null; // Código de error estable (ej: 'injection_detected')
  cooldownUntil: number | null; // Timestamp (ms) hasta el cual el envío queda bloqueado; se restaura desde localStorage si sigue activo
}
```

### `ReviewUsage` (evento `usage` del SSE)

```typescript
interface ReviewUsage {
  inputTokens: number;
  cachedInputTokens?: number;
  cacheWriteInputTokens?: number;
  outputTokens: number;
  reasoningTokens: number;
  totalTokens: number;
}
```

- `reasoningTokens` es un desglose de `outputTokens` (`usage.output_tokens_details.reasoning_tokens`), NO se suma de nuevo a `totalTokens`.
- `cachedInputTokens` y `cacheWriteInputTokens` provienen de `usage.input_tokens_details` (pueden no existir; el server los rellena con `0`).
- El server emite este evento desde `response.completed` en `createSSEResponse` (`reviewRoute.ts`).
- El cliente valida con `isReviewUsage()` que todos los campos sean finitos y ≥ 0 antes de aceptarlos.

### `ReviewErrorCode`

```typescript
type ReviewErrorCode =
  | 'injection_detected'
  | 'rate_limit'
  | 'origin_not_allowed'
  | 'diff_invalid'
  | 'service_unavailable'
  | (string & {});
```

Codes estables que el server puede devolver en `{ error, code }`. El cliente los usa para reaccionar distinto según el tipo (ej. prompt injection → alert + vaciar textarea + cooldown vs error genérico). Actualmente solo `injection_detected` se emite explícitamente desde `reviewRoute.ts`.

### `ReviewResponse` (schema JSON devuelto por el modelo)

```typescript
interface ReviewResponse {
  summary: string; // Resumen ejecutivo (2-3 oraciones)
  verdict: 'approve' | 'request_changes' | 'comment';
  findings: Finding[];
}

interface Finding {
  id: string; // Ej: 'SEC-1', 'PERF-2', 'A11Y-1'
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category:
    | 'security'
    | 'performance'
    | 'type_safety'
    | 'accessibility'
    | 'correctness'
    | 'maintainability';
  line: string; // Ej: 'L42' o 'L42-L47'
  title: string; // Título corto (≤80 chars)
  explanation: string; // Por qué importa concretamente
  fix: string; // Código corregido, no pseudocódigo
}
```

### Flujo de CO₂

La métrica de impacto climático se calcula en el cliente con `usage.totalTokens` (`src/utils/co2/co2.ts`):

```typescript
const MIN_GCO2E_PER_THOUSAND_TOKENS = 0.15;
const MAX_GCO2E_PER_THOUSAND_TOKENS = 2.85;

export function calculateReviewCO2Range(totalTokens: number): string {
  const safeTokens = Math.max(0, totalTokens);
  const minGrams = (safeTokens / 1000) * MIN_GCO2E_PER_THOUSAND_TOKENS;
  const maxGrams = (safeTokens / 1000) * MAX_GCO2E_PER_THOUSAND_TOKENS;
  return `${formatGrams(minGrams)}–${formatGrams(maxGrams)}g CO₂e`;
}
```

`totalTokens` incluye entrada, salida y los tokens de razonamiento que el proveedor contabiliza dentro de la salida. Es un rango proxy conservador para inferencia de LLM con infraestructura completa (el extremo alto se redondea de la estimación de Mistral), no una medición del proveedor.

### Flujo de costo API

El costo estimado se calcula en el cliente con el mismo `usage` (`src/utils/review-cost/review-cost.ts`), separando entrada, entrada cacheada, cache writes y salida. Para `deepseek/deepseek-v4.1-flash-1017`, las tarifas de Infron son:

| Componente   | Tarifa USD / 1M tokens |
| ------------ | ---------------------- |
| Input        | `$0.18`                |
| Cached input | `$0.006`               |
| Cache write  | `$0` (auto-cache)      |
| Output       | `$0.72`                |

La UI lo muestra como estimación porque usa tarifas en código, no el ledger de facturación de Infron ni impuestos.

---

## Referencias

- [Capas de seguridad](auth.md)
- [Arquitectura general](../architecture/overview.md)
- [AI Code Reviewer](../features/ai-code-reviewer.md)
- [Utilidades (CO₂ y costo)](../utils/overview.md)
- Fuente: `src/data/proyectos.ts`
