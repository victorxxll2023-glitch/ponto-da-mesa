# Ponto da Mesa
Direção: lanchonete de bairro com linguagem de letreiro e fotografia de comida. Modo operate: escolher e confirmar pedidos sem obstáculos.

Sete caminhos considerados: comanda de balcão, azulejaria de boteco, menu de chapa, embalagem de delivery, tipografia de feira, letreiro de padaria e sinalização de lanchonete de estrada. O sétimo orienta esta versão: letras condensadas legíveis, vermelho e papel claro, foto retangular grande e menu de linhas. A preferência visual permanece ajustável pelo usuário.

Tokens: vermelho #b93220, papel #faf7ef, tinta #29251f, linha #dbd5c9. Barlow Condensed Bold em títulos; Barlow Regular no corpo; fontes locais com fallback. O logo é um símbolo vetorial original de prato e talheres, acompanhado do nome.

Entrada: título revelado por duas linhas, fotografia com recorte horizontal, 650 ms no máximo. A navegação e o cardápio permanecem utilizáveis durante a entrada. Feedback de botões em 150 ms; movimento reduzido elimina animações. Botão principal adapta o preenchimento Pan da Codrops, com atribuição e licença preservadas. Texto animado usa máscara CSS inspirada na pesquisa de Codrops; não depende de GSAP.

Mobile: coluna única, filtro rolável, pedido abaixo do menu e atalho fixo para o carrinho. Foco visível, alvos de 44 px e contraste de leitura. Sem marketing fictício, avaliações inventadas, cursor personalizado ou carregamento artificial.

Imagens do cardápio: nove ilustrações fornecidas pelo usuário, em WebP sem perdas, com o código do produto no nome do arquivo. Miniaturas quadradas ao lado da descrição, 104 px no desktop e 76 px no celular. O item 101 aparece também no destaque. Carregamento lazy no cardápio e prioridade alta no destaque. A página identifica as imagens como ilustrativas.

Adicionar um item por toque ou clique faz uma cópia do produto percorrer um arco de 650 ms até a miniatura correspondente em Seu pedido, ajustando a escala ao tamanho dela. O destino recebe um destaque de 240 ms. O código do produto identifica a miniatura correta, inclusive se outro clique atualizar o resumo durante o voo. O estado do pedido muda antes da animação e não depende dela. A cópia não captura eventos nem entra na árvore acessível. No mobile, o destino também é a miniatura, que pode estar abaixo da área visível. Movimento reduzido e uso por teclado dispensam o efeito; cliques rápidos têm no máximo cinco cópias simultâneas.

A pedido do usuário, o destaque agora é uma vitrine com os nove produtos do cardápio. A cada 4,2 segundos, o próximo produto entra lateralmente em 650 ms. Os nove recortes têm transparência real e são derivados das imagens fornecidas pelo usuário com a ferramenta de edição de imagem. O fundo da fotografia e os pratos grandes foram removidos; copos, garrafa e recipiente de molho foram mantidos. Os arquivos estão em assets/destaques. Nome e preço ficam abaixo, sem faixa branca nem cartão. Controles permitem avançar, voltar e pausar. Hover, foco, aba oculta e vitrine fora da tela suspendem a passagem. Movimento reduzido desativa a passagem automática e mantém a navegação manual instantânea. Os nomes e preços vêm da API; a vitrine não interfere no carrinho. As imagens originais do cardápio permanecem em assets/produtos.

O resumo do pedido também mostra uma miniatura transparente de 64 px de cada produto, ao lado do nome e valor unitário. Os controles de quantidade e remoção ficam abaixo, ocupando a largura da linha para continuar utilizáveis no celular.

A confirmação também apresenta as miniaturas correspondentes aos códigos devolvidos pelo Java, junto da quantidade, nome e subtotal. As imagens medem 48 px, ou 40 px em telas estreitas, e a lista mantém rolagem vertical para pedidos longos.

Atualização solicitada para os controles da vitrine: o botão de pausa foi removido. As duas setas ficam sobre as laterais da área da imagem, centralizadas verticalmente, com fundo de 40% de opacidade e maior visibilidade no hover. Permanecem o avanço automático, a suspensão por hover/foco e o respeito a movimento reduzido.

Abertura solicitada: ao abrir a página, os traços SVG do prato e talheres se sobrepõem durante os primeiros 1,5 segundos. O nome começa a aparecer em 850 ms, enquanto os traços terminam. Aos 2 segundos, símbolo e nome diminuem e se deslocam até as posições medidas da marca no cabeçalho, enquanto o fundo revela o conteúdo do site. Aos 2,8 segundos, a marca animada se funde com a marca real. A sequência termina automaticamente aos 3000 ms, sem botão de pular. O SVG corresponde à logo existente. A vitrine só inicia sua contagem depois da abertura. Movimento reduzido dispensa a sequência. Sem suporte ao diálogo, a página permanece acessível. Arquivo abertura.js controla o tempo; não há espera por imagens ou progresso fictício.
