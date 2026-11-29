# Pesquisa e decisões do frontend

## Skills locais consultadas
Impeccable: diagnóstico, direção, estados, acessibilidade e animação. Emil Design Engineering: duração e propósito do movimento. Reverse Engineer Anything: captura do site de referência em execução. 21st CLI: pesquisa de componentes; o executável local falhou por dependência ausente, então o código público no GitHub foi usado como fonte. Frontend Design já havia sido consultada na primeira versão.

## Referências e aplicação
- Super Duper Burgers: https://www.superduperburgers.com/ . A captura REA confirmou um cardápio separado por categorias e uma galeria com Slick, configuração de fade e autoplay de 2000 ms. Evidência e limites estão em referencias/analise-rea.json. A captura ocorreu com movimento reduzido e não mede fluidez ou tempos percebidos. Aqui foi escolhida uma única foto e uma entrada finita, evitando alternância durante a escolha dos itens.
- Codrops ButtonHoverStyles: https://github.com/codrops/ButtonHoverStyles . O preenchimento que sai do botão Pan foi adaptado em `.button-pan`, com cor e contraste próprios. O código de referência e a licença MIT estão em referencias/. A tentativa de visitar a demonstração com REA retornou uma página de proteção; por isso a análise desse efeito usa o CSS público, não uma alegação de observação da demonstração.
- Codrops TextCharacterAnimations: https://github.com/codrops/TextCharacterAnimations . Referência para revelar texto por máscara. Nossa implementação revela duas linhas com CSS, sem copiar GSAP ou adicionar essa dependência.
- Motion: https://github.com/motiondivision/motion . Biblioteca pesquisada; não instalada, pois a sequência curta é resolvida com CSS nativo.

## PDFs encontrados
- Tuch et al. (2012), The role of visual complexity and prototypicality regarding first impression of websites. Registro dos autores: https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/ . Cópia consultada em referencias/estudo-estetica.pdf. O estudo compara impressões estéticas de páginas e favorece, nas condições testadas, menor complexidade e estruturas reconhecíveis. Não é um detector de IA. Aplicação nossa: reduzir decoração repetida e preservar o fluxo familiar de cardápio e pedido.
- Decoupling of Usefulness and Novelty, CHI 2026: https://faculty.washington.edu/wobbrock/pubs/chi-26.01.pdf . Pesquisa de design com IA: novidade visual e utilidade precisam ser avaliadas separadamente. A inferência aplicada aqui é verificar o pedido completo, não julgar a qualidade apenas pela imagem.

Não foi tratada nenhuma lista de cores ou fontes como prova científica de autoria humana. A identidade escolhida pelo usuário é lanchonete brasileira, vermelho, letras marcantes e fotografia.

## Créditos dos recursos
Fontes Barlow e Barlow Condensed, projeto de Jeremy Tribby, obtidas do repositório google/fonts; licença SIL OFL em static/assets/OFL-Barlow.txt. As nove imagens atuais foram fornecidas pelo usuário, após geração no ChatGPT, e são ilustrativas. Estão em static/assets/produtos, identificadas pelo código do cardápio. A conversão de PNG para WebP sem perdas preservou os pixels, verificados após decodificação. A fotografia do Unsplash usada na versão anterior permanece apenas como recurso antigo, sem uso na interface atual: https://images.unsplash.com/photo-1568901346375-23c9450c58cd . Logo: geometria SVG original de prato e talheres para este projeto. Fontes e imagens ficam locais para a apresentação funcionar sem esses serviços externos.

## Critérios de aceite
Logo presente no cabeçalho e favicon; entrada finita de título e foto; sem animação em prefers-reduced-motion; botões operáveis por teclado; categorias e todas as regras de carrinho preservadas; atalho para o pedido em tela pequena; fontes e foto sem requisições externas em execução; valores finais calculados pelo Java.

## Vitrine animada solicitada depois
O usuário pediu que os produtos passassem no destaque e que a fotografia deixasse de parecer um retângulo colado. Foi adicionada uma vitrine em vitrine.js. A skill imagegen e a ferramenta de edição de imagens produziram nove versões com fundo transparente a partir das referências do usuário. A transparência e a conversão sem perdas desses recortes foram verificadas; os resultados estão em referencias/recortes-vitrine.json. O cardápio preserva as imagens anteriores. A vitrine atual é uma mudança de direção pedida pelo usuário e substitui a decisão anterior de usar uma única foto estática. Não foi adicionada uma biblioteca de carrossel.
