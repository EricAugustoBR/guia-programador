import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        controlesCss: resolve(import.meta.dirname, 'controles-css.html'),
        gridsTables: resolve(import.meta.dirname, 'grids-tables.html'),
        anatomia: resolve(import.meta.dirname, 'anatomia.html'),
        regras: resolve(import.meta.dirname, 'regras.html'),
        sites: resolve(import.meta.dirname, 'sites.html'),
        solid: resolve(import.meta.dirname, 'solid.html'),
        sombras: resolve(import.meta.dirname, 'sombras.html'),
        bibliotecas: resolve(import.meta.dirname, 'bibliotecas.html'),
        appleDesign: resolve(import.meta.dirname, 'apple-design.html'),
        appleHigSkill: resolve(import.meta.dirname, 'apple-hig-skill.html'),
        tarefasAuditoria: resolve(import.meta.dirname, 'tarefas-auditoria.html'),
        auditoria: resolve(import.meta.dirname, 'auditoria.html'),
        seguranca: resolve(import.meta.dirname, 'seguranca.html'),
        comandoClaude: resolve(import.meta.dirname, 'comando-claude.html'),
        gitGithub: resolve(import.meta.dirname, 'git-github.html'),
        filasWebhooks: resolve(import.meta.dirname, 'filas-webhooks.html')
      }
    }
  }
});
