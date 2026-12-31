# Design System — Paper & Ink Editorial

Documentação oficial do sistema visual do **Guia do Programador**.

---

## 1. Filosofia Visual

O **Paper & Ink Editorial** trata o site como um **livro técnico interativo** de alta legibilidade, voltado para leitura confortável e memorização ativa:
- **Tema padrão:** Modo Claro em papel marfim quente (`#FAF7F2`) com tinta escura (`#1F1B16`) e acento Terracota (`#C24D2C`).
- **Tema alternativo:** Modo Escuro em carvão quente (`#181614`) com texto pergaminho (`#F3EDE4`) e acento Terracota suave (`#E06D4A`).
- **Hierarquia editorial:** Títulos em **Source Serif 4**, corpo em **Inter** e código/rótulos técnicos em **JetBrains Mono** (via Google Fonts).
- **Zero vidro fosco / neon:** Superfícies sólidas, bordas hairline de `1px` e sombras quentes discretas.

---

## 2. Arquitetura de Arquivos

- [src/styles/ds/tokens.css](src/styles/ds/tokens.css): Fonte única de verdade para cores, superfícies, tipografia, espaçamento, raios, sombras, motion e `z-index`.
- [src/styles/ds/primitives.css](src/styles/ds/primitives.css): Componentes oficiais da plataforma (`.ds-card`, `.ds-btn`, `.ds-badge`, `.ds-callout`, `.ds-code-block`, `.ds-progress`) e foco global acessível (`:focus-visible`).
- [src/styles/tokens.css](src/styles/tokens.css): Ponto de entrada mantido para compatibilidade com todas as páginas.
- [src/styles/components.css](src/styles/components.css): Reservado exclusivamente aos **exemplos interativos dos sandboxes** — não misturar com o layout da plataforma.

---

## 3. Tokens Principais

### Superfícies e Cores
| Token | Claro (Padrão) | Escuro | Uso |
| :--- | :--- | :--- | :--- |
| `--bg-app` | `#FAF7F2` | `#181614` | Fundo principal da página |
| `--bg-sidebar` | `#F3EEE6` | `#141210` | Sidebar lateral opaca |
| `--bg-surface` | `#FFFFFF` | `#211E1B` | Cards e painéis |
| `--bg-surface-elevated` | `#F7F3EC` | `#2A2622` | Callouts, inputs secundários |
| `--bg-code` | `#F5F0E8` | `#151311` | Blocos de código |
| `--text-primary` | `#1F1B16` | `#F3EDE4` | Títulos e texto principal |
| `--text-secondary` | `#5C5347` | `#BDB2A4` | Subtítulos e descrições |
| `--brand-primary` | `#C24D2C` | `#E06D4A` | Terracota (ações, abas ativas, links) |
| `--color-success` | `#2D6A4F` | `#52B788` | Boas práticas / memorizado |
| `--color-warning` | `#B45309` | `#EAB308` | Pegadinhas e alertas |
| `--color-danger` | `#B91C1C` | `#F87171` | Erros / o que evitar |

### Tipografia
- `--font-serif`: `'Source Serif 4', Georgia, serif` — títulos de página (`.hero-title`), marca e títulos de cards (`.card-title`, `.ds-heading-*`).
- `--font-sans`: `'Inter', system-ui, sans-serif` — corpo de texto, navegação e botões.
- `--font-mono`: `'JetBrains Mono', ui-monospace, monospace` — código, kickers (`.ds-kicker`, `.hero-tag`), contadores e atalhos (`⌘K`).

### Motion (Animações e Transições)
- Curva padrão: `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`.
- Durações: `--duration-fast` (`140ms`), `--duration-base` (`240ms`), `--duration-slow` (`320ms`).
- Respeito obrigatório a `@media (prefers-reduced-motion: reduce)`.

---

## 4. Navegação & Filtros

- **Sidebar:** Superfície sólida `--bg-sidebar` com divisória `1px` (`--border-subtle`) e indicador lateral terracota (`2.5px`) no item ativo (`.sidebar-item.is-current`).
- **Abas / Filtros (`.category-nav`):** Estilo **linha inferior editorial** com indicador deslizante de `2px` em `--brand-primary` sincronizado por [src/apple-enhancements.ts](src/apple-enhancements.ts).

---

## 5. Regras para Novas Páginas e Componentes

1. **Nunca use cores hexadecimais hardcoded** em novos estilos — use exclusivamente tokens de [src/styles/ds/tokens.css](src/styles/ds/tokens.css).
2. **Use os primitivos `.ds-*`** sempre que criar cards, botões, badges, callouts ou barras de progresso.
3. **Tema padrão Claro:** toda nova página HTML deve declarar `<html lang="pt-BR" data-theme="light">` e carregar `Source Serif 4`, `Inter` e `JetBrains Mono`.
