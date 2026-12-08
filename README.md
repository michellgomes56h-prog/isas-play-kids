# Isa’s Play Kids

Catálogo de brinquedos e guloseimas para eventos em Belém. O site usa Next.js App Router, TypeScript, Tailwind, Framer Motion e componentes acessíveis. As fontes Fredoka e Poppins são hospedadas junto com o site.

## Desenvolvimento

Use Node.js 22. Execute `npm ci` e `npm run dev`. Valide a versão de produção com `npm run lint`, `npm run build` e `npm run typecheck`. Para os testes de navegação, instale o Chromium com `npx playwright install chromium` e execute `npm run test:e2e` após o build.

## Configuração comercial

| Variável | Uso |
| --- | --- |
| NEXT_PUBLIC_WHATSAPP | Número comercial confirmado, com código do país e DDD. Enquanto estiver vazio, o visitante pode copiar o orçamento para o Instagram oficial. |
| NEXT_PUBLIC_SITE_URL | Origem pública definitiva. Na Vercel, o domínio de produção do projeto serve como alternativa. |
| NEXT_PUBLIC_GOOGLE_MAPS_KEY | Chave opcional para a Maps Embed API. O mapa padrão apresenta a região de Belém. |

Defina as variáveis antes do build. O subtotal considera os itens com preço e unidade confirmados. Guloseimas, barraca e deslocamento precisam de confirmação. Os favoritos e os itens escolhidos ficam no navegador.

## Imagens e depoimentos

As fotos originais da marca e dos equipamentos estão em `public/images`. As duas composições de abertura em `public/images/hero` são ilustrativas. A galeria usa os registros originais de montagens. A seção de depoimentos fica oculta até receber avaliações reais. O rodapé conserva a atribuição da Hirael.

A validação no GitHub Actions executa lint, build, TypeScript e testes de 320 a 1920 px. O deploy fica a cargo do responsável pelo projeto.
