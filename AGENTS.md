# Regras de interações do projeto

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Projeto

- Framework: Next.js 16 App Router / React 19
- Linguagem: TypeScript
- Gerenciador: npm
- Rota principal em desenvolvimento: `http://127.0.0.1:3000`
- Breakpoints principais: `48rem`, `64rem`, `90rem`; mobile em `max-width: 47.99rem`; tablet/desktop compacto em `max-width: 63.99rem`

## Arquitetura de motion

- Use `$web-interaction-engineer` para animações, scroll e interações.
- Existe apenas uma instância global de Lenis.
- Arquivo proprietário do Lenis: `src/components/motion/MotionRoot.tsx`
- Registro de GSAP e ScrollTrigger: `src/lib/gsap.ts`
- Não criar outra instância de Lenis.
- Não duplicar requestAnimationFrame ou `gsap.ticker`.
- Toda animação de componente precisa de cleanup.
- Não usar `ScrollTrigger.killAll()` como cleanup local.
- Root global de motion: `src/components/motion/MotionRoot.tsx`.
- Hooks oficiais de motion: `useMotionPointerVars`, `useScrollScene`, `useRevealElement`, `useReducedMotion`.
- Componentes principais de motion: `SectionTransition`, `ScrollWords`, `RevealMedia`, `RevealText`, `CustomCursor`, `AmbientField`, `KineticPortraitStack`.
- `AmbientField` usa estrutura `shape > shapeInner`: o elemento externo controla a queda infinita e o interno reage ao mouse via variáveis globais.
- Modo de motion do projeto: `full` por padrao; `reduced` apenas via `?motion=reduced` ou `localStorage` em `melivora-motion-mode`.
- CSS reduzido deve ser escopado em `html[data-motion="reduced"]`; nao voltar a usar um bloco global que zere todas as animacoes via `prefers-reduced-motion`.
- `SectionTransition` usa `data-scene-shell`; a dobra, blur e sobreposicao das secoes pertencem a `useScrollScene`.
- Preloader global pertence a `src/components/motion/MotionRoot.tsx` e usa `src/components/sections/Preloader.tsx`; nao recolocar preloader local dentro da home.

## Preservação

- Não alterar identidade visual sem autorização.
- Não mudar textos, imagens ou estrutura fora do escopo.
- Não remover interações existentes que estejam funcionando.
- Não instalar dependências sem necessidade comprovada.
- Fazer a menor alteração capaz de resolver a causa raiz.
- A identidade visual atual usa o texugo/texurro em `public/media/melivora-mark-clean.png` e o wordmark em `public/media/melivora-growth-vetor.svg`.
- Favicon atual: `src/app/icon.png`; Apple icon: `src/app/apple-icon.png`.

## Responsividade

- Projetar comportamento separado para desktop, tablet e mobile.
- Não presumir que pin e scrub de desktop funcionarão no mobile.
- Respeitar `prefers-reduced-motion` quando a tarefa permitir; se o usuário pedir animação explícita, documentar qualquer exceção.
- Evitar alturas fixas quando o conteúdo for dinâmico.
- Verificar texto, botões, cards, imagens e animações nos breakpoints `47.99rem` e `63.99rem`.

## Validação

- Desenvolvimento: `npm run dev -- --hostname 127.0.0.1 --port 3000`
- Lint: `npm run lint`
- Typecheck: não disponível como script separado; `npm run build` executa TypeScript
- Testes: não disponível
- Build: `npm run build`

## Definição de concluído

Uma tarefa só está concluída quando:

- não houver novos erros no console;
- build e lint passarem;
- a interação funcionar ao rolar para cima e para baixo;
- funcionar após atualizar a página;
- não duplicar ao navegar e voltar;
- possuir comportamento adequado no mobile;
- os arquivos alterados forem informados.

## Observações permanentes

- O site deve manter uma estética agressiva, premium e tecnológica, ligada ao comportamento do Melivora.
- O verde deve ser usado com muita moderação; o amarelo/dourado é a cor principal de destaque.
- O cursor customizado usa `--mouse-x` e `--mouse-y`; qualquer luz ou glow que siga o mouse precisa estar centralizado nessas variáveis.
- Textos mestres usam o modo de escrita/reveal em `ScrollWords`; textos menores usam entrada mais leve quando apropriado.
- Antes de mexer em animações globais, conferir `MotionRoot.tsx`, `src/lib/gsap.ts`, `useScrollScene.ts`, `useRevealElement.ts`, `useMotionPointerVars.ts` e os componentes de motion existentes.
